import { Request, Response } from 'express';
import { RepairRequestModel } from '../models/RepairRequest';
import { ClientModel } from '../models/Client';
import { TransactionModel } from '../models/Transaction';

export const getRequests = async (req: Request, res: Response) => {
  try {
    const { status, assigned_to, assignedTo } = req.query;
    const requests = await RepairRequestModel.findAll({
      status: status as string,
      assigned_to: (assigned_to || assignedTo) as string
    });
    
    // Возвращаем пустой массив, если нет данных (не null)
    res.json({ success: true, data: requests || [] });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const getRequestById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const request = await RepairRequestModel.findById(id);
    if (!request) {
      return res.status(404).json({ success: false, error: 'Заявка не найдена' });
    }
    res.json({ success: true, data: request });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const createRequest = async (req: Request, res: Response) => {
  try {
    // Поддерживаем оба формата: camelCase (от фронтенда) и snake_case
    const clientName = req.body.clientName || req.body.client_name;
    const clientPhone = req.body.clientPhone || req.body.client_phone;
    const clientEmail = req.body.clientEmail || req.body.client_email;
    const deviceType = req.body.deviceType || req.body.device_type;
    const deviceModel = req.body.deviceModel || req.body.device_model;
    const serialNumber = req.body.serialNumber || req.body.serial_number;
    const problem = req.body.problem || req.body.description; // description используется в ApiRequestItem
    const priority = req.body.priority || 'medium';
    const estimatedCost = req.body.estimatedCost || req.body.estimated_cost;
    const notes = req.body.notes;

    if (!clientName || !clientPhone || !deviceType || !deviceModel || !problem) {
      return res.status(400).json({ success: false, error: 'Не все обязательные поля заполнены' });
    }

    // Проверяем или создаем клиента
    let client = await ClientModel.findByPhone(clientPhone);
    if (!client) {
      client = await ClientModel.create({
        name: clientName,
        phone: clientPhone,
        email: clientEmail
      });
    }

    const request = await RepairRequestModel.create({
      client_id: client.id,
      client_name: clientName,
      client_phone: clientPhone,
      client_email: clientEmail,
      device_type: deviceType,
      device_model: deviceModel,
      serial_number: serialNumber,
      problem: problem,
      status: 'new',
      priority: priority || 'medium',
      estimated_cost: estimatedCost,
      notes: notes
    });

    res.status(201).json({ success: true, data: request });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const updateRequest = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    let updateData = req.body;

    // Преобразуем camelCase в snake_case для обновления
    const transformedData: any = {};
    if (updateData.clientName !== undefined) transformedData.client_name = updateData.clientName;
    if (updateData.clientPhone !== undefined) transformedData.client_phone = updateData.clientPhone;
    if (updateData.clientEmail !== undefined) transformedData.client_email = updateData.clientEmail;
    if (updateData.deviceType !== undefined) transformedData.device_type = updateData.deviceType;
    if (updateData.deviceModel !== undefined) transformedData.device_model = updateData.deviceModel;
    if (updateData.serialNumber !== undefined) transformedData.serial_number = updateData.serialNumber;
    if (updateData.problem !== undefined) transformedData.problem = updateData.problem;
    if (updateData.description !== undefined) transformedData.problem = updateData.description;
    if (updateData.status !== undefined) transformedData.status = updateData.status;
    if (updateData.priority !== undefined) transformedData.priority = updateData.priority;
    if (updateData.assignedTo !== undefined) transformedData.assigned_to = updateData.assignedTo;
    if (updateData.estimatedCost !== undefined) transformedData.estimated_cost = updateData.estimatedCost;
    if (updateData.notes !== undefined) transformedData.notes = updateData.notes;

    // Получаем текущую заявку для проверки статуса
    const currentRequest = await RepairRequestModel.findById(id);
    if (!currentRequest) {
      return res.status(404).json({ success: false, error: 'Заявка не найдена' });
    }

    // Если статус меняется на completed, устанавливаем completed_at и создаем транзакцию
    if (transformedData.status === 'completed' && currentRequest.status !== 'completed') {
      transformedData.completed_at = new Date().toISOString();
      
      // Создаем транзакцию дохода, если есть стоимость
      const cost = transformedData.actual_cost || currentRequest.actual_cost || currentRequest.estimated_cost;
      if (cost && cost > 0) {
        try {
          await TransactionModel.create({
            request_id: id,
            type: 'income',
            description: `Ремонт ${currentRequest.device_type} ${currentRequest.device_model}`,
            amount: cost,
            date: new Date().toISOString()
          });
        } catch (err) {
          console.warn('Не удалось создать транзакцию:', err);
        }
      }
    }

    // Если данных для обновления нет, используем оригинальные данные
    const finalUpdateData = Object.keys(transformedData).length > 0 ? transformedData : updateData;

    const request = await RepairRequestModel.update(id, finalUpdateData);
    if (!request) {
      return res.status(404).json({ success: false, error: 'Заявка не найдена' });
    }
    res.json({ success: true, data: request });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const deleteRequest = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const deleted = await RepairRequestModel.delete(id);
    if (!deleted) {
      return res.status(404).json({ success: false, error: 'Заявка не найдена' });
    }
    res.json({ success: true, message: 'Заявка удалена' });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

