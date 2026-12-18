import("./bootstrap").catch((error) => {
  console.error("[host] bootstrap failed", error);
  const root = document.getElementById("root");
  if (root) {
    root.innerHTML =
      '<p role="alert">La plataforma no está disponible. Intenta recargar en unos minutos.</p>';
  }
});
