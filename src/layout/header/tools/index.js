// REGISTRO das ferramentas de cabeçalho, na ordem em que aparecem
// (da esquerda pra direita, depois da marca do app).
//
// PRA ADICIONAR UMA FERRAMENTA NOVA:
//   1. Crie o arquivo dela aqui dentro (ex: StreakTool.jsx), seguindo
//      o padrão de XpTool.jsx ou SyncTool.jsx.
//   2. Importe e adicione no array abaixo.
// Nenhum outro arquivo do cabeçalho precisa mudar.

import XpTool from './XpTool.jsx';
import SyncTool from './SyncTool.jsx';
import StreakTool from './StreakTool.jsx';
import ChapterSwitcherTool from './ChapterSwitcherTool.jsx';

export const HEADER_TOOLS = [ChapterSwitcherTool, SyncTool, StreakTool, XpTool];
