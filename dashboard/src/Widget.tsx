import { useState, version } from "react";

type WidgetProps = { title?: string };

export default function Widget({ title = "Resumen de cuenta" }: WidgetProps) {
  const [refreshes, setRefreshes] = useState(0);

  return (
    <section
      style={{
        border: "1px solid #ccc",
        borderRadius: 8,
        padding: 16,
        fontFamily: "system-ui",
        maxWidth: 360,
      }}
    >
      <h2>{title}</h2>
      <p>Saldo: $125,430.00 MXN</p>
      <p>Actualizaciones: {refreshes}</p>
      <button onClick={() => setRefreshes((n) => n + 1)}>Actualizar</button>
      <p>
        <small>React {version} · remote: dashboard</small>
      </p>
    </section>
  );
}
