// ABA DE RODAPÉ: Descobrir. Mesmo padrão de AprenderTab.jsx.

import { Sparkles } from 'lucide-react';
import Descobrir from '../../../components/Descobrir.jsx';

const DescobrirTab = {
  id: 'descobrir',
  label: 'Descobrir',
  icon: Sparkles,
  Screen: ({ progress, onSelectLesson }) => <Descobrir progress={progress} onSelectLesson={onSelectLesson} />,
};

export default DescobrirTab;
