import { useEffect, useRef } from 'react';

export default function useClickOutside(ref, onClickOutside, enabled = true) {
  const handlerRef = useRef(onClickOutside);

  useEffect(() => {
    handlerRef.current = onClickOutside;
  });

  useEffect(() => {
    if (!enabled) return;
    const onPointerDown = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        handlerRef.current(e);
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [ref, enabled]);
}
