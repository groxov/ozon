import { Request, Response, NextFunction } from 'express';

export const validateRequest = (req: Request, res: Response, next: NextFunction) => {
  const { clientName, clientPhone, deviceType, deviceModel, problem } = req.body;
  
  if (!clientName || !clientPhone || !deviceType || !deviceModel || !problem) {
    return res.status(400).json({
      success: false,
      error: 'Не все обязательные поля заполнены'
    });
  }
  
  // Валидация телефона
  const phoneRegex = /^\+?[1-9]\d{1,14}$/;
  if (!phoneRegex.test(clientPhone.replace(/\s|\(|\)|-/g, ''))) {
    return res.status(400).json({
      success: false,
      error: 'Неверный формат телефона'
    });
  }
  
  next();
};

export const validateClient = (req: Request, res: Response, next: NextFunction) => {
  const { name, phone } = req.body;
  
  if (!name || !phone) {
    return res.status(400).json({
      success: false,
      error: 'Имя и телефон обязательны'
    });
  }
  
  next();
};

export const validateEmployee = (req: Request, res: Response, next: NextFunction) => {
  const { name, position, specialization, phone } = req.body;
  
  if (!name || !position || !specialization || !phone) {
    return res.status(400).json({
      success: false,
      error: 'Все обязательные поля должны быть заполнены'
    });
  }
  
  next();
};

