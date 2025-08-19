import express from 'express';
import { login, logout, signup } from '../controllers/auth.controller.js';

import { verifyEmail } from '../controllers/auth.controller.js';

export const router=express();

router.post('/signup',signup);
router.post('/login',login);
router.post('/logout',logout);

router.post('/verify', verifyEmail);