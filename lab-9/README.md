# Лабораторна робота 9. Простий Angular-застосунок («Todo list» датчиків)

Standalone-застосунок Angular без маршрутизації та backend: список датчиків, додавання, видалення, перемикання статусу active / inactive. Дані зберігаються лише в пам'яті.

- `src/app/sensor.ts` — interface `Sensor`;
- `src/app/app.ts`, `app.html`, `app.css` — компонент, шаблон (`@for`, `@empty`, `[(ngModel)]`, `[class.inactive]`) і стилі.

## Запуск

```
npm install
ng serve --open          # розробка, http://localhost:4200
ng build                 # збірка у dist/acoustic-watch/browser
npx http-server dist/acoustic-watch/browser
```

Якщо версії залежностей у `package.json` не збігаються з вашим Angular CLI, створіть проєкт командою `ng new acoustic-watch --routing=false --style=css --skip-tests` і скопіюйте в нього папку `src/app`.
