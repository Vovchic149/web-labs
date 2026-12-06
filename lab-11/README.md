# Лабораторна робота 11. REST API для датчиків (Express)

Розширення сервера з лабораторної 10: `src/app.js` (налаштування Express, обробники 404 та помилок), `src/server.js` (запуск), `src/routes/sensors.routes.js` (маршрути).

| Метод | URL | Результат |
|-------|-----|-----------|
| GET | `/api/sensors` | список; фільтри `?status=active`, `?district=Галицький` (можна разом) |
| GET | `/api/sensors/stats` | `total`, `active`, `inactive`, `averageNoiseLevel` |
| GET | `/api/sensors/:id` | 200 / 400 (некоректний ID) / 404 |
| POST | `/api/sensors` | 201 або 400 (валідація) |
| PUT | `/api/sensors/:id` | 200 / 400 / 404 |
| DELETE | `/api/sensors/:id` | 204 / 400 / 404 |

Дані зберігаються лише в пам'яті процесу. Запуск: `npm install`, `npm run dev`. Render: Root Directory `lab-11`, Build `npm install`, Start `npm start`.
