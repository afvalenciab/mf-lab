import { useEffect, useRef, useState } from "react";

type Handle<P> = { update: (next: Partial<P>) => void; unmount: () => void };
type MountFn<P> = (el: HTMLElement, props: P) => Handle<P>;

export function RemoteMount<P extends object>({
  load,
  props,
}: {
  load: () => Promise<MountFn<P>>;
  props: P;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const handleRef = useRef<Handle<P> | null>(null);
  const propsRef = useRef(props);
  propsRef.current = props;
  const [error, setError] = useState<unknown>(null);
  if (error) throw error; // → RemoteBoundary

  // Montar una sola vez por instancia
  useEffect(() => {
    let cancelled = false;
    load()
      .then((mount) => {
        if (cancelled || !ref.current) return;
        handleRef.current = mount(ref.current, {
          ...propsRef.current,
          onError: (e: unknown) => setError(e),
        });
      })
      .catch((e) => !cancelled && setError(e));

    return () => {
      cancelled = true;
      handleRef.current?.unmount();
      handleRef.current = null;
    };
  }, [load]);

  // Props nuevas → update, sin remontar
  useEffect(() => {
    handleRef.current?.update(props);
  }, [props]);

  return <div ref={ref} />;
}
