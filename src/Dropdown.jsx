import { useRef, useState } from 'react';
import useClickOutside from './hooks/useClickOutside';
import useEscapeKey from './hooks/useEscapeKey';

export default function Dropdown({ options, value, onChange }) {
  const [open, setOpen] = useState(false);
  const [up, setUp] = useState(false);
  const rootRef = useRef(null);
  const triggerRef = useRef(null);

  useClickOutside(rootRef, () => setOpen(false), open);

  useEscapeKey(() => {
    setOpen(false);
    triggerRef.current.focus();
  }, open);

  const toggle = () => {
    if (!open) setUp(window.innerHeight < 500);
    setOpen((o) => !o);
  };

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
        <ul className={up ? 'dropdown-menu up' : 'dropdown-menu'}>
          {options.map((v) => (
            <li
              key={v}
              onClick={select}
            >
              {v}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
