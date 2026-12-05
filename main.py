import sqlite3
from pathlib import Path
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from argon2 import PasswordHasher
from argon2.exceptions import VerifyMismatchError


DB_PATH = Path(__file__).parent / "strada_nera.db"
hasher = PasswordHasher()

app = FastAPI()

def get_connection():
    connection = sqlite3.connect(DB_PATH)
    connection.row_factory = sqlite3.Row
    connection.execute("PRAGMA foreign_keys = ON")
    return connection

@app.get("/api/ping")
def ping():
    return {"status": "ok"}

@app.get("/api/products")
def get_products():
    connection = get_connection()
    try:
        rows = connection.execute(
            "SELECT id, name, price, image FROM products ORDER BY id"
        ).fetchall()
    finally:
        connection.close()
    return [dict(row) for row in rows]


def parse_specifications(text):
    if not text:
        return []
    specifications = []
    for pair in text.split(";"):
        pair = pair.strip()
        if ": " not in pair:
            continue
        name, value = pair.split(": ", 1)
        specifications.append({"name": name.strip(), "value": value.strip()})
    return specifications


@app.get("/api/products/{product_id}")
def get_product(product_id: int):
    connection = get_connection()
    try:
        row = connection.execute(
            "SELECT id, name, description, price, image, specifications FROM products WHERE id = ?", (product_id,)
        ).fetchone()
        model_rows = connection.execute(
            "SELECT brands.name AS brand, car_models.name AS model FROM product_fitment JOIN car_models ON car_models.id = product_fitment.car_model_id JOIN brands ON brands.id = car_models.brand_id WHERE product_fitment.product_id = ? ORDER BY car_models.id", (product_id,)
        ).fetchall()
    finally:
        connection.close()
    if row is None:
        raise HTTPException(status_code=404, detail="Товар не найден")
    product = dict(row)
    product["specifications"] = parse_specifications(product["specifications"])
    product["models"] = [dict(model) for model in model_rows]
    product["brands"] = list(dict.fromkeys(model["brand"] for model in model_rows))
    return product

class RegisterData(BaseModel):
    login: str
    email: str
    password: str


@app.post("/api/register", status_code=201)
def register(data: RegisterData):
    data.login = data.login.strip()
    data.email = data.email.strip()
    if not data.login:
        raise HTTPException(status_code=400, detail="Поле 'логин' не может быть пустым")
    if not data.email:
        raise HTTPException(status_code=400, detail="Поле 'почта' не может быть пустым")
    if data.email.find("@") < 1:
        raise HTTPException(status_code=400, detail="Символ @ не может стоять первым в почте")
    if "@" not in data.email:
        raise HTTPException(status_code=400, detail="В почте должен быть знак @")
    if data.email.rfind(".") < data.email.rfind("@"):
        raise HTTPException(status_code=400, detail="После знака @ должна идти точка")
    if len(data.password) < 8:
        raise HTTPException(status_code=400, detail="Пароль должен быть длинной 8 и более символов")

    password_hash = hasher.hash(data.password)
    connection = get_connection()
    try:
        connection.execute(
            "INSERT INTO users (login, email, password_hash) VALUES (?, ?, ?)", (data.login, data.email, password_hash)
        )
        connection.commit()
    except sqlite3.IntegrityError:
        raise HTTPException(status_code=409, detail="Логин или почта уже заняты")
    finally:
        connection.close()
    return {"status": "ok"}


