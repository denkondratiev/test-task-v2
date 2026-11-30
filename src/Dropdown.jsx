import { useRef, useState } from 'react';
import useClickOutside from './hooks/useClickOutside';
import useEscapeKey from './hooks/useEscapeKey';
import useDropUp from './hooks/useDropUp';

export default function Dropdown({ options, value, onChange }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const triggerRef = useRef(null);
  const menuRef = useRef(null);

  const up = useDropUp(open, triggerRef, menuRef);

  useClickOutside(rootRef, () => setOpen(false), open);

  useEscapeKey(() => {
    setOpen(false);
    triggerRef.current.focus();
  }, open);

  const toggle = () => setOpen((o) => !o);

  const select = (v) => {
    onChange(v);
    setOpen(false);
  };

  return (
    <div className="dropdown" ref={rootRef}>
      <button type="button" ref={triggerRef} onClick={toggle}>
        {value} ▾
      </button>
      {open && (
        <ul ref={menuRef} className={`dropdown-menu${up ? ' up' : ''}`}>
          {options.map((v) => (
            <li key={v} onClick={() => select(v)}>
              {v}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
