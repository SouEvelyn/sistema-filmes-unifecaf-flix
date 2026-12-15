const filmeModel = require('../models/filmeModel');

async function listar(req, res) {
    try {
        const filmes = await filmeModel.listarTodos();
        return res.status(200).json(filmes);
    } catch (erro) {
        return res.status(500).json({
            erro: 'Erro ao consultar filmes'
        });
    }
}

async function buscar(req, res) {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            erro: 'ID inválido'
        });
    }

    try {
        const filme = await filmeModel.buscarPorId(id);

        if (!filme) {
            return res.status(404).json({
                erro: 'Filme não encontrado'
            });
        }

        return res.status(200).json(filme);
    } catch (erro) {
        return res.status(500).json({
            erro: 'Erro ao consultar filme'
        });
    }
}

async function filtrar(req, res) {
    const nome = req.query.nome;

    if (typeof nome !== 'string' || !nome.trim()) {
        return res.status(400).json({
            erro: 'Informe o parâmetro nome'
        });
    }

    try {
        const filmes = await filmeModel.filtrar(nome.trim());
        return res.status(200).json(filmes);
    } catch (erro) {
        return res.status(500).json({
            erro: 'Erro ao filtrar filmes'
        });
    }
}

module.exports = {
    listar,
    buscar,
    filtrar
};
