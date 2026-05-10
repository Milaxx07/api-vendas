const clientes = require('../data/clientes');

const listarClientes = (req, res) => {
    res.json(clientes);
};

const criarCliente = (req, res) => {
    const novoCliente = {
        id: clientes.length + 1,
        ...req.body
    };

    clientes.push(novoCliente);

    res.status(201).json(novoCliente);
};

const atualizarCliente = (req, res) => {
    const { id } = req.params;

    const cliente = clientes.find(c => c.id == id);

    if (!cliente) {
        return res.status(404).json({
            mensagem: "Cliente não encontrado"
        });
    }

    Object.assign(cliente, req.body);

    res.json(cliente);
};

const deletarCliente = (req, res) => {
    const { id } = req.params;

    const index = clientes.findIndex(c => c.id == id);

    if (index === -1) {
        return res.status(404).json({
            mensagem: "Cliente não encontrado"
        });
    }

    clientes.splice(index, 1);

    res.json({
        mensagem: "Cliente removido"
    });
};

module.exports = {
    listarClientes,
    criarCliente,
    atualizarCliente,
    deletarCliente
};