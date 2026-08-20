import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.tsx";
import register from "./serviceWorkerRegister";
// import { registerSW } from 'virtual:pwa-register';
import "./index.css";
import "@fontsource/nunito/400.css";
import "@fontsource/nunito/700.css";
import "tailwindcss/tailwind.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

register()
// registerSW()
