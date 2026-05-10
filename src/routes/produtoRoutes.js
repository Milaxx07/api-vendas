const express = require('express');

const router = express.Router();

const {
    listarProdutos,
    criarProduto,
    atualizarProduto,
    deletarProduto
} = require('../controllers/produtoController');

router.get('/', listarProdutos);

router.post('/', criarProduto);

router.put('/:id', atualizarProduto);

router.delete('/:id', deletarProduto);

module.exports = router;