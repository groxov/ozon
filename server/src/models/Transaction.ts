import { dbGet, dbAll, dbRun } from '../database/db';
import { randomUUID } from 'crypto';

export interface Transaction {
  id: string;
  request_id?: string;
  type: 'income' | 'expense';
  description: string;
  amount: number;
  date: string;
  created_at: string;
}

export class TransactionModel {
  static async findAll(filters?: { type?: string; startDate?: string; endDate?: string }) {
    let query = 'SELECT * FROM transactions WHERE 1=1';
    const params: any[] = [];

    if (filters?.type) {
      query += ' AND type = ?';
      params.push(filters.type);
    }

    if (filters?.startDate) {
      query += ' AND date >= ?';
      params.push(filters.startDate);
    }

    if (filters?.endDate) {
      query += ' AND date <= ?';
      params.push(filters.endDate);
    }

    query += ' ORDER BY date DESC';

    return await dbAll(query, params) as Transaction[];
  }

  static async findById(id: string): Promise<Transaction | null> {
    const result = await dbGet('SELECT * FROM transactions WHERE id = ?', [id]);
    return result as Transaction | null;
  }

  static async create(data: Omit<Transaction, 'id' | 'created_at'>): Promise<Transaction> {
    const id = randomUUID();
    const now = new Date().toISOString();

    await dbRun(
      `INSERT INTO transactions (id, request_id, type, description, amount, date, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        id,
        data.request_id || null,
        data.type,
        data.description,
        data.amount,
        data.date || now,
        now
      ]
    );

    return await this.findById(id) as Transaction;
  }

  static async delete(id: string): Promise<boolean> {
    const result = await dbRun('DELETE FROM transactions WHERE id = ?', [id]);
    return (result as any).changes > 0;
  }

  static async getStats(startDate?: string, endDate?: string) {
    let query = `
      SELECT 
        SUM(CASE WHEN type = 'income' THEN amount ELSE 0 END) as total_income,
        SUM(CASE WHEN type = 'expense' THEN amount ELSE 0 END) as total_expenses,
        COUNT(CASE WHEN type = 'income' THEN 1 END) as income_count,
        COUNT(CASE WHEN type = 'expense' THEN 1 END) as expense_count
      FROM transactions
      WHERE 1=1
    `;
    const params: any[] = [];

    if (startDate) {
      query += ' AND date >= ?';
      params.push(startDate);
    }

    if (endDate) {
      query += ' AND date <= ?';
      params.push(endDate);
    }

    return await dbGet(query, params) as any;
  }
}

