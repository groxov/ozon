# Ozon Backend API

Полнофункциональный бекенд для системы управления ремонтом техники.

## Технологии

- **Node.js** + **Express** - сервер
- **TypeScript** - типизация
- **SQLite** - база данных
- **JWT** - аутентификация
- **bcryptjs** - хеширование паролей

## Установка

1. Установите зависимости:
```bash
cd server
npm install
```

2. Создайте файл `.env` (можно скопировать из `.env.example`):
```bash
PORT=3001
NODE_ENV=development
JWT_SECRET=your-secret-key-change-in-production
DB_PATH=./database/ozon.db
```

3. Запустите миграцию базы данных:
```bash
npm run migrate
```

Или база данных будет автоматически создана при первом запуске сервера.

## Запуск

### Режим разработки:
```bash
npm run dev
```

### Продакшн:
```bash
npm run build
npm start
```

Сервер будет доступен на `http://localhost:3001`

## API Endpoints

### Аутентификация
- `POST /api/auth/login` - Вход в систему
- `POST /api/auth/register` - Регистрация

### Заявки (Requests)
- `GET /api/requests` - Получить все заявки
- `GET /api/requests/:id` - Получить заявку по ID
- `POST /api/requests` - Создать заявку
- `PUT /api/requests/:id` - Обновить заявку
- `DELETE /api/requests/:id` - Удалить заявку

### Клиенты (Clients)
- `GET /api/clients` - Получить всех клиентов
- `GET /api/clients/:id` - Получить клиента по ID
- `POST /api/clients` - Создать клиента
- `PUT /api/clients/:id` - Обновить клиента
- `DELETE /api/clients/:id` - Удалить клиента

### Сотрудники (Employees)
- `GET /api/employees` - Получить всех сотрудников
- `GET /api/employees/:id` - Получить сотрудника по ID
- `POST /api/employees` - Создать сотрудника
- `PUT /api/employees/:id` - Обновить сотрудника
- `DELETE /api/employees/:id` - Удалить сотрудника

### Финансы (Finance)
- `GET /api/finance/transactions` - Получить транзакции
- `GET /api/finance/stats` - Получить статистику
- `POST /api/finance/transactions` - Создать транзакцию
- `DELETE /api/finance/transactions/:id` - Удалить транзакцию

### Статистика (Stats)
- `GET /api/stats/dashboard` - Получить статистику для дашборда
- `GET /api/stats/requests` - Получить статистику по заявкам

## Тестовый аккаунт

После миграции создается тестовый администратор:
- **Логин:** `admin`
- **Пароль:** `admin123`

## Структура базы данных

- `users` - Пользователи системы
- `clients` - Клиенты
- `employees` - Сотрудники
- `repair_requests` - Заявки на ремонт
- `transactions` - Финансовые транзакции
- `inventory` - Инвентарь

## Особенности

- **Автоматическое создание транзакций**: При изменении статуса заявки на "completed" автоматически создается транзакция дохода
- **Валидация данных**: Все входящие данные валидируются перед обработкой
- **Поддержка форматов**: API поддерживает как camelCase, так и snake_case форматы данных
- **Обработка ошибок**: Глобальная обработка ошибок с понятными сообщениями

## Подключение фронтенда

В файле `.env` фронтенда добавьте:
```
VITE_API_URL=http://localhost:3001/api
```

Или используйте переменную окружения для указания URL бекенда.

