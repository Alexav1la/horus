import { Router } from 'express';
import { getUsers } from '../controller/user.controller.js'; 
import { CreateUser } from '../controller/user.controller.js';
import { PostUser } from '../controller/user.controller.js';
import { DeleteUser } from '../controller/user.controller.js';
import { UpdateUser } from '../controller/user.controller.js';


const router = Router();

router.get('/users', getUsers);

router.get('/users/:id',CreateUser );

router.post('/users', PostUser);
  
router.delete('/users/:id', DeleteUser);

router.put('/users/:id', UpdateUser);

export default router;