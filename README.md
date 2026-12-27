# UiKit NordmannUi

## Команды

### Публикация и установка пакета

```bash
npm version patch # Повысить версию (patch | minor | major)
npm login # Вход в аккаунт
npm publish # Публикация проекта
```

```bash
npm install nordmann-ui@latest # Установка последней версии в приложение
npm install nordmann-ui@latest --prefer-online # Принудительная проверка реестра
```

## Подключить Ui-Kit локально

**В приложении**

```bash
npm run ui:local # Подключить соседнюю папку вместо пакета из npm (один раз)
npm i # Выключить — вернуть пакет из npm
```

**Запустить в двух терминалах**

```bash
npm run build:watch # Nordmann-Ui
npm run dev # Приложение
```

---

## Ссылки

- https://nordmann-ui.vercel.app - StoryBook для Ui-Kit
- https://github.com/anton-sergeenkov/nordmann-ui - Репозиторий

---

## Документация

- [Installation](https://nordmann-ui.vercel.app/?path=/docs/docs-installation--docs) - Подключение в приложение: стили, провайдер, шрифты, иконки, навигация
- [Development](https://nordmann-ui.vercel.app/?path=/docs/docs-development--docs) - Разработка: установка, команды, новый компонент, публикация
