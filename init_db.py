import os
import sqlite3
import sys
from pathlib import Path

BASE_DIR = Path(__file__).parent
DB_PATH = Path(os.environ.get("DB_PATH", str(BASE_DIR / "strada_nera.db")))
SCHEMA_PATH = BASE_DIR / "schema.sql"
DATA_PATH = BASE_DIR / "data.sql"


def main():
    if DB_PATH.exists():
        sys.exit(f"База {DB_PATH} уже существует. Чтобы пересоздать её, удалите файл и запустите скрипт снова.")
    schema = SCHEMA_PATH.read_text(encoding="utf-8")
    data = DATA_PATH.read_text(encoding="utf-8")
    connection = sqlite3.connect(DB_PATH)
    try:
        connection.execute("PRAGMA foreign_keys = ON")
        connection.executescript(schema)
        connection.executescript(data)
    except sqlite3.Error as error:
        connection.close()
        DB_PATH.unlink()
        sys.exit("Не удалось создать базу данных: " + str(error))
    connection.close()
    print("База создана")


if __name__ == "__main__":
    main()
