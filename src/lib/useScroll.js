import { useEffect, useRef } from 'react';

// Runs `fn` once on mount, then at most once a frame while the page scrolls or resizes.
export default function useScroll(fn) {
  const latest = useRef(fn);
  useEffect(() => { latest.current = fn; });
  useEffect(() => {
    const stop = new AbortController(); let frame = 0;
    const ask = () => { frame ||= requestAnimationFrame(() => { frame = 0; latest.current(); }); };
    addEventListener('scroll', ask, { passive: true, signal: stop.signal });
    addEventListener('resize', ask, { signal: stop.signal });
    latest.current();
    return () => { stop.abort(); cancelAnimationFrame(frame); };
  }, []);
}
