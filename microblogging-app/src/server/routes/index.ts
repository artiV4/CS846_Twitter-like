import { Router } from 'express';
import express from 'express';
import postsRoutes from './posts';
import usersRoutes from './users';

const router = Router();

const setupRoutes = (app: express.Application) => {
    app.use('/api/posts', postsRoutes);
    app.use('/api/users', usersRoutes);
};

export default setupRoutes;