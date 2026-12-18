import { createRoot } from "react-dom/client";
import { createMemoryRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import { routes } from "./routes";

export type TransactionsProps = {
  accountId: string;
  path: string; // relativo: "/", "/123", "/123/edit"
  onNavigate?: (path: string) => void;
  onError?: (error: unknown) => void;
};

export type TransactionsHandle = {
  update: (next: Partial<TransactionsProps>) => void;
  unmount: () => void;
};

export function mount(
  el: HTMLElement,
  props: TransactionsProps,
): TransactionsHandle {
  let current = props;

  const router = createMemoryRouter(routes, {
    initialEntries: [props.path || "/"],
  });

  // Remote → Host: avisa solo si el cambio NO vino del host (evita loops)
  const stop = router.subscribe((state) => {
    const p = state.location.pathname;
    if (p !== current.path) {
      current = { ...current, path: p };
      current.onNavigate?.(p);
    }
  });

  const root = createRoot(el, {
    identifierPrefix: "transactions-",
    onUncaughtError: (error) => current.onError?.(error),
  });
  root.render(<RouterProvider router={router} />);

  return {
    // Host → Remote: botón atrás, deep link, cambio de props
    update(next) {
      current = { ...current, ...next };
      if (next.path && next.path !== router.state.location.pathname) {
        router.navigate(next.path, { replace: true });
      }
    },
    unmount() {
      stop();
      root.unmount();
      router.dispose();
    },
  };
}
