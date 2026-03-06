import express from 'express';
const router = express.Router();
import { registerUser, authUser } from '../controllers/auth.controller.js';

router.post('/register', registerUser);
router.post('/login', authUser);

export default router;
