import os
import sqlite3
from pathlib import Path
from fastapi import FastAPI, HTTPException, Response, Cookie, Depends
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel
from argon2 import PasswordHasher
from argon2.exceptions import VerifyMismatchError
import secrets
from datetime import datetime, timezone


BASE_DIR = Path(__file__).parent
DB_PATH = Path(os.environ.get("DB_PATH", str(BASE_DIR / "strada_nera.db")))
MAP_KEY = os.environ.get("MAP_KEY", "")

hasher = PasswordHasher()

SORT_ORDERS = {"price-asc": "price ASC", "price-desc": "price DESC", "popular": "id"}

app = FastAPI()

def get_connection():
    if not DB_PATH.exists():
        raise RuntimeError("Файл базы данных не найден. Создайте её командой: python init_db.py")
    connection = sqlite3.connect(DB_PATH)
    connection.row_factory = sqlite3.Row
    connection.execute("PRAGMA foreign_keys = ON")
    return connection

@app.get("/api/ping")
def ping():
    return {"status": "ok"}

@app.get("/api/config")
def get_config():
    return {"map_key": MAP_KEY}

@app.get("/api/products")
def get_products(brand_id: int | None = None, model_id: int | None = None, sort: str = "popular"):
    conditions = []
    values = []
    if model_id is not None:
        conditions.append("id IN (SELECT product_id FROM product_fitment WHERE car_model_id = ?)")
        values.append(model_id)
    if brand_id is not None:
        conditions.append("id IN (SELECT product_fitment.product_id FROM product_fitment JOIN car_models ON car_models.id = product_fitment.car_model_id WHERE car_models.brand_id = ?)")
        values.append(brand_id)
    query = "SELECT id, name, price, image FROM products"
    if conditions:
        query += " WHERE " + " AND ".join(conditions)
    query += " ORDER BY " + SORT_ORDERS.get(sort, "id")
    connection = get_connection()
    try:
        rows = connection.execute(query, values).fetchall()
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
    if "@" not in data.email:
        raise HTTPException(status_code=400, detail="В почте должен быть знак @")
    if data.email.find("@") < 1:
        raise HTTPException(status_code=400, detail="Символ @ не может стоять первым в почте")
    if data.email.rfind(".") < data.email.rfind("@"):
        raise HTTPException(status_code=400, detail="После знака @ должна идти точка")
    if len(data.password) < 8:
        raise HTTPException(status_code=400, detail="Пароль должен быть длиной 8 и более символов")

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

class LoginData(BaseModel):
    login: str
    password: str

@app.post("/api/login")
def login(data: LoginData, response: Response):
    login_value = data.login.strip()
    connection = get_connection()
    try:
        row = connection.execute(
            "SELECT id, password_hash FROM users WHERE login = ?",
            (login_value,)).fetchone()
        if row is None:
            raise HTTPException(status_code=401, detail="Неверный логин или пароль")
        try:
            hasher.verify(row["password_hash"], data.password)
        except VerifyMismatchError:
            raise HTTPException(status_code=401, detail="Неверный логин или пароль")
        token = secrets.token_urlsafe(32)
        connection.execute(
            "INSERT INTO sessions (token, user_id, created_at) VALUES (?, ?, ?)",
            (token, row["id"], datetime.now(timezone.utc).isoformat())
        )
        connection.commit()
    finally:
        connection.close()
    response.set_cookie(key="session", value=token, httponly=True, samesite="lax", max_age=7 * 24 * 3600)
    return {"status": "ok"}

def get_current_user(session: str | None = Cookie(default=None)):
    if session is None:
        raise HTTPException(status_code=401, detail="Требуется вход")
    connection = get_connection()
    try:
        row = connection.execute(
            "SELECT users.id, users.login, users.email FROM sessions JOIN users ON users.id = sessions.user_id WHERE sessions.token = ?",
            (session,)
        ).fetchone()
    finally:
        connection.close()
    if row is None:
        raise HTTPException(status_code=401, detail="Требуется вход")
    return dict(row)

