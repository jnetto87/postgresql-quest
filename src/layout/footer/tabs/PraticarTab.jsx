// ABA DE RODAPÉ: Praticar. Mesmo padrão de AprenderTab.jsx.

import { RotateCcw } from 'lucide-react';
import Praticar from '../../../components/Praticar.jsx';

const PraticarTab = {
  id: 'praticar',
  label: 'Praticar',
  icon: RotateCcw,
  Screen: ({ progress, onSelectLesson }) => <Praticar progress={progress} onSelectLesson={onSelectLesson} />,
};

export default PraticarTab;
