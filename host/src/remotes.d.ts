declare module "dashboard/Widget" {
  import type { ComponentType } from "react";
  const Widget: ComponentType<{ title?: string }>;
  export default Widget;
}

declare module "transactions/mount" {
  export type TransactionsProps = {
    accountId: string;
    path: string;
    onNavigate?: (path: string) => void;
    onError?: (error: unknown) => void;
  };

  export type TransactionsHandle = {
    update: (next: Partial<TransactionsProps>) => void;
    unmount: () => void;
  };

  // ANTES: export function mount(...): () => void;
  export function mount(
    el: HTMLElement,
    props: TransactionsProps,
  ): TransactionsHandle;
}
