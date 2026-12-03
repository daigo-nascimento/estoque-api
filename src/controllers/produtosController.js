class produtoController {
    
    static criarProduto(req, res) {
    let produto = req.body
    //res.send()

    res.status(201).json({
        "status": "Criado",
        "codigo": 201,
        "mensagem": `O produto foi criado! Nome: ${produto.nome}, Valor: ${produto.preco}`

    })
    }

    static alterarProduto(req, res) {
    let id = req.params.id
     res.status(200).json({
        "status": "Alterado",
        "codigo": 200,
        "mensagem": `O produto ${id} foi alterado! Nome: ${produto.nome}, Valor: ${produto.preco}`

    })
    }
}

export default produtoController