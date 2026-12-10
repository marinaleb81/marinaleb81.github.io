# Marina Lebedeva | Engineering & AI

Персональное инженерное портфолио Марины Лебедевой. Будущий адрес — [marinaleb81.github.io](https://marinaleb81.github.io/).

Текущий этап — **P02-A: статическая основа**. Это локальная реализация без деплоя. Репозиторий сайта не заменяет репозиторий оформления GitHub-профиля.

## Локальная проверка

Используйте Node из `.nvmrc` и npm из `package.json`.

```sh
npm ci
npm run check
npm run build
npm test
```

`npm test` проверяет уже собранный `dist/`. Для просмотра используйте `npm run dev` или `npm run preview` после сборки. Сейчас доступны английская `/`, русская `/ru/` и статическая проверка `/health.json`. GitHub Actions выполняет те же проверки, ничего не публикует и не загружает артефакты.

## Документация

- [Итоговый отчёт P01](docs/P01_REPORT.md)
- [Архитектура](docs/ARCHITECTURE.md)
- [Модель контента](docs/CONTENT_MODEL.md)
- [Дизайн-система](docs/DESIGN_SYSTEM.md)
- [Источники и рабочий процесс](docs/CONTENT_WORKFLOW.md)
- [Безопасность](docs/SECURITY.md)
- [Дорожная карта](docs/ROADMAP.md)
- [Правила для разработчиков и агентов](AGENTS.md)
