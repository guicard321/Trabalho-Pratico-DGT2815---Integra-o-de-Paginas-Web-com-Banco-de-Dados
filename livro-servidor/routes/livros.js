const express = require('express');
const router = express.Router();
const { obterLivros, incluir, excluir } = require('../modelo/livro-dao');

router.get('/', async (req, res) => {
    try {
        const lista = await obterLivros();
        res.json(lista);
    } catch (erro) {
        res.status(500).json({ erro: "Erro ao obter livros" });
    }
});

router.post('/', async (req, res) => {
    try {
        const livro = req.body;
        await incluir(livro);
        res.json({ mensagem: "Livro incluído com sucesso" });
    } catch (erro) {
        res.status(500).json({ erro: "Erro ao incluir livro" });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        const id = req.params.id;
        await excluir(id);
        res.json({ mensagem: "Livro excluído com sucesso" });
    } catch (erro) {
        res.status(500).json({ erro: "Erro ao excluir livro" });
    }
});

module.exports = router;