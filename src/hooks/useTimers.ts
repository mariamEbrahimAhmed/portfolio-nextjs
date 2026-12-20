"use client";

import { useCallback, useEffect, useMemo, useRef } from "react";

export type Timer = ReturnType<typeof setTimeout>;

/** setTimeout that is cleared automatically when the component unmounts. */
export function useTimers() {
  const pending = useRef(new Set<Timer>());

  useEffect(() => {
    const set = pending.current;
    return () => set.forEach(clearTimeout);
  }, []);

  const later = useCallback((fn: () => void, ms: number) => {
    const id = setTimeout(() => {
      pending.current.delete(id);
      fn();
    }, ms);
    pending.current.add(id);
    return id;
  }, []);

  const cancel = useCallback((id: Timer) => {
    clearTimeout(id);
    pending.current.delete(id);
  }, []);

  return useMemo(() => ({ later, cancel }), [later, cancel]);
}

export type Timers = ReturnType<typeof useTimers>;
