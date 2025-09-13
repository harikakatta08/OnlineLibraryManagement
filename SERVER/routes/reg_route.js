import { user_reg, user_login, getUserDashboard } from "../controllers/reg_controller.js";
import express from 'express'
import { Router } from "express"
import { authenticateToken } from '../middlewares/auth.middleware.js';

const router = express.Router()

router.post('/register',user_reg)
router.post('/login',user_login)

router.get('/dashboard', authenticateToken, getUserDashboard);

export default router