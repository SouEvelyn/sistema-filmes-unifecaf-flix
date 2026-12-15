CREATE DATABASE IF NOT EXISTS unifecaf_flix
CHARACTER SET utf8mb4;

USE unifecaf_flix;

CREATE TABLE IF NOT EXISTS filmes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(200) NOT NULL,
    sinopse TEXT NOT NULL,
    genero VARCHAR(100),
    ano_lancamento INT,
    duracao_minutos INT
) CHARACTER SET utf8mb4;

INSERT INTO filmes
(id, nome, sinopse, genero, ano_lancamento, duracao_minutos)
VALUES
(1, 'Interestelar', 'Exploradores viajam pelo espaço em busca de um novo lar para a humanidade.', 'Ficção Científica', 2014, 169),
(2, 'A Origem', 'Um especialista invade sonhos para extrair informações.', 'Ficção Científica', 2010, 148),
(3, 'O Rei Leão', 'Um jovem leão enfrenta desafios para recuperar seu lugar no reino.', 'Animação', 1994, 88),
(4, 'Titanic', 'Uma história de amor durante a viagem de um famoso navio.', 'Romance', 1997, 195),
(5, 'Matrix', 'Um programador descobre uma realidade simulada.', 'Ficção Científica', 1999, 136)
ON DUPLICATE KEY UPDATE
nome = VALUES(nome),
sinopse = VALUES(sinopse),
genero = VALUES(genero),
ano_lancamento = VALUES(ano_lancamento),
duracao_minutos = VALUES(duracao_minutos);
