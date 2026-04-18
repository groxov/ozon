import { Response } from 'express';

export const sendSuccess = (res: Response, data: any, statusCode: number = 200) => {
  res.status(statusCode).json({
    success: true,
    data
  });
};

export const sendError = (res: Response, error: string, statusCode: number = 500) => {
  res.status(statusCode).json({
    success: false,
    error
  });
};

export const sendNotFound = (res: Response, message: string = 'Ресурс не найден') => {
  res.status(404).json({
    success: false,
    error: message
  });
};

export const sendBadRequest = (res: Response, message: string) => {
  res.status(400).json({
    success: false,
    error: message
  });
};

