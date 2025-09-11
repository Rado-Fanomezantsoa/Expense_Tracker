
import express from 'express';
import { ENV } from './config/env';
import authRoutes from './routes/authRoutes';
import { prisma } from './config/db';
import { categoryRoutes } from './routes/categoryRoutes';
import { expenseRoutes } from './routes/expenseRoutes';
import { incomeRoutes } from './routes/incomeRoutes';
import cors from 'cors';
import cookieParser from "cookie-parser";
import summaryRoute from './routes/summaryRoute';
import profileRoutes from './routes/profileRoutes';



const app = express();

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,
}));
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
const API_PREFIX = '/api';

// Routes
app.use(`${API_PREFIX}/auth`, authRoutes);
app.use(`${API_PREFIX}/expenses`, expenseRoutes);
app.use(`${API_PREFIX}/incomes`, incomeRoutes);
app.use(`${API_PREFIX}/categories`, categoryRoutes);
app.use( `${API_PREFIX}/summary`, summaryRoute);
app.use(`${API_PREFIX}/user`, profileRoutes);

async function start() {
  try {
    await prisma.$connect();
    console.log('Connected to DB');

    app.listen(ENV.PORT, () => {
      console.log(`Server running on http://localhost:${ENV.PORT}`);
    });
  } catch (error) {
    console.error('Failed to connect to DB', error);
    process.exit(1);
  }
}

start();
