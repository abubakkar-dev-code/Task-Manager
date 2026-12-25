import express from 'express'
import { completeTask, createTask, getAllTasks } from '../controllers/task.controller.js'

const router = express.Router()
router.post('/', createTask)
router.get("/", getAllTasks)
router.patch('/:id/complete', completeTask)
export default router
