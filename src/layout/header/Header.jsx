// CABEÇALHO DO APP.
// Não adicione ícones/botões direto aqui — crie uma ferramenta nova em
// ./tools/ e registre em ./tools/index.js. Este arquivo só sabe
// desenhar a marca e iterar sobre a lista de ferramentas registradas.

import { Database } from 'lucide-react';
import { HEADER_TOOLS } from './tools/index.js';
import './Header.css';

export default function Header({ appState, actions }) {
  return (
    <header className="app-header">
      <div className="app-brand">
        <Database size={22} />
        <span>PostgreSQL Quest</span>
      </div>
      <div className="header-tools">
        {HEADER_TOOLS.map((Tool, i) => (
          <Tool key={Tool.name || i} appState={appState} actions={actions} />
        ))}
      </div>
    </header>
  );
}
