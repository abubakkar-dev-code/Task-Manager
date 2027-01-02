import express from 'express'
import { completeTask, createTask, getAllTasks } from '../controllers/task.controller.js'
import { authenticate } from '../middleware/auth.middleware.js'

const router = express.Router()
router.post('/', authenticate, createTask)
router.get("/", authenticate, getAllTasks)
router.patch('/:id/complete', completeTask)
export default router
