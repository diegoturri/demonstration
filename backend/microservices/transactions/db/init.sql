CREATE TABLE transactions(
    id SERIAL PRIMARY KEY,
    email VARCHAR(50) NOT NULL UNIQUE,
    amount INT NOT NULL DEFAULT 0
);

INSERT INTO transactions(email, amount)
VALUES ('diego.webwork', 10000);