// RODAPÉ DO APP — barra de navegação fixa embaixo.
// Não adicione abas direto aqui — crie uma em ./tabs/ e registre em
// ./tabs/index.js. Este arquivo só sabe iterar sobre o registro.

import { FOOTER_TABS } from './tabs/index.js';
import './FooterNav.css';

export default function FooterNav({ activeId, onChange }) {
  return (
    <nav className="footer-nav">
      {FOOTER_TABS.map((tab) => (
        <button
          key={tab.id}
          className={`footer-tab ${activeId === tab.id ? 'footer-tab-active' : ''}`}
          onClick={() => onChange(tab.id)}
        >
          <tab.icon size={20} />
          <span>{tab.label}</span>
        </button>
      ))}
    </nav>
  );
}
