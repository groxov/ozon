# База данных АИС «Озон Калининград»

## Технологии
- **Backend**: Supabase Edge Functions (Hono framework)
- **БД**: Supabase KV Store (key-value хранилище на базе PostgreSQL)
- **API**: REST API

## Структура данных

### Заявки (Requests)
Ключ: `request:{requestId}`

```json
{
  "id": "REQ-1234567890",
  "clientName": "Иванов Иван",
  "clientPhone": "+7 (999) 123-45-67",
  "clientEmail": "ivan@example.com",
  "deviceType": "Ноутбук",
  "deviceModel": "MacBook Pro 14",
  "serialNumber": "ABC123456",
  "description": "Не включается",
  "status": "new",
  "priority": "medium",
  "assignedTo": "",
  "estimatedCost": 0,
  "notes": "",
  "createdAt": "2025-12-01T10:00:00.000Z",
  "updatedAt": "2025-12-01T10:00:00.000Z"
}
```

### Клиенты (Clients)
Ключ: `client:{clientId}`

```json
{
  "id": "CLIENT-1234567890",
  "name": "Иванов Иван",
  "phone": "+7 (999) 123-45-67",
  "email": "ivan@example.com",
  "address": "г. Калининград, ул. Ленина, 1",
  "notes": "",
  "createdAt": "2025-12-01T10:00:00.000Z",
  "updatedAt": "2025-12-01T10:00:00.000Z"
}
```

### Сотрудники (Employees)
Ключ: `employee:{employeeId}`

```json
{
  "id": "EMP-1234567890",
  "name": "Петров Петр",
  "position": "Мастер по ремонту",
  "phone": "+7 (999) 987-65-43",
  "email": "petrov@ozon.ru",
  "specialization": "Ремонт ноутбуков",
  "status": "active",
  "completedRepairs": 150,
  "createdAt": "2025-12-01T10:00:00.000Z",
  "updatedAt": "2025-12-01T10:00:00.000Z"
}
```

## API Endpoints

### Health Check
```
GET /make-server-0c976705/health
```

### Заявки
```
GET    /make-server-0c976705/requests          - Получить все заявки
POST   /make-server-0c976705/requests          - Создать заявку
GET    /make-server-0c976705/requests/:id      - Получить заявку по ID
PUT    /make-server-0c976705/requests/:id      - Обновить заявку
DELETE /make-server-0c976705/requests/:id      - Удалить заявку
```

### Клиенты
```
GET    /make-server-0c976705/clients           - Получить всех клиентов
POST   /make-server-0c976705/clients           - Создать клиента
PUT    /make-server-0c976705/clients/:id       - Обновить клиента
DELETE /make-server-0c976705/clients/:id       - Удалить клиента
```

### Сотрудники
```
GET    /make-server-0c976705/employees         - Получить всех сотрудников
POST   /make-server-0c976705/employees         - Создать сотрудника
PUT    /make-server-0c976705/employees/:id     - Обновить сотрудника
DELETE /make-server-0c976705/employees/:id     - Удалить сотрудника
```

## Как работает

1. **Frontend** отправляет запросы через `/utils/api.ts`
2. **Server** обрабатывает запросы в `/supabase/functions/server/index.tsx`
3. **KV Store** сохраняет данные в таблицу `kv_store_0c976705`

## Примеры использования

### Создание заявки
```typescript
import { requestsApi } from './utils/api';

const response = await requestsApi.create({
  clientName: 'Иванов Иван',
  clientPhone: '+7 (999) 123-45-67',
  clientEmail: 'ivan@example.com',
  deviceType: 'Ноутбук',
  deviceModel: 'MacBook Pro 14',
  serialNumber: 'ABC123',
  description: 'Не включается',
  priority: 'high',
});
```

### Получение всех заявок
```typescript
const response = await requestsApi.getAll();
const requests = response.data;
```

### Обновление заявки
```typescript
await requestsApi.update('REQ-1234567890', {
  status: 'in_progress',
  assignedTo: 'Петров П.П.',
});
```

## Особенности

- Все данные хранятся локально в Supabase KV Store
- Автоматическая генерация ID для новых записей
- Timestamps (`createdAt`, `updatedAt`) обновляются автоматически
- CORS настроен для работы со всех источников
- Подробное логирование всех операций

## Статусы заявок
- `new` - Новая
- `in_progress` - В работе  
- `waiting_parts` - Ожидание запчастей
- `completed` - Выполнено
- `cancelled` - Отменено

## Приоритеты
- `low` - Низкий (3-5 дней)
- `medium` - Средний (1-2 дня)
- `high` - Высокий (24 часа)
