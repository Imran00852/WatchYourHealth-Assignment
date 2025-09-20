import express from "express";
import { getUser, login, logout, signup } from "../controllers/user.js";
import { isAuthenticated } from "../middlewares/auth.js";

const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);
router.get("/me", isAuthenticated, getUser);
router.get("/logout", logout);

export default router;
