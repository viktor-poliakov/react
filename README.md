# React Course

## Запуск проекта

### Требования

- Node.js (LTS)
- npm

### Установка зависимостей

```bash
npm install
```

### Запуск в режиме разработки

Клиент (Vite dev-сервер) — `http://localhost:4201`:

```bash
npm run dev
```

API (json-server на основе `db.json`) — `http://localhost:8801`:

```bash
npm run server
```

Для полноценной работы приложения запустите обе команды (в отдельных терминалах).

### Прочие команды

```bash
npm run build     # сборка production-версии
npm run preview   # локальный просмотр production-сборки
npm run lint      # проверка кода ESLint
```

### Запуск production-сборки через serve

Глобально установленный пакет [`serve`](https://www.npmjs.com/package/serve) позволяет раздать собранную папку `dist`.

```bash
npm install -g serve   # если ещё не установлен
npm run build          # создаёт папку dist
serve -s dist -p 4301          # раздаёт сборку, устанавливам порт, но можно и без него
```

Флаг `-s` (single) важен: он перенаправляет все маршруты на `index.html`, чтобы корректно работал клиентский роутинг (react-router).
