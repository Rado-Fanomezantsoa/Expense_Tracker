import { Router } from "express";
import { getExpenses, getExpenseById, createExpense, updateExpense, deleteExpense } from "../controllers/expenseController";
import { authMiddleware } from "../middlwares/auth";

const router = Router();

router.get("/expenses", authMiddleware, getExpenses);
router.get("/expenses/:id", authMiddleware, getExpenseById);
router.post("/expenses/new", authMiddleware, createExpense);
router.put("/expenses/:id/edit", authMiddleware, updateExpense);
router.delete("/expenses/:id", authMiddleware, deleteExpense);

export default router;