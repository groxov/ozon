import { Request, Response } from 'express';
import { ClientModel } from '../models/Client';

export const getClients = async (req: Request, res: Response) => {
  try {
    const clients = await ClientModel.findAll();
    res.json({ success: true, data: clients || [] });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const getClientById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const client = await ClientModel.findById(id);
    if (!client) {
      return res.status(404).json({ success: false, error: 'Клиент не найден' });
    }
    res.json({ success: true, data: client });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const createClient = async (req: Request, res: Response) => {
  try {
    const { name, phone, email, address, notes } = req.body;
    const client = await ClientModel.create({ name, phone, email, address, notes });
    res.status(201).json({ success: true, data: client });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const updateClient = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const client = await ClientModel.update(id, req.body);
    if (!client) {
      return res.status(404).json({ success: false, error: 'Клиент не найден' });
    }
    res.json({ success: true, data: client });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const deleteClient = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const deleted = await ClientModel.delete(id);
    if (!deleted) {
      return res.status(404).json({ success: false, error: 'Клиент не найден' });
    }
    res.json({ success: true, message: 'Клиент удален' });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

