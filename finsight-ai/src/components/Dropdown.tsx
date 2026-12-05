import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { Icon, type IconName } from './Icon';
export interface Option { id: string; label: string; note?: string }
interface Props { icon: IconName; label: string; value: string; options: Option[]; onChange(id: string): void }
export function Dropdown({ icon, label, value, options, onChange }: Props) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const cur = options.find((o) => o.id === value) ?? options[0];
  useEffect(() => {
    if (!open) return;
    const f = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener('mousedown', f);
    return () => document.removeEventListener('mousedown', f);
  }, [open]);
  const btn = () => ref.current?.querySelector<HTMLButtonElement>('button.sel')?.focus();
  const pick = (id: string) => { onChange(id); setOpen(false); btn(); };
  const onItem = (e: KeyboardEvent<HTMLLIElement>, id: string) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(id); }
    else if (e.key === 'Escape') { setOpen(false); btn(); }
    else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      const n = e.key === 'ArrowDown' ? e.currentTarget.nextElementSibling : e.currentTarget.previousElementSibling;
      (n as HTMLElement | null)?.focus();
    }
  };
  return (
    <div className="dd" ref={ref}>
      <button type="button" className="sel" aria-haspopup="listbox" aria-expanded={open} aria-label={`${label}: ${cur.label}`}
        onClick={(event) => { event.currentTarget.focus(); setOpen(!open); }}
        onKeyDown={(e) => { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
          e.preventDefault();
          setOpen(true);
          const direction = e.key === 'ArrowDown' ? 'first' : 'last';
          window.requestAnimationFrame(() => ref.current?.querySelector<HTMLElement>(`.menu li:${direction}-child`)?.focus());
        } else if (e.key === 'Escape') setOpen(false); }}>
        <Icon n={icon} /><span>{cur.label}</span><Icon n="chev" />
      </button>
      {open && (
        <ul className="menu" role="listbox" aria-label={label}>
          {options.map((o) => (
            <li key={o.id} role="option" aria-selected={o.id === cur.id} tabIndex={0} onClick={() => pick(o.id)} onKeyDown={(e) => onItem(e, o.id)}>
              <span>{o.label} {o.note && <small>· {o.note}</small>}</span>{o.id === cur.id && <Icon n="check" />}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
