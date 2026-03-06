import express from 'express';
const router = express.Router();
import { createProject, getProjects } from '../controllers/project.controller.js';
import { protect } from '../middleware/auth.middleware.js';

router.route('/')
    .post(protect, createProject)
    .get(protect, getProjects);

export default router;
