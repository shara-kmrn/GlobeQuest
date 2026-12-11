import { useCallback, useLayoutEffect, useRef, useState } from 'react';

export function useDebounce<T>(value: T, delay: number): readonly [T, (next: T) => void] {
  const [appliedValue, setAppliedValue] = useState(() => value);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useLayoutEffect(() => {
    const pending = setTimeout(() => {
      timer.current = undefined;
      setAppliedValue(() => value);
    }, delay);
    timer.current = pending;
    return () => clearTimeout(pending);
  }, [value, delay]);

  const applyImmediately = useCallback((next: T) => {
    clearTimeout(timer.current);
    timer.current = undefined;
    setAppliedValue(() => next);
  }, []);

  return [appliedValue, applyImmediately];
}
