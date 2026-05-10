const pedidos = require('../data/pedidos');

const listarPedidos = (req, res) => {
    res.json(pedidos);
};

const criarPedido = (req, res) => {
    const novoPedido = {
        id: pedidos.length + 1,
        ...req.body
    };

    pedidos.push(novoPedido);

    res.status(201).json(novoPedido);
};

const atualizarPedido = (req, res) => {
    const { id } = req.params;

    const pedido = pedidos.find(p => p.id == id);

    if (!pedido) {
        return res.status(404).json({
            mensagem: "Pedido não encontrado"
        });
    }

    Object.assign(pedido, req.body);

    res.json(pedido);
};

const deletarPedido = (req, res) => {
    const { id } = req.params;

    const index = pedidos.findIndex(p => p.id == id);

    if (index === -1) {
        return res.status(404).json({
            mensagem: "Pedido não encontrado"
        });
    }

    pedidos.splice(index, 1);

    res.json({
        mensagem: "Pedido removido"
    });
};

module.exports = {
    listarPedidos,
    criarPedido,
    atualizarPedido,
    deletarPedido
};