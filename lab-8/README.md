# Лабораторна робота 8. Робота з даними з API на TypeScript

Продовження проєкту «Акустична варта»: завантаження сенсорів через `fetch()` переписано на TypeScript.

- `src/sensors.ts` — `interface Sensor`, `loadSensors(): Promise<void>`, `renderSensors(sensors: Sensor[]): void`;
- `dist/sensors.js` — результат компіляції (`npx tsc`), підключений до `index.html` як модуль;
- `data/sensors.json` — тестові дані у форматі відповіді `GET /api/v1/sensors`; для MockAPI змініть `API_URL` у `src/sensors.ts` і перекомпілюйте;
- `tsconfig.json` — `strict: true`, `rootDir: ./src`, `outDir: ./dist`.

Команди: `npm install`, `npx tsc` (або `npx tsc --watch`), `npm run build` для стилів.
