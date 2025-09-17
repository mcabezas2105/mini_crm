DROP DATABASE mini_crm;
CREATE DATABASE mini_crm;
USE mini_crm;

CREATE TABLE clientes (
	id INT auto_increment PRIMARY KEY,
    nombre VARCHAR (100) NOT NULL,
    email VARCHAR (100) NOT NULL UNIQUE,
    telefono VARCHAR (20) NOT NULL,
    empresa VARCHAR (100)
);

CREATE TABLE oportunidades (
	id INT AUTO_INCREMENT PRIMARY KEY,
    cliente_id INT NOT NULL,
    titulo VARCHAR (100) NOT NULL,
    monto FLOAT NOT NULL,
    estado ENUM ('nueva', 'en proceso', 'cerrada') DEFAULT 'nueva',
    FOREIGN KEY (cliente_id) REFERENCES clientes(id)
);