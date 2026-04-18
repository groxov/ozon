import { dbGet, dbAll, dbRun } from '../database/db';
import { randomUUID } from 'crypto';

export interface Employee {
  id: string;
  name: string;
  position: string;
  specialization: string;
  phone: string;
  email?: string;
  status: 'active' | 'inactive';
  completed_repairs: number;
  created_at: string;
  updated_at: string;
}

export class EmployeeModel {
  static async findAll() {
    return await dbAll('SELECT * FROM employees ORDER BY name') as Employee[];
  }

  static async findById(id: string): Promise<Employee | null> {
    const result = await dbGet('SELECT * FROM employees WHERE id = ?', [id]);
    return result as Employee | null;
  }

  static async create(data: Omit<Employee, 'id' | 'created_at' | 'updated_at' | 'completed_repairs'>): Promise<Employee> {
    const id = randomUUID();
    const now = new Date().toISOString();

    await dbRun(
      `INSERT INTO employees (id, name, position, specialization, phone, email, status, completed_repairs, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id,
        data.name,
        data.position,
        data.specialization,
        data.phone,
        data.email || null,
        data.status || 'active',
        0,
        now,
        now
      ]
    );

    return await this.findById(id) as Employee;
  }

  static async update(id: string, data: Partial<Employee>): Promise<Employee | null> {
    const updates: string[] = [];
    const params: any[] = [];

    Object.entries(data).forEach(([key, value]) => {
      if (key !== 'id' && key !== 'created_at') {
        updates.push(`${key} = ?`);
        params.push(value);
      }
    });

    if (updates.length === 0) {
      return await this.findById(id);
    }

    updates.push('updated_at = ?');
    params.push(new Date().toISOString());
    params.push(id);

    await dbRun(
      `UPDATE employees SET ${updates.join(', ')} WHERE id = ?`,
      params
    );

    return await this.findById(id);
  }

  static async delete(id: string): Promise<boolean> {
    const result = await dbRun('DELETE FROM employees WHERE id = ?', [id]);
    return (result as any).changes > 0;
  }
}

