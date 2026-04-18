import { Request, Response } from 'express';
import { TransactionModel } from '../models/Transaction';
import { dbAll } from '../database/db';

export const getTransactions = async (req: Request, res: Response) => {
  try {
    const { type, startDate, endDate } = req.query;
    const transactions = await TransactionModel.findAll({
      type: type as string,
      startDate: startDate as string,
      endDate: endDate as string
    });
    res.json({ success: true, data: transactions || [] });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const getFinanceStats = async (req: Request, res: Response) => {
  try {
    const { startDate, endDate } = req.query;
    const stats = await TransactionModel.getStats(
      startDate as string,
      endDate as string
    );

    const totalIncome = stats.total_income || 0;
    const totalExpenses = stats.total_expenses || 0;
    const profit = totalIncome - totalExpenses;
    const margin = totalIncome > 0 ? ((profit / totalIncome) * 100).toFixed(1) : 0;

    // Средний чек
    const avgCheck = stats.income_count > 0 ? (totalIncome / stats.income_count).toFixed(0) : 0;

    res.json({
      success: true,
      data: {
        totalIncome,
        totalExpenses,
        profit,
        margin: parseFloat(margin),
        avgCheck: parseFloat(avgCheck),
        incomeCount: stats.income_count || 0,
        expenseCount: stats.expense_count || 0
      }
    });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const createTransaction = async (req: Request, res: Response) => {
  try {
    const { request_id, type, description, amount, date } = req.body;
    const transaction = await TransactionModel.create({
      request_id,
      type,
      description,
      amount,
      date
    });
    res.status(201).json({ success: true, data: transaction });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const deleteTransaction = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const deleted = await TransactionModel.delete(id);
    if (!deleted) {
      return res.status(404).json({ success: false, error: 'Транзакция не найдена' });
    }
    res.json({ success: true, message: 'Транзакция удалена' });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

