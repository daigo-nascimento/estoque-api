import{Router} from 'express'
const router = Router()

import produtosRouter from './produtosRoutes.js'


router.use('/produtos', produtosRouter)

export default router 