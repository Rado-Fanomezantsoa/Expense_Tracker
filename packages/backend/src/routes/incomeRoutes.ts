import { Router } from "express";
import { getIncomes, getIncomeById, createIncome, updateIncome, deleteIncome } from "../controllers/incomeController";
import { authMiddleware } from "../middlwares/auth";

const router = Router();

router.get("", authMiddleware, getIncomes);
router.get("/:id", authMiddleware, getIncomeById);
router.post("/new", authMiddleware, createIncome);
router.put("/:id/edit", authMiddleware, updateIncome);
router.delete("/:id", authMiddleware, deleteIncome);

export {router as incomeRoutes};