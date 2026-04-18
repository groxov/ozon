import { dbGet, dbAll, dbRun } from '../database/db';
import { randomUUID } from 'crypto';

export interface Client {
  id: string;
  name: string;
  phone: string;
  email?: string;
  address?: string;
  notes?: string;
  created_at: string;
  updated_at: string;
}

export class ClientModel {
  static async findAll() {
    return await dbAll('SELECT * FROM clients ORDER BY created_at DESC') as Client[];
  }

  static async findById(id: string): Promise<Client | null> {
    const result = await dbGet('SELECT * FROM clients WHERE id = ?', [id]);
    return result as Client | null;
  }

  static async findByPhone(phone: string): Promise<Client | null> {
    const result = await dbGet('SELECT * FROM clients WHERE phone = ?', [phone]);
    return result as Client | null;
  }

  static async create(data: Omit<Client, 'id' | 'created_at' | 'updated_at'>): Promise<Client> {
    const id = randomUUID();
    const now = new Date().toISOString();

    await dbRun(
      `INSERT INTO clients (id, name, phone, email, address, notes, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id,
        data.name,
        data.phone,
        data.email || null,
        data.address || null,
        data.notes || null,
        now,
        now
      ]
    );

    return await this.findById(id) as Client;
  }

  static async update(id: string, data: Partial<Client>): Promise<Client | null> {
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
      `UPDATE clients SET ${updates.join(', ')} WHERE id = ?`,
      params
    );

    return await this.findById(id);
  }

  static async delete(id: string): Promise<boolean> {
    const result = await dbRun('DELETE FROM clients WHERE id = ?', [id]);
    return (result as any).changes > 0;
  }
}

