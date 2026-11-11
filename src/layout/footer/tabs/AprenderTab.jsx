// ABA DE RODAPÉ: Aprender (trilha principal).
//
// Toda aba de rodapé exporta um objeto { id, label, icon, Screen }.
// Screen é um componente que recebe { progress, onSelectLesson }.
// Pra criar uma aba nova (ex: Desafios), copie este arquivo, troque
// o Screen pelo componente da nova tela, e registre em
// src/layout/footer/tabs/index.js — nenhum outro arquivo muda.

import { Map } from 'lucide-react';
import Trilha from '../../../components/Trilha.jsx';

const AprenderTab = {
  id: 'aprender',
  label: 'Aprender',
  icon: Map,
  Screen: ({ progress, onSelectLesson }) => <Trilha progress={progress} onSelectLesson={onSelectLesson} />,
};

export default AprenderTab;
