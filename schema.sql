CREATE TABLE users (
	id INTEGER PRIMARY KEY AUTOINCREMENT,
	login TEXT NOT NULL UNIQUE,
	email TEXT NOT NULL UNIQUE,
	password_hash TEXT NOT NULL
);

CREATE TABLE brands (
	id INTEGER PRIMARY KEY AUTOINCREMENT,
	name TEXT NOT NULL UNIQUE
);

CREATE TABLE car_models (
	id INTEGER PRIMARY KEY AUTOINCREMENT,
	brand_id INTEGER NOT NULL REFERENCES brands(id),
	name TEXT NOT NULL
);

CREATE TABLE products (
	id INTEGER PRIMARY KEY AUTOINCREMENT,
	name TEXT NOT NULL,
	description TEXT,
	price INTEGER NOT NULL CHECK (price >= 0),
	image TEXT,
	specifications TEXT
);

CREATE TABLE product_fitment (
	product_id INTEGER NOT NULL REFERENCES products(id),
	car_model_id INTEGER NOT NULL REFERENCES car_models(id),
	PRIMARY KEY (product_id, car_model_id)
);

CREATE TABLE user_products (
	id INTEGER PRIMARY KEY AUTOINCREMENT,
	user_id INTEGER NOT NULL REFERENCES users(id),
	product_id INTEGER NOT NULL REFERENCES products(id),
	quantity INTEGER NOT NULL CHECK (quantity > 0),
	status TEXT NOT NULL CHECK (status IN ('in_cart', 'purchased', 'returned')),
	created_at TEXT NOT NULL
);

CREATE TABLE sessions (
	token TEXT PRIMARY KEY,
	user_id INTEGER NOT NULL REFERENCES users(id),
	created_at TEXT NOT NULL
);