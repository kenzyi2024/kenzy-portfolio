import { useEffect, useRef } from 'react';
import { followPointer } from './lib/blossom';

// Only for a real mouse, and only when motion is welcome. Everyone else keeps their own pointer.
const welcome = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches;

export default function Cursor() {
  const ref = useRef(null);
  useEffect(() => {
    if (!welcome) return;
    const stop = new AbortController();
    followPointer(ref.current, stop.signal);
    return () => stop.abort();
  }, []);
  return welcome ? <canvas className="cursor" ref={ref} aria-hidden="true" /> : null;
}
