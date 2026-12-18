// Contrato público. Sin imports de React a propósito: el Host
// (o una app Angular) solo necesita saber de DOM y de funciones.
export type TransactionsProps = {
  accountId: string;
  onError?: (error: unknown) => void;
};

export type Unmount = () => void;

export type MountTransactions = (
  el: HTMLElement,
  props: TransactionsProps,
) => Unmount;
