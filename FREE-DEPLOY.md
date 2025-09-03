# 🚀 БЕСПЛАТНЫЙ ДЕПЛОЙ TIME Token Backend

## 🎯 **Вариант 1: Vercel Functions (Самый простой)**

### **Шаг 1: Создаем бесплатную MongoDB базу**
1. Зайдите на [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Создайте бесплатный аккаунт
3. Создайте новый кластер (бесплатный tier)
4. Создайте базу данных `time-tokens`
5. Скопируйте connection string

### **Шаг 2: Деплоим на Vercel**
```bash
# Установите Vercel CLI
npm i -g vercel

# Войдите в аккаунт
vercel login

# Деплой
vercel --prod
```

### **Шаг 3: Настройка переменных**
В Vercel Dashboard добавьте:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/time-tokens
```

---

## 🎯 **Вариант 2: Railway (Более функциональный)**

### **Шаг 1: Создаем MongoDB**
1. Зайдите на [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Создайте бесплатный кластер
3. Скопируйте connection string

### **Шаг 2: Деплой на Railway**
```bash
# Установите Railway CLI
npm i -g @railway/cli

# Авторизация
railway login

# Создайте проект
railway init

# Добавьте MongoDB
railway add

# Деплой
railway up
```

---

## 🎯 **Вариант 3: Render (Альтернатива)**

### **Шаг 1: MongoDB Atlas**
1. Создайте бесплатный кластер
2. Скопируйте connection string

### **Шаг 2: Деплой на Render**
1. Зайдите на [Render](https://render.com)
2. Создайте Web Service
3. Подключите GitHub репозиторий
4. Настройте переменные окружения

---

## 🔧 **Быстрый старт (рекомендуется)**

### **1. MongoDB Atlas (5 минут)**
```bash
# 1. Зайдите на mongodb.com/atlas
# 2. Создайте бесплатный аккаунт
# 3. Создайте кластер (бесплатный)
# 4. Создайте базу данных
# 5. Скопируйте connection string
```

### **2. Vercel деплой (3 минуты)**
```bash
# В корне проекта
vercel --prod

# Добавьте переменную MONGODB_URI в Vercel Dashboard
```

### **3. Тестирование (2 минуты)**
```bash
# Проверьте API
curl https://your-project.vercel.app/api/tokens

# Добавьте тестовый токен
curl -X POST https://your-project.vercel.app/api/tokens \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","symbol":"TEST","contractAddress":"test123","submittedBy":"User"}'
```

---

## 💰 **Стоимость: 0 рублей!**

- **MongoDB Atlas**: 512MB бесплатно
- **Vercel**: 100GB bandwidth бесплатно
- **Railway**: $5 кредитов ежемесячно (достаточно для начала)
- **Render**: 750 часов бесплатно

---

## 🚨 **Важные моменты**

### **Безопасность**
- Не публикуйте connection string в GitHub
- Используйте переменные окружения
- Включите IP whitelist в MongoDB

### **Лимиты бесплатных планов**
- **MongoDB**: 512MB, 500 connections
- **Vercel**: 100GB bandwidth/month
- **Railway**: $5/month кредитов

---

## 🔗 **Полезные ссылки**

- [MongoDB Atlas](https://www.mongodb.com/atlas) - бесплатная база данных
- [Vercel](https://vercel.com) - хостинг фронтенда и API
- [Railway](https://railway.app) - хостинг бекенда
- [Render](https://render.com) - альтернативный хостинг

---

## 📞 **Поддержка**

Если что-то не работает:
1. Проверьте логи в Vercel/Railway Dashboard
2. Убедитесь, что MongoDB доступна
3. Проверьте переменные окружения
4. Создайте issue в репозитории

---

## 🎉 **Результат**

После деплоя у вас будет:
- ✅ **Рабочий API** для токенов и отзывов
- ✅ **База данных** для хранения данных
- ✅ **Бесплатный хостинг** на 12 месяцев
- ✅ **Возможность** добавлять реальные токены

**Время настройки: 10-15 минут**
**Стоимость: 0 рублей**
**Результат: Рабочая платформа!**
