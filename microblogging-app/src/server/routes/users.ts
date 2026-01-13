import { Router } from 'express';
import UsersController from '../controllers/usersController';

const router = Router();
const usersController = new UsersController();

// Route for user registration
router.post('/register', usersController.createUser);

// Route for user login
router.post('/login', usersController.loginUser);

// Route for viewing a user's profile and their posts
router.get('/:userId', usersController.getUserProfile);

export default router;