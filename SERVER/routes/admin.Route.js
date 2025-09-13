// import { Router } from "express";
// import { addAdmin } from "../controllers/addAdmin_cont.js";
// import { isAdmin } from "../middlewares/adminCheck.Middleware.js";
// import { authenticateToken } from '../middlewares/auth.middleware.js';
// import { getAllUsers } from '../controllers/reg_controller.js';
// import { getAdminProfile, updateAdminProfile } from '../controllers/adminProfile.controller.js';

// const router = Router();

// router.post("/addAdmin", authenticateToken, isAdmin, addAdmin);

// router.get("/users", authenticateToken, isAdmin, getAllUsers);
// // ✅ Profile routes
// router.get("/profile", authenticateToken, isAdmin, getAdminProfile);
// router.put("/profile", authenticateToken, isAdmin, updateAdminProfile);
// export default router;










// import express from 'express';
// import { authenticateToken } from '../middlewares/auth.middleware.js';
// import { isAdmin } from '../middlewares/adminCheck.Middleware.js';
// import { getAdminProfile, updateAdminProfile } from '../controllers/adminProfile.controller.js';

// const router = express.Router();

// router.get("/profile", authenticateToken, isAdmin, getAdminProfile);
// router.put("/profile", authenticateToken, isAdmin, updateAdminProfile);

// export default router;








import express from 'express';
import { authenticateToken } from '../middlewares/auth.middleware.js';
import { isAdmin } from '../middlewares/adminCheck.Middleware.js';
import {
  getAdminProfile,
  updateAdminProfile
} from '../controllers/adminProfile.controller.js';
import { getAllUsers } from '../controllers/user.controller.js'; // ✅ Import user fetch controller

const router = express.Router();

// Admin Profile Routes
router.get("/profile", authenticateToken, isAdmin, getAdminProfile);
router.put("/profile", authenticateToken, isAdmin, updateAdminProfile);

// Registered Users Route
router.get("/users", authenticateToken, isAdmin, getAllUsers); // ✅ Admin-only access to users

export default router;

