// REGISTRO das abas de rodapé, na ordem em que aparecem.
//
// PRA ADICIONAR UMA ABA NOVA (ex: Desafios):
//   1. Crie o arquivo dela aqui dentro, seguindo o padrão de
//      AprenderTab.jsx (objeto { id, label, icon, Screen }).
//   2. Importe e adicione no array abaixo.
// Nenhum outro arquivo do rodapé ou do App precisa mudar.

import AprenderTab from './AprenderTab.jsx';
import PraticarTab from './PraticarTab.jsx';
import DescobrirTab from './DescobrirTab.jsx';
import EstatisticasTab from './EstatisticasTab.jsx';

export const FOOTER_TABS = [AprenderTab, PraticarTab, DescobrirTab, EstatisticasTab];
