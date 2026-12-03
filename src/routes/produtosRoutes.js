import {Router} from 'express'
const router = Router()

import produtoController from '../controllers/produtosController.js'

router.get('/',(req, res) => {
    let produto = req.body
    //res.send()

    res.status(200).json({
        "status": "OK",
        "codigo": 200,
        "mensagem": `Bem vindo`

    })
})

router.post('/', produtoController.criarProduto)

router.put('/:id', produtoController.alterarProduto)

router.delete('/:id', (req, res) => {
    let id = req.params.id
    res.status(200).json({
        "status": "Deletado",
        "codigo": 200,
        "mensagem": `O produto ${id} foi removido`

    })
})

export default router