// FERRAMENTA DE CABEÇALHO: mostra o XP acumulado.
//
// Toda ferramenta de cabeçalho é um componente que recebe
// { appState, actions } e decide sozinho o que precisa daí.
// appState = { progress, syncStatus } (tudo que o useProgress expõe).
//
// Pra criar uma nova (ex: contador de sequência diária), copie este
// arquivo, mude o que ele lê de appState e o que renderiza, e
// registre em src/layout/header/tools/index.js — nenhum outro
// arquivo do cabeçalho precisa mudar.

import { Zap } from 'lucide-react';

export default function XpTool({ appState }) {
  return (
    <div className="xp-badge">
      <Zap size={16} />
      <span>{appState.progress.xp} XP</span>
    </div>
  );
}
