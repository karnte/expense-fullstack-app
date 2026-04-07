import expenseModel from "../models/expenseModel.js";
import getDateRange from "../utils/dateFiller.js";


//add expense
export async function addExpense(req, res) {
  const userId = req.user._id;
  const { description, amount, category, date } = req.body;
  try {
    if (!description || !amount || !category || !date) {
      return res.status(400).json({
        success: false,
        message: "Please fill all fields",
      });
    }

    const newExpense = new expenseModel({
      description,
      amount,
      category,
      date: new Date(date),
      userId,
    });

    await newExpense.save();

    res.status(201).json({
      success: true,
      message: "Expense added successfully",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
}

//to get all expenses of a user
export async function getAllExpenses(req, res) {
  const userId = req.user._id;
  try {
    const expenses = await expenseModel.find({ userId }).sort({ date: -1 });
    res.status(200).json({
      success: true,
      message: "Expenses fetched successfully",
      expenses,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
}

//update an expense
export async function updateExpense(req, res) {
  const userId = req.user._id;
  const { id } = req.params;
  const { description, amount, category, date } = req.body;

  try {
    if (!description || !amount || !category || !date) {
      return res.status(400).json({
        success: false,
        message: "Please fill all fields",
      });
    }

    const expense = await expenseModel.findOne({ _id: id, userId });

    if (!expense) {
      return res.status(404).json({
        success: false,
        message: "Expense not found",
      });
    }
    res.json({
      success: true,
      message: "Expense updated successfully",
      expense,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
}

//delete an expense
export async function deleteExpense(req, res) {
  const userId = req.user._id;
  const { id } = req.params;

  try {
    const expense = await expenseModel.findOneAndDelete({ _id: id, userId });

    if (!expense) {
      return res.status(404).json({
        success: false,
        message: "Expense not found",
      });
    }

    res.json({
      success: true,
      message: "Expense deleted successfully",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
}

//get expense overview
export async function getExpenseOverview(req, res) {
  const userId = req.user._id;
  const { month, year } = req.query;

  try {
    if (!month || !year) {
      return res.status(400).json({
        success: false,
        message: "Please provide month and year",
      });
    }

    const { startDate, endDate } = getDateRange(month, year);

        const expense = await expenseModel.find({
      userId,
      date: { $gte: start, $lte: end },
    }).sort({ date: -1 });

    const totalExpense = expense.reduce((acc, cur) => acc + cur.amount, 0);
    const averageExpense =
      expense.length > 0 ? totalExpense / expense.length : 0;
    const numberOfTransactions = expense.length;

    const recentExpenses = expense.slice(0, 5);

    res.status(200).json({
      success: true,
      message: "Expense overview fetched successfully",
      totalExpense,
      averageExpense,
      numberOfTransactions,
      recentExpenses,
      range
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
}
