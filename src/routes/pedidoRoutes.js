const express = require('express');

const router = express.Router();

const {
    listarPedidos,
    criarPedido,
    atualizarPedido,
    deletarPedido
} = require('../controllers/pedidoController');

router.get('/', listarPedidos);

router.post('/', criarPedido);

router.put('/:id', atualizarPedido);

router.delete('/:id', deletarPedido);

module.exports = router;