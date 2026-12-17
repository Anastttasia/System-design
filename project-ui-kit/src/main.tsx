import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ThemeProvider } from "net-ui-1";
import App from "./App.tsx";

import "net-ui-1/styles.css";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </StrictMode>,
);