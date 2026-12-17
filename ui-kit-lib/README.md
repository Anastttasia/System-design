# net-ui

## Установка

```bash
npm install net-ui-1
```

В приложении должны быть установлены `react` и `react-dom` версии 19 и выше (peerDependencies).

## Подключение

Стили пакета подключаются один раз, в точке входа приложения:

```tsx
// main.tsx
import { createRoot } from "react-dom/client";
import { ThemeProvider } from "net-ui";
import App from "./App.tsx";

import "net-ui/styles.css";

createRoot(document.getElementById("root")!).render(
  <ThemeProvider>
    <App />
  </ThemeProvider>,
);
```

Компоненты и хук темы импортируются из пакета по имени:

```tsx
import { UiButton, useTheme } from "net-ui";

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <UiButton theme="outlined" onClick={toggleTheme}>
      Тема: {theme}
    </UiButton>
  );
};
```