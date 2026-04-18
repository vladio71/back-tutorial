import { Router } from 'express';
import * as todoController from '../controllers/todoController.js';
import authenticate from '../middleware/auth.js';

const router = Router();

router.use(authenticate);

router.get('/', todoController.getAll);
router.post('/', todoController.create);
router.put('/:id', todoController.update);
router.delete('/:id', todoController.remove);

export default router;
