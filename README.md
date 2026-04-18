# Ozon - Система управления ремонтом техники

Полнофункциональное веб-приложение для управления сервисным центром по ремонту техники.

## Технологии

### Frontend
- React + TypeScript
- Vite
- Tailwind CSS
- Radix UI

### Backend
- Node.js + Express + TypeScript
- SQLite
- JWT аутентификация

## Быстрый старт

### 1. Установка зависимостей

**Frontend:**
```bash
npm install
```

**Backend:**
```bash
cd server
npm install
```

### 2. Настройка бекенда

1. Перейдите в папку `server`
2. Создайте файл `.env` (или используйте существующий):
```env
PORT=3001
NODE_ENV=development
JWT_SECRET=ozon-secret-key-2024-change-in-production
DB_PATH=./database/ozon.db
```

3. Запустите миграцию базы данных:
```bash
cd server
npm run migrate
```

Или база данных будет автоматически создана при первом запуске сервера.

### 3. Запуск проекта

**В двух терминалах:**

**Терминал 1 - Backend:**
```bash
cd server
npm run dev
```
Сервер будет доступен на `http://localhost:3001`

**Терминал 2 - Frontend:**
```bash
npm run dev
```
Приложение будет доступно на `http://localhost:3000` (или другом порту, который укажет Vite)

### 4. Настройка переменных окружения фронтенда (опционально)

Создайте файл `.env` в корне проекта:
```env
VITE_API_URL=http://localhost:3001/api
```

Если не указать, будет использоваться `http://localhost:3001/api` по умолчанию.

## Тестовый аккаунт

После запуска бекенда создается тестовый администратор:
- **Логин:** `admin`
- **Пароль:** `admin123`

## API Endpoints

### Аутентификация
- `POST /api/auth/login` - Вход
- `POST /api/auth/register` - Регистрация

### Заявки
- `GET /api/requests` - Список заявок
- `GET /api/requests/:id` - Заявка по ID
- `POST /api/requests` - Создать заявку
- `PUT /api/requests/:id` - Обновить заявку
- `DELETE /api/requests/:id` - Удалить заявку

### Клиенты
- `GET /api/clients` - Список клиентов
- `GET /api/clients/:id` - Клиент по ID
- `POST /api/clients` - Создать клиента
- `PUT /api/clients/:id` - Обновить клиента
- `DELETE /api/clients/:id` - Удалить клиента

### Сотрудники
- `GET /api/employees` - Список сотрудников
- `GET /api/employees/:id` - Сотрудник по ID
- `POST /api/employees` - Создать сотрудника
- `PUT /api/employees/:id` - Обновить сотрудника
- `DELETE /api/employees/:id` - Удалить сотрудника

### Финансы
- `GET /api/finance/transactions` - Транзакции
- `GET /api/finance/stats` - Статистика
- `POST /api/finance/transactions` - Создать транзакцию
- `DELETE /api/finance/transactions/:id` - Удалить транзакцию

Подробнее см. `server/README.md`

## Структура проекта

```
ozon/
├── src/                    # Frontend код
│   ├── components/         # React компоненты
│   ├── utils/             # Утилиты (включая API)
│   ├── types/             # TypeScript типы
│   └── ...
├── server/                 # Backend код
│   ├── src/
│   │   ├── controllers/   # Контроллеры API
│   │   ├── models/        # Модели данных
│   │   ├── routes/        # Маршруты
│   │   ├── database/      # База данных
│   │   └── index.ts       # Точка входа
│   └── ...
└── ...
```

## Разработка

### Frontend
```bash
npm run dev      # Запуск dev сервера
npm run build    # Сборка для продакшна
```

### Backend
```bash
cd server
npm run dev      # Запуск dev сервера с hot reload
npm run build    # Компиляция TypeScript
npm start        # Запуск скомпилированного кода
npm run migrate  # Запуск миграций БД
```

## База данных

Используется SQLite. Файл базы данных создается автоматически в `server/database/ozon.db`.

Таблицы:
- `users` - Пользователи
- `clients` - Клиенты
- `employees` - Сотрудники
- `repair_requests` - Заявки на ремонт
- `transactions` - Финансовые транзакции
- `inventory` - Инвентарь

## Лицензия

MIT

