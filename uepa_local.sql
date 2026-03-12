-- 1. Cria o banco (se já existir, ele apaga e cria do zero para limpar)
DROP DATABASE IF EXISTS uepa_projeto;
CREATE DATABASE uepa_projeto;
USE uepa_projeto;

-- 2. Cria a tabela com o novo campo matricula
-- DICA: Usei BIGINT para matrícula porque números longos podem dar erro com FLOAT
CREATE TABLE usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(100) NOT NULL UNIQUE,
    senha VARCHAR(255) NOT NULL,
    matricula BIGINT NOT NULL, 
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. Insere o usuário de teste
USE uepa_projeto;
INSERT INTO usuarios (email, senha, matricula) 
VALUES ('teste@uepa.br', '12345678', 2024000);

-- 4. Verifica se os dados estão lá
SELECT * FROM usuarios;