import { Request, Response } from "express";
import { prisma } from "../config/db"; // adapte ce chemin selon ton projet

export const getProfile = async (
  req: Request & { user?: { userId: string } },
  res: Response) => {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      return res.status(401).json({ message: "Non authentifié" });
    }

    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        email: true,
        expenses: true,
        incomes: true,
      },
    });

    if (!user) {
      return res.status(404).json({ message: "Utilisateur non trouvé" });
    }

    const totalExpenses = user.expenses.reduce((acc, curr) => acc + curr.amount, 0);
    const totalIncomes = user.incomes.reduce((acc, curr) => acc + curr.amount, 0);

    const emailWithoutGmail = user.email.endsWith("@gmail.com")
      ? user.email.slice(0, -10)
      : user.email;

    res.json({
      name: emailWithoutGmail,
      email: user.email,
      totalExpenses,
      totalIncomes,
      phone: "",
    });

  } catch (error) {
    console.error("Erreur serveur :", error);
    res.status(500).json({ message: "Erreur serveur"});
  }
};
