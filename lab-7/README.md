# Лабораторна робота 7. Завантаження даних з API та відображення на сторінці

Сторінка «Акустична варта» отримує список сенсорів через `fetch()` і показує його картками.

- `js/api.js` — `loadSensors()` (fetch, перевірка `response.ok`, `response.json()`, `try/catch`) та `renderSensors(sensors)`;
- `data/sensors.json` — тестові дані у форматі відповіді `GET /api/v1/sensors` (6 сенсорів);
- щоб працювати з MockAPI, змініть константу `API_URL` у `js/api.js` на адресу свого проєкту.

Компіляція стилів: `npm install`, потім `npm run build`.
