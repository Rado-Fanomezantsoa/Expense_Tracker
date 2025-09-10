import { Request, Response } from "express";
import { prisma } from "../config/db";

// Get all categories
export const getCategories = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.userId;

    const categories = await prisma.category.findMany({
      where: { userId },
      select: {
        id: true,
        name: true,
      },
    });

    return res.status(200).json(categories);
  } catch (error) {
    return res.status(500).json({ message: "Something went wrong", error });
  }
};

// Create a new category
export const createCategory = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.userId;
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({ message: "Missing required field: name" });
    }

    const category = await prisma.category.create({
      data: {
        name,
        userId,
      },
      select: {
        id: true,
        name: true,
      },
    });

    return res.status(201).json(category);
  } catch (error) {
    return res.status(500).json({ message: "Something went wrong", error });
  }
};

// Update a category
export const updateCategory = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.userId;
    const { id } = req.params;
    const { name } = req.body;

    const category = await prisma.category.findFirst({
      where: { id, userId },
    });

    if (!category) {
      return res.status(404).json({ message: "Category not found" });
    }

    if (!name) {
      return res.status(400).json({ message: "Missing required field: name" });
    }

    const updatedCategory = await prisma.category.update({
      where: { id },
      data: { name },
      select: {
        id: true,
        name: true,
      },
    });

    return res.status(200).json(updatedCategory);
  } catch (error) {
    return res.status(500).json({ message: "Something went wrong", error });
  }
};

// Delete a category
export const deleteCategory = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.userId;
    const { id } = req.params;

    const category = await prisma.category.findFirst({
      where: { id, userId },
    });

    if (!category) {
      return res.status(404).json({ message: "Category not found" });
    }

    await prisma.category.delete({
      where: { id },
    });

    return res.status(204).send();
  } catch (error) {
    return res.status(500).json({ message: "Something went wrong", error });
  }
};