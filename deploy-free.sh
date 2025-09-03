#!/bin/bash

echo "🚀 TIME Token Backend - Бесплатный деплой на Railway"
echo "=================================================="

# Проверяем, установлен ли Railway CLI
if ! command -v railway &> /dev/null; then
    echo "📦 Устанавливаем Railway CLI..."
    npm install -g @railway/cli
fi

echo "🔐 Авторизация в Railway..."
railway login

echo "📁 Создаем новый проект..."
railway init

echo "🌐 Добавляем MongoDB..."
railway add

echo "⚙️  Настраиваем переменные окружения..."
railway variables set NODE_ENV=production
railway variables set PORT=5000

echo "🚀 Деплоим бекенд..."
railway up

echo "✅ Деплой завершен!"
echo "🔗 Ваш API доступен по адресу:"
railway status

echo ""
echo "📋 Следующие шаги:"
echo "1. Скопируйте URL из Railway"
echo "2. Обновите фронтенд для работы с новым API"
echo "3. Протестируйте добавление токенов!"
