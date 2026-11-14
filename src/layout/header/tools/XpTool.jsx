// FERRAMENTA DE CABEÇALHO: mostra o XP acumulado.
// Clicar abre o XpDetailPanel (controlado via actions.onOpenXp).
//
// appState = { progress, syncStatus } (tudo que o useProgress expõe).
// Pra criar uma ferramenta nova, copie este arquivo e registre em
// src/layout/header/tools/index.js — nenhum outro arquivo do
// cabeçalho precisa mudar.

import { Zap } from 'lucide-react';

export default function XpTool({ appState, actions }) {
  return (
    <button className="xp-badge" onClick={actions.onOpenXp}>
      <Zap size={16} />
      <span>{appState.progress.xp} XP</span>
    </button>
  );
}
