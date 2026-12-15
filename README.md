# UniFECAF Flix - API de Filmes

Projeto acadêmico desenvolvido para a disciplina Web Programming For Back End.

## 1. Objetivo

Desenvolver uma API REST para consultar o acervo de filmes da plataforma UniFECAF Flix, utilizando Node.js, arquitetura MVC e banco de dados MySQL.

## 2. Tecnologias

- Node.js 24
- Express
- MySQL 8.4
- mysql2
- dotenv
- cors
- GitHub Codespaces
- Docker

## 3. Arquitetura MVC

O projeto utiliza separação de responsabilidades:

- Model: consultas ao banco de dados MySQL.
- Controller: processamento das requisições e respostas HTTP.
- Routes: definição dos endpoints.
- Config: configuração da conexão com o banco de dados.

A API utiliza JSON para retornar os dados dos filmes.

## 4. Estrutura do projeto

```text
sistema-filmes-unifecaf-flix/
|
|-- database/
|   |-- filmes.sql
|
|-- src/
|   |-- config/
|   |   |-- database.js
|   |
|   |-- controllers/
|   |   |-- filmeController.js
|   |
|   |-- models/
|   |   |-- filmeModel.js
|   |
|   |-- routes/
|   |   |-- filmeRoutes.js
|   |
|   |-- app.js
|
|-- server.js
|-- package.json
|-- package-lock.json
|-- .gitignore
|-- README.md
```

## 5. Endpoints REST

### Listar todos os filmes

GET /v1/controle-filmes/filme

Retorna os filmes cadastrados no banco de dados.

Resposta esperada: HTTP 200.

### Buscar filme por ID

GET /v1/controle-filmes/filme/:id

Parâmetro:
- id: identificador numérico do filme.

Respostas:
- HTTP 200: filme encontrado.
- HTTP 400: ID inválido.
- HTTP 404: filme não encontrado.

### Filtrar filmes

GET /v1/controle-filmes/filtro/filme?nome=Matrix

Parâmetro:
- nome: texto utilizado na pesquisa.

O filtro pesquisa pelo nome ou por parte da sinopse.

Respostas:
- HTTP 200: consulta realizada.
- HTTP 400: parâmetro obrigatório ausente ou vazio.

## 6. Banco de dados

O projeto utiliza o banco MySQL:

unifecaf_flix

A tabela filmes contém:

- id
- nome
- sinopse
- genero
- ano_lancamento
- duracao_minutos

O arquivo database/filmes.sql contém a estrutura e cinco registros de exemplo utilizados nos testes acadêmicos.

Como o script mencionado no enunciado não foi disponibilizado, foi elaborado um script próprio para demonstrar o funcionamento da API.

## 7. Como executar

### Pré-requisitos

- Node.js 24
- npm
- MySQL 8.4

### Instalar dependências

```bash
npm ci
```

### Preparar o banco

Criar uma instância MySQL e executar o arquivo:

database/filmes.sql

Utilizar UTF-8 na importação para preservar os caracteres acentuados.

### Configurar a conexão

Definir as seguintes variáveis de ambiente:

- DB_HOST
- DB_USER
- DB_PASSWORD
- DB_NAME
- PORT

Exemplo de configuração:

DB_HOST=127.0.0.1
DB_USER=root
DB_NAME=unifecaf_flix
PORT=3000

A senha deve ser informada separadamente pela variável DB_PASSWORD.

Não publicar senhas no repositório.

### Iniciar a API

```bash
node server.js
```

A aplicação será iniciada na porta 3000, salvo configuração diferente.

## 8. Testes realizados

Os endpoints foram testados utilizando requisições HTTP e Postman Web.

Resultados:

- Listagem de filmes: HTTP 200.
- Consulta por ID: HTTP 200.
- Filtro por nome: HTTP 200.
- Filtro por sinopse: HTTP 200.
- Filme inexistente: HTTP 404.
- ID inválido: HTTP 400.

As consultas utilizaram registros persistidos no MySQL.

## 9. Tratamento de erros

A API utiliza códigos HTTP para indicar o resultado das operações.

- 200: requisição bem-sucedida.
- 400: parâmetros inválidos.
- 404: recurso não encontrado.
- 500: erro interno do servidor.

## 10. Considerações finais

O projeto demonstra a aplicação dos conceitos de desenvolvimento back-end com Node.js, arquitetura MVC, API REST e persistência relacional.

A separação entre rotas, controladores e modelos facilita a organização e a manutenção do código.

## 11. Autoria

Evelyn Tolentino de Souza

Curso: Análise e Desenvolvimento de Sistemas

Disciplina: Web Programming For Back End

UniFECAF - 2026
