import { mount } from "./mount";

const el = document.getElementById("root");
if (!el) throw new Error("No existe #root en el index.html de transactions");

// Modo standalone: este archivo hace de "host"
const handle = mount(el, {
  accountId: "acc-dev",
  path: window.location.pathname, // Host → Remote (entrada inicial)
  onNavigate: (p) => window.history.pushState(null, "", p), // Remote → barra del navegador
  onError: (e) => console.error("[transactions standalone]", e),
});

// Botón atrás/adelante → Remote
window.addEventListener("popstate", () => {
  handle.update({ path: window.location.pathname });
});
