import { Request, Response } from 'express';
import { EmployeeModel } from '../models/Employee';

export const getEmployees = async (req: Request, res: Response) => {
  try {
    const employees = await EmployeeModel.findAll();
    res.json({ success: true, data: employees || [] });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const getEmployeeById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const employee = await EmployeeModel.findById(id);
    if (!employee) {
      return res.status(404).json({ success: false, error: 'Сотрудник не найден' });
    }
    res.json({ success: true, data: employee });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const createEmployee = async (req: Request, res: Response) => {
  try {
    const { name, position, specialization, phone, email, status } = req.body;
    const employee = await EmployeeModel.create({ name, position, specialization, phone, email, status });
    res.status(201).json({ success: true, data: employee });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const updateEmployee = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const employee = await EmployeeModel.update(id, req.body);
    if (!employee) {
      return res.status(404).json({ success: false, error: 'Сотрудник не найден' });
    }
    res.json({ success: true, data: employee });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const deleteEmployee = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const deleted = await EmployeeModel.delete(id);
    if (!deleted) {
      return res.status(404).json({ success: false, error: 'Сотрудник не найден' });
    }
    res.json({ success: true, message: 'Сотрудник удален' });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

