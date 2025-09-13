CREATE TABLE  users (
    id SERIAL PRIMARY KEY, 
    name  VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    create_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO users (name, email) VALUES ('alex','alex@gmail.com'),('maria','maria@gmail.com'); 

SELECT * FROM users;