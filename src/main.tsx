import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./index.css";
import { DraftProvider } from "./context/DraftContext";

const root = document.getElementById("root");

if (!root) {
  throw new Error("Root element not found");
}

ReactDOM.createRoot(root).render(
  <React.StrictMode>
    <DraftProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </DraftProvider>
  </React.StrictMode>
);
