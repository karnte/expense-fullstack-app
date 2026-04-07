import express from "express";
import { addIncome, getAllIncomes, deleteIncome, updateIncome,getIncomeOverview } from "../controller/incomeController.js";
import authMiddleware from "../middlewares/auth.js";

const incomeRouter = express.Router();

incomeRouter.post("/add", authMiddleware, addIncome);
incomeRouter.get("/get", authMiddleware, getAllIncomes);

incomeRouter.put("/update/:id", authMiddleware, updateIncome);

incomeRouter.delete("/delete/:id", authMiddleware, deleteIncome);
incomeRouter.get("/overview", authMiddleware, getIncomeOverview);
export default incomeRouter;