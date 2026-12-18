import { lazy, Suspense, useMemo } from "react";
import { useNavigate, useParams } from "react-router";
import { NavLink, Navigate, Route, Routes } from "react-router";
import { RemoteBoundary } from "./RemoteBoundary";
import { RemoteMount } from "./RemoteMount";

const DashboardWidget = lazy(() => import("dashboard/Widget"));

// A nivel de módulo: una sola referencia estable.
const loadTransactions = () =>
  import("transactions/mount").then((m) => m.mount);

const TRANSACTIONS_BASE = "/transactions";

function DashboardPage() {
  return (
    <RemoteBoundary name="dashboard">
      <Suspense fallback={<p>Cargando Dashboard…</p>}>
        <DashboardWidget title="Resumen (desde el Host)" />
      </Suspense>
    </RemoteBoundary>
  );
}

function TransactionsPage() {
  const params = useParams();
  const navigate = useNavigate();
  const path = "/" + (params["*"] ?? ""); // "/transactions/123/edit" → "/123/edit"

  const props = useMemo(
    () => ({
      accountId: "acc-001",
      path,
      onNavigate: (p: string) =>
        navigate(TRANSACTIONS_BASE + (p === "/" ? "" : p)),
    }),
    [path, navigate],
  );

  return (
    <RemoteBoundary name="transactions">
      <RemoteMount load={loadTransactions} props={props} />
    </RemoteBoundary>
  );
}

export default function App() {
  return (
    <div>
      <header>
        <strong>Enterprise Digital Platform</strong>
        <nav style={{ display: "flex", gap: 12 }}>
          <NavLink to="/dashboard">Dashboard</NavLink>
          <NavLink to="/transactions">Transactions</NavLink>
        </nav>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/transactions/*" element={<TransactionsPage />} />
          <Route path="*" element={<p>404: ruta no encontrada en el host</p>} />
        </Routes>
      </main>

      <footer>Footer del Host</footer>
    </div>
  );
}
