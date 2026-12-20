import { useEffect, useRef } from 'react';
import { sew } from './lib/stitch';

// A canvas sewn from one of the cloths in lib/cloths.js. Pass `label` when the stitching is the only text.
export default function Stitch({ cloth, label }) {
  const ref = useRef(null);
  useEffect(() => {
    const stop = new AbortController();
    sew(ref.current, cloth, stop.signal).catch(error => console.error('Stitching failed', error));
    return () => stop.abort();
  }, [cloth]);
  return <canvas ref={ref} {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })} />;
}
