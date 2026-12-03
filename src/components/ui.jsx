import { useEffect, useState } from 'react';
import Icon from './Icon.jsx';
import { go, back } from '../router.js';

export function BrandHeader() {
  return (
    <header className="brand-header">
      <span className="brand">alvará</span>
      <span className="city">
        <Icon name="pin" size={14} /> Francisco Beltrão
      </span>
    </header>
  );
}

export function TopBar({ title, right, fallback = '/' }) {
  return (
    <header className="top-bar">
      <button className="icon-btn" onClick={() => back(fallback)} aria-label="Voltar">
        <Icon name="chevronL" size={22} />
      </button>
      <span className="top-title">{title}</span>
      <span className="top-right">{right}</span>
    </header>
  );
}

const TABS = [
  { key: '', label: 'Início', icon: 'home' },
  { key: 'guia', label: 'Meu guia', icon: 'guide' },
  { key: 'mapa', label: 'Mapa', icon: 'map' },
  { key: 'duvidas', label: 'Dúvidas', icon: 'help' },
];

export function TabBar({ active }) {
  return (
    <nav className="tab-bar" aria-label="Navegação principal">
      {TABS.map((t) => (
        <button
          key={t.key}
          className={'tab' + (active === t.key ? ' active' : '')}
          onClick={() => go('/' + t.key)}
          aria-current={active === t.key ? 'page' : undefined}
        >
          <span className="tab-icon">
            <Icon name={t.icon} size={20} />
          </span>
          {t.label}
        </button>
      ))}
    </nav>
  );
}

export function Sheet({ open, onClose, title, children }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="sheet-backdrop" onClick={onClose}>
      <div className="sheet" role="dialog" aria-modal="true" aria-label={title} onClick={(e) => e.stopPropagation()}>
        <div className="sheet-handle" />
        <div className="sheet-head">
          <h3>{title}</h3>
          <button className="icon-btn" onClick={onClose} aria-label="Fechar">
            <Icon name="close" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

let toastSetter = null;
export function toast(msg) {
  toastSetter && toastSetter(msg);
}
export function ToastHost() {
  const [msg, setMsg] = useState('');
  useEffect(() => {
    toastSetter = setMsg;
    return () => (toastSetter = null);
  }, []);
  useEffect(() => {
    if (!msg) return;
    const t = setTimeout(() => setMsg(''), 2200);
    return () => clearTimeout(t);
  }, [msg]);
  return msg ? (
    <div className="toast" role="status">
      <Icon name="check" size={16} /> {msg}
    </div>
  ) : null;
}

export function ProgressBar({ value }) {
  return (
    <div className="pbar" role="progressbar" aria-valuenow={Math.round(value * 100)} aria-valuemin={0} aria-valuemax={100}>
      <span style={{ width: `${Math.max(4, value * 100)}%` }} />
    </div>
  );
}

export function RoleBadge({ role, roles }) {
  const r = roles[role];
  if (!r) return null;
  return <span className={'badge badge-' + r.tone}>{r.label}</span>;
}

export function timeAgo(ts) {
  const diff = Math.max(0, Date.now() - ts) / 1000;
  if (diff < 60) return 'agora';
  if (diff < 3600) return `há ${Math.floor(diff / 60)} min`;
  if (diff < 86400) return `há ${Math.floor(diff / 3600)} h`;
  const d = Math.floor(diff / 86400);
  return d === 1 ? 'ontem' : `há ${d} dias`;
}
