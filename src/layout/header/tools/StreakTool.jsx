// FERRAMENTA DE CABEÇALHO: sequência diária de estudos.
// Clicar abre o StreakDetailPanel (controlado via actions.onOpenStreak).
// Mesmo padrão de XpTool.jsx — veja o comentário lá pra criar uma nova.

import { Flame } from 'lucide-react';

export default function StreakTool({ appState, actions }) {
  const days = appState.progress.streakCount || 0;
  if (days === 0) return null; // nada a comemorar ainda no dia 0

  return (
    <button className="streak-badge" onClick={actions.onOpenStreak}>
      <Flame size={16} />
      <span>{days}</span>
    </button>
  );
}
