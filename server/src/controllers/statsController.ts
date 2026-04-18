import { Request, Response } from 'express';
import { dbAll, dbGet } from '../database/db';

export const getDashboardStats = async (req: Request, res: Response) => {
  try {
    // Получаем статистику по заявкам
    const requestsStats = await dbGet(`
      SELECT 
        COUNT(*) as total,
        SUM(CASE WHEN status = 'new' THEN 1 ELSE 0 END) as new_count,
        SUM(CASE WHEN status = 'in_progress' THEN 1 ELSE 0 END) as in_progress_count,
        SUM(CASE WHEN status = 'completed' THEN 1 ELSE 0 END) as completed_count,
        SUM(CASE WHEN status = 'waiting_parts' THEN 1 ELSE 0 END) as waiting_count,
        SUM(CASE WHEN status = 'cancelled' THEN 1 ELSE 0 END) as cancelled_count
      FROM repair_requests
    `) as any;

    // Статистика по типам устройств
    const deviceStats = await dbAll(`
      SELECT 
        device_type,
        COUNT(*) as count
      FROM repair_requests
      GROUP BY device_type
      ORDER BY count DESC
    `) as any[];

    // Статистика по сотрудникам
    const employeeStats = await dbAll(`
      SELECT 
        e.id,
        e.name,
        COUNT(r.id) as assigned_count
      FROM employees e
      LEFT JOIN repair_requests r ON r.assigned_to = e.id AND r.status != 'completed'
      WHERE e.status = 'active'
      GROUP BY e.id, e.name
      ORDER BY assigned_count DESC
    `) as any[];

    res.json({
      success: true,
      data: {
        requests: requestsStats || {
          total: 0,
          new_count: 0,
          in_progress_count: 0,
          completed_count: 0,
          waiting_count: 0,
          cancelled_count: 0
        },
        devices: deviceStats || [],
        employees: employeeStats || []
      }
    });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const getRequestStats = async (req: Request, res: Response) => {
  try {
    const { startDate, endDate } = req.query;
    
    let query = `
      SELECT 
        DATE(created_at) as date,
        COUNT(*) as count,
        status
      FROM repair_requests
      WHERE 1=1
    `;
    const params: any[] = [];

    if (startDate) {
      query += ' AND created_at >= ?';
      params.push(startDate);
    }

    if (endDate) {
      query += ' AND created_at <= ?';
      params.push(endDate);
    }

    query += ' GROUP BY DATE(created_at), status ORDER BY date DESC';

    const stats = await dbAll(query, params) as any[];

    res.json({ success: true, data: stats });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

