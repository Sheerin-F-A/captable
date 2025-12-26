CREATE TABLE companies (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    incorporation_date DATE,
    state TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
