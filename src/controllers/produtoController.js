const produtos = require('../data/produtos');

const listarProdutos = (req, res) => {
    res.json(produtos);
};

const criarProduto = (req, res) => {
    const novoProduto = {
        id: produtos.length + 1,
        ...req.body
    };

    produtos.push(novoProduto);

    res.status(201).json(novoProduto);
};

const atualizarProduto = (req, res) => {
    const { id } = req.params;

    const produto = produtos.find(p => p.id == id);

    if (!produto) {
        return res.status(404).json({
            mensagem: "Produto não encontrado"
        });
    }

    Object.assign(produto, req.body);

    res.json(produto);
};

const deletarProduto = (req, res) => {
    const { id } = req.params;

    const index = produtos.findIndex(p => p.id == id);

    if (index === -1) {
        return res.status(404).json({
            mensagem: "Produto não encontrado"
        });
    }

    produtos.splice(index, 1);

    res.json({
        mensagem: "Produto removido"
    });
};

module.exports = {
    listarProdutos,
    criarProduto,
    atualizarProduto,
    deletarProduto
};