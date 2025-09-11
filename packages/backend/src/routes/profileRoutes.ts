import express from 'express';
import { getProfile } from '../controllers/profileController';
import { authMiddleware } from '../middlwares/auth';

const router = express.Router();

router.get('/profile', authMiddleware, getProfile);

export default router;