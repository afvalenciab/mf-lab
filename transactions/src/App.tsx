import { useActionState, useEffect, useState, version } from "react";
import type { TransactionsProps } from "./contract";

const TRANSACTIONS = [
  { id: "t1", concept: "Compra CETES", amount: -5000 },
  { id: "t2", concept: "Depósito SPEI", amount: 12000 },
  { id: "t3", concept: "Comisión", amount: -45 },
];

async function markReviewed(count: number): Promise<number> {
  await new Promise((r) => setTimeout(r, 600)); // simula una llamada al backend
  return count + 1;
}

export function App({ accountId }: TransactionsProps) {
  const [onlyExpenses, setOnlyExpenses] = useState(false);
  const [reviewed, reviewAction, isPending] = useActionState(markReviewed, 0);
  const [crash, setCrash] = useState(false);

  // TEMPORAL: deja huella en consola mientras el root esté vivo
  useEffect(() => {
    const id = setInterval(
      () => console.log(`[transactions] tick ${accountId}`),
      1000,
    );
    return () => clearInterval(id);
  }, [accountId]);

  if (crash) throw new Error("Fallo simulado en Transactions");

  const rows = onlyExpenses
    ? TRANSACTIONS.filter((t) => t.amount < 0)
    : TRANSACTIONS;

  return (
    <section
      style={{
        border: "1px solid #ccc",
        borderRadius: 8,
        padding: 16,
        fontFamily: "system-ui",
        maxWidth: 420,
      }}
    >
      <h2>Transacciones · cuenta {accountId}</h2>

      <label>
        <input
          type="checkbox"
          checked={onlyExpenses}
          onChange={(e) => setOnlyExpenses(e.target.checked)}
        />
        Solo cargos
      </label>

      <ul>
        {rows.map((t) => (
          <li key={t.id}>
            {t.concept}:{" "}
            {t.amount.toLocaleString("es-MX", {
              style: "currency",
              currency: "MXN",
            })}
          </li>
        ))}
      </ul>

      <form action={reviewAction}>
        <button type="submit" disabled={isPending}>
          {isPending ? "Guardando…" : "Marcar como revisada"}
        </button>
        <span> Revisadas: {reviewed}</span>
      </form>

      <button type="button" onClick={() => setCrash(true)}>
        Simular error
      </button>

      <p>
        <small>React {version} · remote: transactions</small>
      </p>
    </section>
  );
}
