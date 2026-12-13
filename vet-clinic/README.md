# Vet Clinic — Индивидуальная работа

Веб-приложение ветеринарной клиники.

## Функционал
- Регистрация / вход пользователей (bcrypt + sessions)
- Владельцы животных (CRUD)
- Питомцы (CRUD, привязка к владельцу)
- Статистика
- Защита маршрутов + страницы 403/404

## Технологии
- Express + EJS
- Sequelize + PostgreSQL
- express-session, bcrypt, express-validator, morgan

## Запуск
```bash
cp .env.example .env
# укажи параметры PostgreSQL

npm install
node app.js
```

Открой http://localhost:3000
