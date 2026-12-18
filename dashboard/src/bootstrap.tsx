import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Widget from "./Widget";

const el = document.getElementById("root");
if (!el) throw new Error("No se encontró #root");

createRoot(el).render(
  <StrictMode>
    <h1>Dashboard · modo standalone</h1>
    <Widget />
  </StrictMode>,
);
