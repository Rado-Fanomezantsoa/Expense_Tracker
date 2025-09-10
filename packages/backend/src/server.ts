import express from "express";
import { ENV } from "./config/env";
import authRoutes from "./routes/authRoutes";
import expenseRoutes from "./routes/expenseRoutes";
import categoryRoutes from "./routes/categoryRoutes"
import { prisma } from './config/db';
import cors from "cors";



const app = express();

app.use(cors())
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api", expenseRoutes);
app.use("/api", categoryRoutes)


async function start() {
  try {
    await prisma.$connect();
    console.log("Connected to DB");

    app.listen(ENV.PORT, () => {
      console.log(`Server running on http://localhost:${ENV.PORT}`);
    });
  } catch (error) {
    console.error("Failed to connect to DB", error);
    process.exit(1);
  }
}

start();

