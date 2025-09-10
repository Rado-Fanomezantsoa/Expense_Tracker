import { Response } from "express";
import { prisma } from "../config/db";
import { AuthRequest } from "../types/AuthRequest";


export const getMonthlySummary = async (req: AuthRequest, res: Response) => {
  try {
    const { month } = req.query;
    const userId = req.user!.userId;

    let startDate: Date;
    let endDate: Date;

    if (month) {

      if (!/^\d{4}-\d{2}$/.test(month as string)) {
        return res.status(400).json({ message: "Invalid month format, use YYYY-MM" });
      }
      startDate = new Date(`${month}-01`);
      endDate = new Date(startDate);
      endDate.setMonth(endDate.getMonth() + 1);
    } else {
      const now = new Date();
      startDate = new Date(now.getFullYear(), now.getMonth(), 1);
      endDate = new Date(now.getFullYear(), now.getMonth() + 1, 1);
    }

    const totalIncome = await prisma.income.aggregate({
      _sum: { amount: true },
      where: { userId, date: { gte: startDate, lt: endDate } },
    });

    const totalExpense = await prisma.expense.aggregate({
      _sum: { amount: true },
      where: { userId, date: { gte: startDate, lt: endDate } },
    });

    const income = totalIncome._sum.amount || 0;
    const expense = totalExpense._sum.amount || 0;
    const balance = income - expense;

    return res.json({
      month: month || `${startDate.getFullYear()}-${String(startDate.getMonth() + 1).padStart(2, "0")}`,
      income,
      expense,
      balance,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Something went wrong" });
  }
};






export const getSummaryBetweenDates = async (req: AuthRequest, res: Response) => {
  try {
    const { start, end, month } = req.query;
    const userId = req.user!.userId;

    let startDate: Date;
    let endDate: Date;

    if (month) {
      if (!/^\d{4}-\d{2}$/.test(month as string)) {
        return res.status(400).json({ message: "Invalid month format, use YYYY-MM" });
      }
      startDate = new Date(`${month}-01`);
      endDate = new Date(startDate);
      endDate.setMonth(endDate.getMonth() + 1);
    } else if (start && end) {
      startDate = new Date(start as string);
      endDate = new Date(end as string);
    } else {
      // défaut : mois actuel
      const now = new Date();
      startDate = new Date(now.getFullYear(), now.getMonth(), 1);
      endDate = new Date(now.getFullYear(), now.getMonth() + 1, 1);
    }

    const totalIncome = await prisma.income.aggregate({
      _sum: { amount: true },
      where: { userId, date: { gte: startDate, lt: endDate } },
    });

    const totalExpense = await prisma.expense.aggregate({
      _sum: { amount: true },
      where: { userId, date: { gte: startDate, lt: endDate } },
    });

    const income = totalIncome._sum.amount || 0;
    const expense = totalExpense._sum.amount || 0;
    const balance = income - expense;

    return res.json({
      start: startDate.toISOString().split("T")[0],
      end: endDate.toISOString().split("T")[0],
      income,
      expense,
      balance,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Something went wrong" });
  }
};





export const getAlerts = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user!.userId;

    const now = new Date();
    const startDate = new Date(now.getFullYear(), now.getMonth(), 1);
    const endDate = new Date(now.getFullYear(), now.getMonth() + 1, 1);

    const totalIncome = await prisma.income.aggregate({
      _sum: { amount: true },
      where: { userId, date: { gte: startDate, lt: endDate } },
    });

    const totalExpense = await prisma.expense.aggregate({
      _sum: { amount: true },
      where: { userId, date: { gte: startDate, lt: endDate } },
    });

    const income = totalIncome._sum.amount || 0;
    const expense = totalExpense._sum.amount || 0;

    if (expense > income) {
      return res.json({
        alert: true,
        message: `You've exceeded your monthly budget by $${(expense - income).toFixed(2)}`,
      });
    }

    return res.json({
      alert: false,
      message: "You're within your monthly budget",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Something went wrong" });
  }
};
