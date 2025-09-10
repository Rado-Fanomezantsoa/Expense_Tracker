# Expense_Tracker

A full-stack web application that enables users to track personal expenses and income, upload receipts, set up recurring expenses with a defined duration, and receive alerts when they exceed their monthly budget.

## Project Structure

```
├── packages
│ ├── frontend # React Vite
│ └── backend # Express.js + Prisma + PostgreSQL
```

## How to install it

### Clone the repository

```bash
git clone https://github.com/Rado-Fanomezantsoa/Expense_Tracker.git
cd Expense_Tracker
```

### Install dependencies

At the root, run:

```bash
npm install
```

### Setup environnement variables

See on .env.example in both `frontend` and `backend` folder and create .env file

### Setup Prisma

To have the same schema in postgress database run this prisma command:

```bash
cd packages/backend
npx prisma db push
```

> **Note:** If you have a problem about environnement variable, please install `dotenv` globaly in your machine and run this command in backend folder: `dotenv -e .env npx prisma db push`

## How to run it

First run the backend:

```bash
cd packages/backend
npm run start
```

And then open another terminal to run frontend:

```bash
cd packages/frontend
npm run dev
```
