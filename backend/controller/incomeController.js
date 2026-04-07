import incomeModel from "../models/incomeModel.js";
import getDateRange from "../utils/dateFiller.js";

export async function addIncome(req, res) {
  const userId = req.user._id;
  const { description, amount, category, date } = req.body;

  try {
    if (!description || !amount || !category || !date) {
      return res.status(400).json({
        success: false,
        message: "Please fill all fields",
      });
    }
    const newIncome = new incomeModel({
      userId,
    description,
      amount,
      category,
      date: new Date(date),
      
    });
    await newIncome.save();
    res.status(201).json({
      success: true,
      message: "Income added successfully",
      income: newIncome,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
}

export async function getAllIncomes(req, res) {
  const userId = req.user._id;
  try {
    const incomes = await incomeModel.find({ userId }).sort({ date: -1 });
    res.status(200).json({
      success: true,
      message: "Incomes fetched successfully",
      incomes,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
}

export async function updateIncome(req, res) {
  const userId = req.user._id;
  const { id } = req.params;
  const { description, amount, category, date } = req.body;

  try {
    const updatedIncome = await incomeModel.findOneAndUpdate(
      { _id: id, userId },
      { description, amount, category, date },
      { new: true },
    );
    if (!updatedIncome) {
      return res.status(404).json({
        success: false,
        message: "Income not found",
      });
    }
    res.status(200).json({
      success: true,
      message: "Income updated successfully",
      data: updatedIncome,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
}

//delete income
export async function deleteIncome(req, res) {
  try {
    const income = await incomeModel.findOneAndDelete({
      _id: req.params.id,
      userId: req.user._id,
    });
    if (!income) {
      return res.status(404).json({
        success: false,
        message: "Income not found",
      });
    }
    res.status(200).json({
      success: true,
      message: "Income deleted successfully",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
}

//get income overview
export async function getIncomeOverview(req, res) {
  try {
    const userId = req.user._id;
    const { range = "month" } = req.query;
    const { start, end } = getDateRange(range);

    const incomes = await incomeModel
      .find({
        userId,
        date: { $gte: start, $lte: end },
      })
      .sort({ date: -1 });

    const totalIncome = incomes.reduce((acc, cur) => acc + cur.amount, 0);
    const averageIncome = incomes.length > 0 ? totalIncome / incomes.length : 0;
    const numberOfTransactions = incomes.length;
    const recentTransactions = incomes.slice(0, 9);

    res.status(200).json({
      success: true,
      message: "Income overview fetched successfully",
      data: {
        totalIncome,
        averageIncome,
        numberOfTransactions,
        recentTransactions,
        range
      },
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
}
