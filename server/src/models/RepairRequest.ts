import { dbGet, dbAll, dbRun } from '../database/db';
import { randomUUID } from 'crypto';

export interface RepairRequest {
  id: string;
  client_id?: string;
  client_name: string;
  client_phone: string;
  client_email?: string;
  device_type: string;
  device_model: string;
  serial_number?: string;
  problem: string;
  status: 'new' | 'in_progress' | 'waiting_parts' | 'completed' | 'cancelled';
  priority: 'low' | 'medium' | 'high';
  assigned_to?: string;
  estimated_cost?: number;
  actual_cost?: number;
  notes?: string;
  created_at: string;
  updated_at: string;
  completed_at?: string;
}

export class RepairRequestModel {
  static async findAll(filters?: { status?: string; assigned_to?: string }) {
    let query = 'SELECT * FROM repair_requests WHERE 1=1';
    const params: any[] = [];

    if (filters?.status) {
      query += ' AND status = ?';
      params.push(filters.status);
    }

    if (filters?.assigned_to) {
      query += ' AND assigned_to = ?';
      params.push(filters.assigned_to);
    }

    query += ' ORDER BY created_at DESC';

    return await dbAll(query, params) as RepairRequest[];
  }

  static async findById(id: string): Promise<RepairRequest | null> {
    const result = await dbGet('SELECT * FROM repair_requests WHERE id = ?', [id]);
    return result as RepairRequest | null;
  }

  static async create(data: Omit<RepairRequest, 'id' | 'created_at' | 'updated_at'>): Promise<RepairRequest> {
    // Генерируем ID в формате 2024-XXX
    const uuidPart = randomUUID().replace(/-/g, '').substring(0, 6).toUpperCase();
    const id = `2024-${uuidPart}`;
    const now = new Date().toISOString();

    await dbRun(
      `INSERT INTO repair_requests 
       (id, client_id, client_name, client_phone, client_email, device_type, device_model, 
        serial_number, problem, status, priority, assigned_to, estimated_cost, notes, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id,
        data.client_id || null,
        data.client_name,
        data.client_phone,
        data.client_email || null,
        data.device_type,
        data.device_model,
        data.serial_number || null,
        data.problem,
        data.status || 'new',
        data.priority || 'medium',
        data.assigned_to || null,
        data.estimated_cost || null,
        data.notes || null,
        now,
        now
      ]
    );

    return await this.findById(id) as RepairRequest;
  }

  static async update(id: string, data: Partial<RepairRequest>): Promise<RepairRequest | null> {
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
      `UPDATE repair_requests SET ${updates.join(', ')} WHERE id = ?`,
      params
    );

    return await this.findById(id);
  }

  static async delete(id: string): Promise<boolean> {
    const result = await dbRun('DELETE FROM repair_requests WHERE id = ?', [id]);
    return (result as any).changes > 0;
  }
}

