// FERRAMENTA DE CABEÇALHO: abre o seletor de capítulo.
// Mesmo padrão de XpTool.jsx — veja o comentário lá pra criar uma nova.

import { BookOpen } from 'lucide-react';

export default function ChapterSwitcherTool({ actions }) {
  return (
    <button className="chapter-switch-btn" onClick={actions.onOpenChapters} aria-label="Trocar de capítulo">
      <BookOpen size={18} />
    </button>
  );
}
