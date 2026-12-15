const db = require('../config/database');

async function listarTodos() {
    const [filmes] = await db.query('SELECT * FROM filmes');
    return filmes;
}

async function buscarPorId(id) {
    const [filmes] = await db.query(
        'SELECT * FROM filmes WHERE id = ?',
        [id]
    );
    return filmes[0];
}

async function filtrar(termo) {
    const busca = `%${termo}%`;

    const [filmes] = await db.query(
        'SELECT * FROM filmes WHERE nome LIKE ? OR sinopse LIKE ?',
        [busca, busca]
    );

    return filmes;
}

module.exports = {
    listarTodos,
    buscarPorId,
    filtrar
};
