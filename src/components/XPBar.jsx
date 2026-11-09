import { Zap, Database } from 'lucide-react';

export default function XPBar({ xp }) {
  return (
    <header className="app-header">
      <div className="app-brand">
        <Database size={22} />
        <span>PostgreSQL Quest</span>
      </div>
      <div className="xp-badge">
        <Zap size={16} />
        <span>{xp} XP</span>
      </div>
    </header>
  );
}
