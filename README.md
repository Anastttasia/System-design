# UI-Kit

1. **UI-Kit библиотека** — набор переиспользуемых React-компонентов на TypeScript с поддержкой темизации и документацией в Storybook.

---

## Демо и ссылки
- **Репозиторий библиотеки:** https://github.com/Anastttasia/ui-kit-lib
- **Деплой UI-Kit (Storybook):** https://ui-kit-system-design.vercel.app/ 
- **NPM-пакет:** https://www.npmjs.com/package/net-ui-1

- **Репозиторий лендинга:** https://github.com/Anastttasia/System-design
- **Деплой лендинга:** https://app-system-design.vercel.app/

---

## Состав UI-Kit

В библиотеку входят следующие компоненты:
- **`UiButton`** — кнопки с поддержкой вариантов (`primary`, `secondary`, `outline`), размеров и состояния загрузки.
- **`UiInput`** — текстовое поле ввода с подписью (`label`), подсказкой (`hint`) и состоянием ошибки валидации (`error`).
- **`UiCard`** — карточка для отображения тарифов, преимуществ и кейсов с бейджем, изображением и футером.
- **`UiAccordion`** — интерактивный список раскрывающихся вопросов и ответов для блока FAQ.
- **`UiNavbar`** — адаптивная шапка сайта с навигацией, подсветкой активного пункта и мобильным бургер-меню.
- **`ThemeProvider`** — провайдер для переключения светлой и тёмной темы через CSS-переменные.

---


## Локальный запуск

### 1. Клонирование и установка зависимостей
```bash
git clone https://github.com
cd project-ui-kit
npm install
```

### 2. Запуск Storybook (документация и песочница UI-Kit)
```bash
npm run storybook
```
После запуска документация будет доступна по адресу `http://localhost:6006`.