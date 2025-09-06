import express from 'express';
import { login, logout, signup,updateProfile } from '../controllers/auth.js';
import { protectRoute } from '../middleware/auth.middleware.js';
import { checkAuth } from '../controllers/auth.js';

const router = express.Router();
router.post('/signup',signup);
router.post('/login',login);
router.post('/logout',logout);
router.put('/update-profile',protectRoute,updateProfile);
router.get("/check",protectRoute,checkAuth);// This route checks if the user is authenticated 



export default router;