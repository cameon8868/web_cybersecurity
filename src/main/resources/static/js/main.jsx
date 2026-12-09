import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";

const root = document.getElementById("cards-root");

if (root) {
  createRoot(root).render(<App />);
}
