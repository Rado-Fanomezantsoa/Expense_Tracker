import { Router } from "express";
import { getExpenses, getExpenseById, createExpense, updateExpense, deleteExpense } from "../controllers/expenseController";
import { authMiddleware } from "../middlwares/auth";

const router = Router();

router.get("", authMiddleware, getExpenses);
router.get("/:id", authMiddleware, getExpenseById);
router.post("/new", authMiddleware, createExpense);
router.put("/:id/edit", authMiddleware, updateExpense);
router.delete("/:id", authMiddleware, deleteExpense);

export {router as expenseRoutes};