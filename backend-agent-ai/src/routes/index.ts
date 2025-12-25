import express from 'express'
import chatRoutes from './chatRoute'

const router = express.Router();

router.use('/chat', chatRoutes)

export default router;