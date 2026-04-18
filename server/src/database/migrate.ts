import fs from 'fs';
import path from 'path';
import db from './db';
import { promisify } from 'util';

const dbRun = promisify(db.run.bind(db));

async function migrate() {
  try {
    const schemaPath = path.join(__dirname, 'schema.sql');
    const schema = fs.readFileSync(schemaPath, 'utf-8');
    
    // Выполняем SQL схему
    await dbRun(schema);
    
    console.log('Миграция базы данных выполнена успешно');
    
    // Создаем тестового админа, если его нет
    const bcrypt = require('bcryptjs');
    const adminPassword = await bcrypt.hash('admin123', 10);
    const adminId = 'admin-001';
    
    try {
      await dbRun(
        `INSERT INTO users (id, username, email, password_hash, user_type, name) 
         VALUES (?, ?, ?, ?, ?, ?)`,
        [adminId, 'admin', 'admin@ozon.ru', adminPassword, 'admin', 'Администратор']
      );
      console.log('Тестовый администратор создан (логин: admin, пароль: admin123)');
    } catch (err: any) {
      if (err.message.includes('UNIQUE constraint')) {
        console.log('Администратор уже существует');
      } else {
        throw err;
      }
    }
    
    process.exit(0);
  } catch (error) {
    console.error('Ошибка миграции:', error);
    process.exit(1);
  }
}

migrate();

