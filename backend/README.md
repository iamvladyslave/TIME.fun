# TIME Token Backend

Backend API для платформы показа крипто-токенов TIME.FUN

## 🚀 Возможности

- **Управление токенами**: Добавление, редактирование, удаление токенов
- **Система отзывов**: Пользователи могут оставлять отзывы и оценки
- **Валидация данных**: Проверка корректности входящих данных
- **Модерация**: Система одобрения токенов и отзывов
- **Поиск и фильтрация**: Поиск по названию, символу, сети
- **Статистика**: Аналитика по токенам и отзывам

## 🛠 Технологии

- **Node.js** + **Express.js** - веб-сервер
- **MongoDB** + **Mongoose** - база данных
- **JWT** - аутентификация
- **Express Validator** - валидация данных
- **Helmet** - безопасность
- **Rate Limiting** - защита от DDoS

## 📁 Структура проекта

```
backend/
├── models/          # Mongoose модели
│   ├── Token.js     # Модель токена
│   └── Review.js    # Модель отзыва
├── routes/          # Express роуты
│   ├── tokens.js    # API для токенов
│   └── reviews.js   # API для отзывов
├── middleware/      # Middleware функции
│   └── validation.js # Валидация данных
├── index.js         # Основной файл сервера
├── package.json     # Зависимости
└── README.md        # Документация
```

## 🚀 Установка и запуск

### 1. Установка зависимостей
```bash
cd backend
npm install
```

### 2. Настройка переменных окружения
Создайте файл `.env` на основе `.env.example`:
```bash
cp .env.example .env
```

Настройте переменные:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/time-tokens
FRONTEND_URL=http://localhost:3000
JWT_SECRET=your-secret-key
```

### 3. Запуск MongoDB
```bash
# Локально
mongod

# Или используйте MongoDB Atlas (облачная база)
```

### 4. Запуск сервера
```bash
# Режим разработки
npm run dev

# Продакшн
npm start
```

## 📚 API Endpoints

### Токены

#### `GET /api/tokens`
Получить все активные токены
```bash
curl "http://localhost:5000/api/tokens?page=1&limit=10&network=Solana"
```

#### `POST /api/tokens`
Добавить новый токен
```bash
curl -X POST "http://localhost:5000/api/tokens" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "My Token",
    "symbol": "MTK",
    "description": "Amazing token description",
    "contractAddress": "7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU",
    "network": "Solana",
    "submittedBy": "John Doe"
  }'
```

#### `GET /api/tokens/:id`
Получить конкретный токен
```bash
curl "http://localhost:5000/api/tokens/64f1a2b3c4d5e6f7a8b9c0d1"
```

#### `PUT /api/tokens/:id`
Обновить токен
```bash
curl -X PUT "http://localhost:5000/api/tokens/64f1a2b3c4d5e6f7a8b9c0d1" \
  -H "Content-Type: application/json" \
  -d '{"description": "Updated description"}'
```

#### `DELETE /api/tokens/:id`
Удалить токен (soft delete)
```bash
curl -X DELETE "http://localhost:5000/api/tokens/64f1a2b3c4d5e6f7a8b9c0d1"
```

### Отзывы

#### `GET /api/reviews/token/:tokenId`
Получить отзывы для токена
```bash
curl "http://localhost:5000/api/reviews/token/64f1a2b3c4d5e6f7a8b9c0d1?page=1&limit=10&sort=newest"
```

#### `POST /api/reviews`
Добавить отзыв
```bash
curl -X POST "http://localhost:5000/api/reviews" \
  -H "Content-Type: application/json" \
  -d '{
    "tokenId": "64f1a2b3c4d5e6f7a8b9c0d1",
    "reviewerName": "Alice",
    "rating": 5,
    "content": "Great token! Highly recommended."
  }'
```

#### `PUT /api/reviews/:id/helpful`
Отметить отзыв как полезный
```bash
curl -X PUT "http://localhost:5000/api/reviews/64f1a2b3c4d5e6f7a8b9c0d1/helpful"
```

## 🔒 Безопасность

- **Rate Limiting**: Ограничение количества запросов
- **Input Validation**: Валидация всех входящих данных
- **CORS**: Настройка Cross-Origin Resource Sharing
- **Helmet**: Заголовки безопасности
- **MongoDB Injection Protection**: Mongoose защищает от SQL инъекций

## 📊 Модели данных

### Token Schema
```javascript
{
  name: String,           // Название токена
  symbol: String,         // Символ токена
  description: String,    // Описание
  contractAddress: String, // Адрес контракта
  network: String,        // Сеть (Solana, Ethereum, etc.)
  logoUrl: String,        // URL логотипа
  website: String,        // Веб-сайт
  twitter: String,        // Twitter
  telegram: String,       // Telegram
  instagram: String,      // Instagram
  chartLink: String,      // Ссылка на график
  rating: Number,         // Средний рейтинг
  reviewCount: Number,    // Количество отзывов
  status: String,         // Статус (pending/active/rejected)
  submittedBy: String,    // Кто добавил
  submittedAt: Date,      // Дата добавления
  tags: [String]          // Теги
}
```

### Review Schema
```javascript
{
  tokenId: ObjectId,      // ID токена
  reviewerName: String,   // Имя рецензента
  reviewerEmail: String,  // Email (опционально)
  rating: Number,         // Оценка (1-5)
  title: String,          // Заголовок отзыва
  content: String,        // Содержание отзыва
  status: String,         // Статус (pending/approved/rejected)
  helpfulCount: Number,   // Количество "полезно"
  reportedCount: Number,  // Количество жалоб
  isVerified: Boolean     // Верифицированный пользователь
}
```

## 🚀 Деплой

### Vercel Functions
```bash
# Установите Vercel CLI
npm i -g vercel

# Деплой
vercel --prod
```

### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 5000
CMD ["npm", "start"]
```

## 🤝 Разработка

### Добавление новых полей
1. Обновите схему в `models/`
2. Добавьте валидацию в `middleware/validation.js`
3. Обновите API endpoints
4. Добавьте тесты

### Логирование
```javascript
console.log('Info:', message);
console.error('Error:', error);
console.warn('Warning:', warning);
```

## 📝 Лицензия

MIT License - см. файл LICENSE

## 🆘 Поддержка

При возникновении проблем:
1. Проверьте логи сервера
2. Убедитесь, что MongoDB запущена
3. Проверьте переменные окружения
4. Создайте issue в репозитории
