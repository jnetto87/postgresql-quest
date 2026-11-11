// FERRAMENTA DE CABEÇALHO: sequência diária de estudos.
// Mesmo padrão de XpTool.jsx — lê appState.progress e desenha o badge.
// A lógica de "contou ou quebrou a sequência" mora em src/progress/streak.js,
// não aqui — este arquivo só exibe o número já calculado.

import { Flame } from 'lucide-react';

export default function StreakTool({ appState }) {
  const days = appState.progress.streakCount || 0;
  if (days === 0) return null; // nada a comemorar ainda no dia 0

  return (
    <div className="streak-badge">
      <Flame size={16} />
      <span>{days}</span>
    </div>
  );
}
