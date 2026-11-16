// ABA DE RODAPÉ: Aprender (trilha principal).
//
// Toda aba de rodapé exporta um objeto { id, label, icon, Screen }.
// Screen recebe { progress, onSelectLesson, chapterId } — chapterId vem
// do seletor de capítulo no cabeçalho (App.jsx), não é exclusivo desta
// aba, mas só o Aprender usa de fato (as outras abas ignoram essa prop).
// Pra criar uma aba nova (ex: Desafios), copie este arquivo, troque
// o Screen pelo componente da nova tela, e registre em
// src/layout/footer/tabs/index.js — nenhum outro arquivo muda.

import { Map } from 'lucide-react';
import Trilha from '../../../components/Trilha.jsx';
import { CHAPTERS } from '../../../curriculum/units.js';

const AprenderTab = {
  id: 'aprender',
  label: 'Aprender',
  icon: Map,
  Screen: ({ progress, onSelectLesson, chapterId }) => {
    const chapter = CHAPTERS.find((c) => c.id === chapterId) || CHAPTERS[0];
    return <Trilha progress={progress} onSelectLesson={onSelectLesson} chapter={chapter} />;
  },
};

export default AprenderTab;
