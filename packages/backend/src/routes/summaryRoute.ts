import { Router } from "express";
import { getMonthlySummary, getSummaryBetweenDates, getAlerts } from "../controllers/summaryController";
import { authMiddleware } from "../middlwares/auth";

const router = Router();

router.get("/monthly", authMiddleware, getMonthlySummary);
router.get("/", authMiddleware, getSummaryBetweenDates);
router.get("/alerts", authMiddleware, getAlerts);

export default router;
