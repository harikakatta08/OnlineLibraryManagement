// // routes/visitor.routes.js
// import { Router } from "express";
// import { recordVisitor, getMonthlyVisitors } from "../controllers/visitor.controller.js";
// const router = Router();

// router.get('/track-visit', recordVisitor);
// router.get('/monthly-visitors', getMonthlyVisitors);

// export default router;

// routes/visitor.routes.js
import { Router } from "express";
import { recordVisitor, getMonthlyVisitors } from "../controllers/visitor.controller.js";
import { authenticateToken } from "../middlewares/auth.middleware.js";

const router = Router();

router.get('/track-visit', authenticateToken, recordVisitor);
router.get('/monthly-visitors', getMonthlyVisitors);

export default router;
