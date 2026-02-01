import express from 'express';
import {
  createTask,
  updateTask,
  toggleTaskCompletion,
  deleteTask
} from '../controllers/taskController.js';
import { validateTask } from '../middleware/validation.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// All routes are protected and require authentication
router.use(authenticateToken);

router.post('/:todoListId', validateTask, createTask);
router.put('/:taskId', validateTask, updateTask);
router.patch('/:taskId/completion', toggleTaskCompletion);
router.delete('/:taskId', deleteTask);

export default router;