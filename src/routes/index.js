import{Router} from 'express'
const router = Router()

import produtosRouter from './produtosRoutes.js'
import usuariosRouter from './usuariosRoutes.js'


router.use('/produtos', produtosRouter)
router.use('/usuarios', usuariosRouter)

export default router 