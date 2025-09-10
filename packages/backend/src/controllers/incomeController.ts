import { Request, Response } from 'express';
import { prisma } from '../config/db';

// Get all incomes
export const getIncomes = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.userId;

    const incomes = await prisma.income.findMany({
      where: { userId },
    });

    return res.json(incomes);
  } catch (error) {
    return res.status(500).json({ message: 'Something went wrong', error });
  }
};

// Get single income
export const getIncomeById = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.userId;
    const { id } = req.params;

    const income = await prisma.income.findFirst({
      where: { id: String(id), userId },
    });

    if (!income) {
      return res.status(404).json({ message: 'Income not found' });
    }

    return res.json(income);
  } catch (error) {
    return res.status(500).json({ message: 'Something went wrong', error });
  }
};

// Create income
export const createIncome = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.userId;
    const { amount, date, description, source } = req.body;

    if (!(amount && date && source)) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const parsedAmount = parseFloat(amount);
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      return res.status(400).json({ message: 'Amount must be a positive number' });
    }

    const income = await prisma.income.create({
      data: {
        amount: parsedAmount,
        date: new Date(date),
        description,
        source,
        userId,
      },
    });

    return res.status(201).json(income);
  } catch (error) {
    return res.status(500).json({ message: 'Something went wrong', error });
  }
};

// Update income
export const updateIncome = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.userId;
    const { id } = req.params;

    const income = await prisma.income.findFirst({
      where: { id: String(id), userId },
    });

    if (!income) {
      return res.status(404).json({ message: 'Income not found' });
    }

    const parsedAmount = parseFloat(req.body.amount);
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      return res.status(400).json({ message: 'Amount must be a positive number' });
    }

    const updatedIncome = await prisma.income.update({
      where: { id: income.id },
      data: { ...req.body, amount: parsedAmount, date: new Date(req.body.date) },
    });

    return res.json(updatedIncome);
  } catch (error) {
    return res.status(500).json({ message: 'Something went wrong', error });
  }
};

// Delete income
export const deleteIncome = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.userId;
    const { id } = req.params;

    const income = await prisma.income.findFirst({
      where: { id: String(id), userId },
    });

    if (!income) {
      return res.status(404).json({ message: 'Income not found' });
    }

    await prisma.income.delete({ where: { id: income.id } });

    return res.status(204).send();
  } catch (error) {
    return res.status(500).json({ message: 'Something went wrong', error });
  }
};
