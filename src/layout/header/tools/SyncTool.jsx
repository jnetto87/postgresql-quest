// FERRAMENTA DE CABEÇALHO: ícone de status de sincronização.
// Clicar abre o SyncPanel (controlado via actions.onOpenSync).
// Mesmo padrão de XpTool.jsx — veja o comentário lá pra criar uma nova.

import { Cloud, CloudOff } from 'lucide-react';

export default function SyncTool({ appState, actions }) {
  return (
    <button className="sync-icon-btn" onClick={actions.onOpenSync} aria-label="Sincronização">
      {appState.syncStatus === 'synced' ? <Cloud size={18} /> : <CloudOff size={18} />}
    </button>
  );
}
