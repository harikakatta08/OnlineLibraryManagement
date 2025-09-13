import express from "express";
import Favorite from "../models/fav_model.js";
import Book from "../models/book_model.js";
import reg_data from "../models/reg_model.js";
import { authenticateToken } from "../middlewares/auth.middleware.js";
import { addfav, allfav, removefav } from "../controllers/favControllers.js";

const router = express.Router();


router.post("/add",authenticateToken,addfav);

router.delete("/remove",authenticateToken,removefav);

router.get("/:userId", authenticateToken,allfav);

export default router;