@app.get("/api/me")
def me(user=Depends(get_current_user)):
    return user

@app.post("/api/logout")
def logout(response: Response, session: str | None = Cookie(default=None)):
    if session is not None:
        connection = get_connection()
        try:
            connection.execute("DELETE FROM sessions WHERE token = ?", (session,))
            connection.commit()
        finally:
            connection.close()
    response.delete_cookie("session")
    return {"status": "ok"}

class CartItem(BaseModel):
    product_id: int
    quantity: int = 1

@app.post("/api/cart")
def add_to_cart(item: CartItem, user=Depends(get_current_user)):
    if item.quantity < 1:
        raise HTTPException(status_code=400, detail="Количество товаров не может быть меньше 1")
    connection = get_connection()
    try:
        product = connection.execute(
            "SELECT id FROM products WHERE id = ?", (item.product_id,)
        ).fetchone()
        if product is None:
            raise HTTPException(status_code=404, detail="Такого товара нет")
        cart_row = connection.execute(
            "SELECT id FROM user_products WHERE user_id = ? AND product_id = ? AND status = 'in_cart'",
            (user["id"], item.product_id)
        ).fetchone()
        if cart_row is not None:
            connection.execute(
                "UPDATE user_products SET quantity = quantity + ? WHERE id = ?",
                (item.quantity, cart_row["id"])
            )
        else:
            connection.execute(
                "INSERT INTO user_products (user_id, product_id, quantity, status, created_at) VALUES (?, ?, ?, 'in_cart', ?)",
                (user["id"], item.product_id, item.quantity, datetime.now(timezone.utc).isoformat())
            )
        connection.commit()
    finally:
        connection.close()
    return {"status": "ok"}

@app.get("/api/cart")
def get_cart(user=Depends(get_current_user)):
    connection = get_connection()
    try:
        rows = connection.execute(
            "SELECT products.id AS product_id, products.name, products.price, products.image, user_products.quantity FROM user_products JOIN products ON products.id = user_products.product_id WHERE user_products.user_id = ? AND user_products.status = 'in_cart' ORDER BY user_products.id", (user["id"],)
        ).fetchall()
    finally:
        connection.close()
    return [dict(row) for row in rows]

@app.delete("/api/cart/{product_id}")
def delete_cart(product_id: int, user=Depends(get_current_user)):
    connection = get_connection()
    try:
        cursor = connection.execute(
            "DELETE FROM user_products WHERE user_id = ? AND product_id = ? AND status = 'in_cart'",
            (user["id"], product_id)
        )
        if cursor.rowcount == 0:
            raise HTTPException(status_code=404, detail="Товар не найден в корзине")
        connection.commit()
    finally:
        connection.close()
    return {"status": "ok"}

@app.post("/api/orders")
def create_order(user=Depends(get_current_user)):
    connection = get_connection()
    try:
        items = connection.execute(
            "SELECT id FROM user_products WHERE user_id = ? AND status = 'in_cart'",
            (user["id"],)
        ).fetchall()
        if not items:
            raise HTTPException(status_code=400, detail="Корзина пуста")
        connection.execute(
            "UPDATE user_products SET status = 'purchased' WHERE user_id = ? AND status = 'in_cart'",
            (user["id"],)
        )
        connection.commit()
    finally:
        connection.close()
    return {"status": "ok"}
@app.get("/api/brands")
def get_brands():
    connection = get_connection()
    try:
        rows = connection.execute(
            "SELECT brands.id AS brand_id, brands.name AS brand, car_models.id AS model_id, car_models.name AS model FROM brands JOIN car_models ON car_models.brand_id = brands.id ORDER BY brands.id, car_models.id"
        ).fetchall()
    finally:
        connection.close()
    brands = {}
    for row in rows:
        brand = brands.setdefault(
            row["brand_id"],
            {"id": row["brand_id"], "name": row["brand"], "models": []}
        )
        brand["models"].append({"id": row["model_id"], "name": row["model"]})
    return list(brands.values())

app.mount("/", StaticFiles(directory=Path(__file__).parent / "static", html=True), name="static")