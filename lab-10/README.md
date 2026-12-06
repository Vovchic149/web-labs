# Лабораторна робота 10. Серверний застосунок на Node.js (Express)

Сервер «Акустична варта» з маршрутами:

| Метод | URL | Результат |
|-------|-----|-----------|
| GET | `/` | повідомлення про роботу сервера |
| GET | `/api/sensors` | масив усіх датчиків |
| GET | `/api/sensors/:id` | датчик за id або 404 `Sensor not found` |

Запуск: `npm install`, потім `npm run dev` (розробка) або `npm start`. Порт береться з `process.env.PORT` (3000 локально).

Для Render: Root Directory `lab-10`, Build Command `npm install`, Start Command `npm start`.
