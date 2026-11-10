import { Zap, Database, Cloud, CloudOff } from 'lucide-react';

export default function XPBar({ xp, syncStatus, onOpenSync }) {
  return (
    <header className="app-header">
      <div className="app-brand">
        <Database size={22} />
        <span>PostgreSQL Quest</span>
      </div>
      <div className="header-right">
        <button className="sync-icon-btn" onClick={onOpenSync} aria-label="Sincronização">
          {syncStatus === 'synced' ? <Cloud size={18} /> : <CloudOff size={18} />}
        </button>
        <div className="xp-badge">
          <Zap size={16} />
          <span>{xp} XP</span>
        </div>
      </div>
    </header>
  );
}
