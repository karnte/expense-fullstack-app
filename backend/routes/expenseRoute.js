import express from "express";
import { addExpense, getAllExpenses, deleteExpense, updateExpense, getExpenseOverview } from "../controller/expenseController.js";
import authMiddleware from "../middlewares/auth.js";

const expenseRouter = express.Router();

expenseRouter.post("/add", authMiddleware, addExpense);
expenseRouter.get("/get", authMiddleware, getAllExpenses);

expenseRouter.put("/update/:id", authMiddleware, updateExpense);

expenseRouter.delete("/delete/:id", authMiddleware, deleteExpense);
expenseRouter.get("/overview", authMiddleware, getExpenseOverview);

export default expenseRouter;
