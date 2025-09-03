# TIME Token Showcase Platform

Современная платформа для показа и продвижения крипто-токенов на блокчейне Solana.

## 🌟 Возможности

### Frontend
- **Hero Section** с анимированными розовыми часами в стиле "парящие между облаков"
- **Показ токенов** в вертикальном формате с красивыми карточками
- **Система отзывов** с 5-звездочным рейтингом
- **Форма добавления токенов** для пользователей
- **Адаптивный дизайн** для всех устройств
- **Темная тема** с розовыми и бирюзовыми акцентами

### Backend API
- **RESTful API** для управления токенами и отзывами
- **MongoDB база данных** с Mongoose ODM
- **Валидация данных** на всех уровнях
- **Система модерации** токенов и отзывов
- **Поиск и фильтрация** по различным параметрам
- **Статистика и аналитика** платформы

## 🏗️ Архитектура

```
Проект/
├── frontend/           # React/HTML фронтенд
│   ├── index.html     # Главная страница
│   ├── styles.css     # Стили
│   └── script.js      # JavaScript логика
├── backend/           # Node.js бекенд
│   ├── models/        # Mongoose модели
│   ├── routes/        # API роуты
│   ├── middleware/    # Middleware функции
│   └── scripts/       # Скрипты инициализации
└── README.md          # Документация
```

## 🚀 Быстрый старт

### 1. Frontend (уже готов)
```bash
# Фронтенд уже развернут на Vercel
# URL: https://timefun-sappy-gver7yi7b-vlads-projects-ce565d02.vercel.app
```

### 2. Backend
```bash
cd backend

# Установка зависимостей
npm install

# Создание .env файла
cp .env.example .env
# Настройте переменные окружения

# Запуск MongoDB (локально или Atlas)
mongod

# Инициализация базы данных
node scripts/init-db.js

# Запуск сервера
npm run dev
```

### 3. Переменные окружения
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/time-tokens
FRONTEND_URL=http://localhost:3000
JWT_SECRET=your-secret-key
```

## 📱 Демо

**Frontend**: https://timefun-sappy-gver7yi7b-vlads-projects-ce565d02.vercel.app

**Backend API**: http://localhost:5000 (после запуска)

## 🔧 API Endpoints

### Токены
- `GET /api/tokens` - Получить все токены
- `POST /api/tokens` - Добавить новый токен
- `GET /api/tokens/:id` - Получить конкретный токен
- `PUT /api/tokens/:id` - Обновить токен
- `DELETE /api/tokens/:id` - Удалить токен

### Отзывы
- `GET /api/reviews/token/:tokenId` - Получить отзывы токена
- `POST /api/reviews` - Добавить отзыв
- `PUT /api/reviews/:id/helpful` - Отметить как полезный

### Статистика
- `GET /api/tokens/stats/overview` - Общая статистика платформы
- `GET /api/reviews/stats/token/:tokenId` - Статистика отзывов токена

## 💾 Модели данных

### Token
```javascript
{
  name: "TIME Token",
  symbol: "TIME",
  description: "Описание токена...",
  contractAddress: "7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU",
  network: "Solana",
  rating: 5.0,
  reviewCount: 127,
  status: "active"
}
```

### Review
```javascript
{
  tokenId: "token_id",
  reviewerName: "John Doe",
  rating: 5,
  content: "Отличный токен!",
  status: "approved"
}
```

## 🔒 Безопасность

- **Rate Limiting** - защита от DDoS атак
- **Input Validation** - валидация всех входящих данных
- **CORS** - настройка Cross-Origin Resource Sharing
- **Helmet** - заголовки безопасности
- **MongoDB Injection Protection** - защита от инъекций

## 🎨 Дизайн

- **Темная тема** с современным минималистичным дизайном
- **Розовые и бирюзовые акценты** для выделения важных элементов
- **Анимации** при наведении и загрузке
- **Адаптивная верстка** для всех устройств
- **Красивые градиенты** и тени

## 🚀 Деплой

### Frontend (Vercel)
```bash
vercel --prod
```

### Backend
- **Vercel Functions** - для простого деплоя
- **Railway** - для полноценного Node.js приложения
- **Heroku** - классический выбор
- **DigitalOcean** - для полного контроля

## 🤝 Разработка

### Добавление новых функций
1. Обновите модели в `backend/models/`
2. Добавьте валидацию в `backend/middleware/validation.js`
3. Создайте API endpoints в `backend/routes/`
4. Обновите фронтенд для работы с новым API
5. Добавьте тесты

### Структура коммитов
```
feat: add new token submission form
fix: resolve CORS issue with frontend
docs: update API documentation
style: improve button hover effects
refactor: optimize database queries
```

## 📊 Мониторинг

- **Health Check**: `/health` endpoint для проверки состояния
- **Логирование**: детальные логи всех операций
- **Обработка ошибок**: централизованная обработка ошибок
- **Валидация**: проверка всех входящих данных

## 🆘 Поддержка

При возникновении проблем:

1. **Проверьте логи** сервера
2. **Убедитесь**, что MongoDB запущена
3. **Проверьте** переменные окружения
4. **Создайте issue** в репозитории

## 📝 Лицензия

MIT License - свободное использование и модификация

## 🌟 Будущие улучшения

- [ ] **Аутентификация пользователей** с JWT
- [ ] **Админ панель** для модерации
- [ ] **Уведомления** о новых токенах
- [ ] **Интеграция с блокчейном** для верификации
- [ ] **Мобильное приложение** React Native
- [ ] **WebSocket** для real-time обновлений
- [ ] **Кэширование** Redis для производительности
- [ ] **Аналитика** Google Analytics
- [ ] **SEO оптимизация** для лучшего ранжирования

---

**Создано с ❤️ для крипто-сообщества**
