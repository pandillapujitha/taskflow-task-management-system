import { Router } from 'express';
import * as tasks from '../controllers/taskController.js';
import { validateId, validateTask } from '../middleware/validate.js';

const router = Router();

router.get('/stats', tasks.getStats); // must come before /:id
router.route('/').get(tasks.getTasks).post(validateTask(false), tasks.createTask);
router
  .route('/:id')
  .get(validateId, tasks.getTask)
  .put(validateId, validateTask(true), tasks.updateTask)
  .delete(validateId, tasks.deleteTask);

export default router;
