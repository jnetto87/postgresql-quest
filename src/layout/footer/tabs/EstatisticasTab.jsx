// ABA DE RODAPÉ: Estatísticas. Mesmo padrão de AprenderTab.jsx.
// Essa tela não usa onSelectLesson — só ignora a prop.

import { BarChart3 } from 'lucide-react';
import Estatisticas from '../../../components/Estatisticas.jsx';

const EstatisticasTab = {
  id: 'estatisticas',
  label: 'Estatísticas',
  icon: BarChart3,
  Screen: ({ progress }) => <Estatisticas progress={progress} />,
};

export default EstatisticasTab;
