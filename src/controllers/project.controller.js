import Project from '../models/Project.js';
import crypto from 'crypto';

export const createProject = async (req, res) => {
    if (!req.body) {
        return res.status(400).json({ message: 'Request body is missing' });
    }
    const { name } = req.body;

    try {
        const key = crypto.randomBytes(16).toString('hex');
        const project = await Project.create({
            name,
            key
        });

        res.status(201).json(project);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getProjects = async (req, res) => {
    try {
        const projects = await Project.find();
        res.json(projects);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
