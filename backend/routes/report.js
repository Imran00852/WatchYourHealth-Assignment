import express from "express";
import { generateReport } from "../controllers/report.js";
import { isAuthenticated } from "../middlewares/auth.js";

const router = express.Router();

router.post("/generate-report", isAuthenticated, generateReport);

export default router;
