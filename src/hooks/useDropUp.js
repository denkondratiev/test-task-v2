import { useLayoutEffect, useState } from 'react';

export default function useDropUp(open, triggerRef, menuRef, offset = 8) {
  const [up, setUp] = useState(false);

  useLayoutEffect(() => {
    if (!open) return;
    const trigger = triggerRef.current.getBoundingClientRect();
    const menuHeight = menuRef.current.offsetHeight;
    const spaceBelow = window.innerHeight - trigger.bottom;
    setUp(spaceBelow < menuHeight + offset && trigger.top > menuHeight);
  }, [open, triggerRef, menuRef, offset]);

  return up;
}
