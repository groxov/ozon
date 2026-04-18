import { Request, Response } from 'express';
import { dbGet, dbRun } from '../database/db';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { randomUUID } from 'crypto';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

export const login = async (req: Request, res: Response) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ success: false, error: 'Логин и пароль обязательны' });
    }

    const user = await dbGet('SELECT * FROM users WHERE username = ? OR email = ?', [username, username]) as any;

    if (!user) {
      return res.status(401).json({ success: false, error: 'Неверный логин или пароль' });
    }

    const isValidPassword = await bcrypt.compare(password, user.password_hash);

    if (!isValidPassword) {
      return res.status(401).json({ success: false, error: 'Неверный логин или пароль' });
    }

    const token = jwt.sign(
      { id: user.id, username: user.username, user_type: user.user_type },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      success: true,
      data: {
        token,
        user: {
          id: user.id,
          username: user.username,
          email: user.email,
          user_type: user.user_type,
          name: user.name
        }
      }
    });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const register = async (req: Request, res: Response) => {
  try {
    const { username, email, password, name, user_type } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({ success: false, error: 'Все поля обязательны' });
    }

    // Проверяем, существует ли пользователь
    const existingUser = await dbGet('SELECT * FROM users WHERE username = ? OR email = ?', [username, email]) as any;

    if (existingUser) {
      return res.status(400).json({ success: false, error: 'Пользователь с таким логином или email уже существует' });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const id = randomUUID();
    const now = new Date().toISOString();

    await dbRun(
      `INSERT INTO users (id, username, email, password_hash, user_type, name, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [id, username, email, passwordHash, user_type || 'user', name || null, now, now]
    );

    const token = jwt.sign(
      { id, username, user_type: user_type || 'user' },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(201).json({
      success: true,
      data: {
        token,
        user: {
          id,
          username,
          email,
          user_type: user_type || 'user',
          name
        }
      }
    });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

