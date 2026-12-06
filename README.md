# Доставка пиццы

## Локальный запуск

Понадобится Node.js 22 (от 22.22.2) или Node.js 24.15+ и npm.

```sh
npm ci
npm run dev
```

Откройте [http://localhost:3000](http://localhost:3000).

Axios использует `https://juniorsbootcamp.ru/api` по умолчанию. Чтобы указать другой сервер, скопируйте `.env.example` в `.env.local` и задайте `VITE_API_BASE_URL`. [Документация API](https://juniorsbootcamp.ru/api/rest#tag/pizzas)

## Проверки

```sh
npm run typecheck
npm run lint
npm run format:check
npm run build
```

`npm run format` применяет Prettier, а `npm run preview` запускает локальный предпросмотр сборки.
