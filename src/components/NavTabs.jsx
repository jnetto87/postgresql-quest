import { Map, RotateCcw, BarChart3 } from 'lucide-react';

const TABS = [
  { id: 'aprender', label: 'Aprender', icon: Map },
  { id: 'praticar', label: 'Praticar', icon: RotateCcw },
  { id: 'estatisticas', label: 'Estatísticas', icon: BarChart3 },
];

export default function NavTabs({ active, onChange }) {
  return (
    <nav className="nav-tabs">
      {TABS.map((tab) => (
        <button
          key={tab.id}
          className={`nav-tab ${active === tab.id ? 'nav-tab-active' : ''}`}
          onClick={() => onChange(tab.id)}
        >
          <tab.icon size={18} />
          <span>{tab.label}</span>
        </button>
      ))}
    </nav>
  );
}
