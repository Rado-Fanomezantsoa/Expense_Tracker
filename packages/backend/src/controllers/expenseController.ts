import { Request, Response } from "express";
import { prisma } from "../config/db";

// Get all expenses
export const getExpenses = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.userId;

    const expenses = await prisma.expense.findMany({
      where: { userId },
      include: { category: true }, //  inclure la catégorie
    });

    return res.json(expenses);
  } catch (error) {
    return res.status(500).json({ message: "Something went wrong", error });
  }
};

// Get single expense
export const getExpenseById = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.userId;
    const { id } = req.params;

    const expense = await prisma.expense.findFirst({
      where: { id: String(id), userId },
      include: { category: true }, //  inclure la catégorie
    });

    if (!expense) {
      return res.status(404).json({ message: "Expense not found" });
    }

    return res.json(expense);
  } catch (error) {
    return res.status(500).json({ message: "Something went wrong", error });
  }
};

// Create expense
export const createExpense = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.userId;
    const { amount, date, categoryId, description, type, startDate, endDate } = req.body;

    if (!amount || !date || !categoryId) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const parsedAmount = parseFloat(amount);
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      return res.status(400).json({ message: "Amount must be a positive number" });
    }

    const expense = await prisma.expense.create({
      data: {
        amount: parsedAmount,
        date,
        description,
        type,
        startDate,
        endDate,
        userId,
        categoryId: String(categoryId),
      },
      include: { category: true }, //  inclure la catégorie dans la réponse
    });

    return res.status(201).json(expense);
  } catch (error) {
    return res.status(500).json({ message: "Something went wrong", error });
  }
};

// Update expense
export const updateExpense = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.userId;
    const { id } = req.params;

    const expense = await prisma.expense.findFirst({
      where: { id: String(id), userId },
    });

    if (!expense) {
      return res.status(404).json({ message: "Expense not found" });
    }

    const updatedExpense = await prisma.expense.update({
      where: { id: expense.id },
      data: req.body,
      include: { category: true }, //  inclure la catégorie
    });

    return res.json(updatedExpense);
  } catch (error) {
    return res.status(500).json({ message: "Something went wrong", error });
  }
};

// Delete expense
export const deleteExpense = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.userId;
    const { id } = req.params;

    const expense = await prisma.expense.findFirst({
      where: { id: String(id), userId },
    });

    if (!expense) {
      return res.status(404).json({ message: "Expense not found" });
    }

    await prisma.expense.delete({ where: { id: expense.id } });

    return res.status(204).send();
  } catch (error) {
    return res.status(500).json({ message: "Something went wrong", error });
  }
};
