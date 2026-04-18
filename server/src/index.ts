import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import routes from './routes';
import db from './database/db';
import fs from 'fs';
import path from 'path';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check (до маршрутов)
app.get('/health', (req, res) => {
  res.json({ success: true, message: 'Server is running' });
});

// Root endpoint (до маршрутов)
app.get('/', (req, res) => {
  res.json({ 
    success: true, 
    message: 'Ozon Backend API',
    endpoints: {
      health: '/health',
      api: '/api',
      docs: 'See README.md for API documentation'
    }
  });
});

// Routes
app.use('/api', routes);

// 404 handler (после всех маршрутов)
app.use((req: express.Request, res: express.Response) => {
  res.status(404).json({
    success: false,
    error: 'Endpoint не найден'
  });
});

// Error handling middleware (должен быть последним)
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('Error:', err);
  res.status(err.status || 500).json({
    success: false,
    error: err.message || 'Внутренняя ошибка сервера'
  });
});

// Инициализация базы данных при запуске
async function initializeDatabase() {
  try {
    const schemaPath = path.join(__dirname, 'database', 'schema.sql');
    if (!fs.existsSync(schemaPath)) {
      console.error('Файл схемы не найден:', schemaPath);
      return;
    }
    const schema = fs.readFileSync(schemaPath, 'utf-8');
    
    // Выполняем SQL схему
    const { dbRun } = await import('./database/db');
    // SQLite не поддерживает выполнение нескольких команд сразу, разбиваем по ;
    // Улучшенный парсинг SQL - учитываем точки с запятой внутри строк и комментариев
    const statements: string[] = [];
    let currentStatement = '';
    let inString = false;
    let stringChar = '';
    
    for (let i = 0; i < schema.length; i++) {
      const char = schema[i];
      const nextChar = schema[i + 1];
      
      if (!inString && (char === '"' || char === "'")) {
        inString = true;
        stringChar = char;
        currentStatement += char;
      } else if (inString && char === stringChar && schema[i - 1] !== '\\') {
        inString = false;
        currentStatement += char;
      } else if (!inString && char === ';') {
        if (currentStatement.trim()) {
          statements.push(currentStatement.trim());
        }
        currentStatement = '';
      } else if (!inString && char === '-' && nextChar === '-') {
        // Пропускаем однострочные комментарии
        while (i < schema.length && schema[i] !== '\n') {
          i++;
        }
      } else if (!inString && char === '/' && nextChar === '*') {
        // Пропускаем многострочные комментарии
        i += 2;
        while (i < schema.length - 1) {
          if (schema[i] === '*' && schema[i + 1] === '/') {
            i += 2;
            break;
          }
          i++;
        }
      } else {
        currentStatement += char;
      }
    }
    
    if (currentStatement.trim()) {
      statements.push(currentStatement.trim());
    }
    
    for (const statement of statements) {
      if (statement.trim() && !statement.trim().startsWith('--')) {
        try {
          await dbRun(statement);
        } catch (err: any) {
          // Игнорируем ошибки "table already exists" и "index already exists"
          const errorMsg = err?.message || '';
          if (!errorMsg.includes('already exists') && !errorMsg.includes('duplicate')) {
            console.warn('Ошибка выполнения SQL:', errorMsg);
            console.warn('SQL:', statement.substring(0, 100));
          }
        }
      }
    }
    
    console.log('База данных инициализирована');
    
    // Создаем тестового админа, если его нет
    const bcrypt = await import('bcryptjs');
    const adminPassword = await bcrypt.default.hash('admin123', 10);
    const adminId = 'admin-001';
    
    try {
      await dbRun(
        `INSERT INTO users (id, username, email, password_hash, user_type, name) 
         VALUES (?, ?, ?, ?, ?, ?)`,
        [adminId, 'admin', 'admin@ozon.ru', adminPassword, 'admin', 'Администратор']
      );
      console.log('Тестовый администратор создан (логин: admin, пароль: admin123)');
    } catch (err: any) {
      if (err.message && err.message.includes('UNIQUE constraint')) {
        console.log('Администратор уже существует');
      } else {
        console.warn('Ошибка создания администратора:', err.message);
      }
    }
  } catch (error) {
    console.error('Ошибка инициализации базы данных:', error);
  }
}

// Запуск сервера
app.listen(PORT, async () => {
  console.log(`Сервер запущен на порту ${PORT}`);
  await initializeDatabase();
});

export default app;

