// RAIZ DO APP.
// Esse arquivo só faz 3 coisas: busca o estado (useProgress), decide
// se mostra uma lição ou uma aba do rodapé, e monta a casca visual
// (Header + conteúdo + FooterNav). Lógica de cabeçalho/rodapé mora em
// src/layout/ — veja os comentários lá pra adicionar algo novo.

import { useEffect, useState } from 'react';
import Header from './layout/header/Header.jsx';
import FooterNav from './layout/footer/FooterNav.jsx';
import { FOOTER_TABS } from './layout/footer/tabs/index.js';
import { CHAPTERS } from './curriculum/units.js';
import LessonView from './components/LessonView.jsx';
import Welcome from './components/Welcome.jsx';
import SyncPanel from './components/SyncPanel.jsx';
import StreakDetailPanel from './components/StreakDetailPanel.jsx';
import XpDetailPanel from './components/XpDetailPanel.jsx';
import ChapterSwitcherPanel from './components/ChapterSwitcherPanel.jsx';
import { useProgress } from './hooks/useProgress.js';

// Capítulo inicial: o primeiro que ainda tem unidade incompleta, ou o
// último capítulo se tudo já tiver sido concluído.
function pickDefaultChapterId(progress) {
  const incomplete = CHAPTERS.find((chapter) =>
    chapter.units.some((unit) => !unit.lessons.every((l) => progress.completedLessons.includes(l.id)))
  );
  return (incomplete || CHAPTERS[CHAPTERS.length - 1] || CHAPTERS[0])?.id;
}

export default function App() {
  const { progress, loading, completeExercise, completeLesson, syncStatus, linkPin } = useProgress();
  const [activeTabId, setActiveTabId] = useState(FOOTER_TABS[0].id);
  const [selection, setSelection] = useState(null); // { unit, lesson } | null
  const [selectedChapterId, setSelectedChapterId] = useState(null);
  const [syncOpen, setSyncOpen] = useState(false);
  const [streakOpen, setStreakOpen] = useState(false);
  const [xpOpen, setXpOpen] = useState(false);
  const [chaptersOpen, setChaptersOpen] = useState(false);
  const [showWelcome, setShowWelcome] = useState(
    () => !localStorage.getItem('psql-quest-welcome-visto')
  );

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [selectedChapterId, activeTabId]);

  // Links por lição/aba via hash: #/secao/3/unidade/5/licao/2, #/descobrir
  // Dá pra compartilhar a lição exata e o botão Voltar do navegador funciona.
  function hashForSelection({ unit, lesson }) {
    const chapter = CHAPTERS.find((c) => c.units.some((u) => u.id === unit.id));
    const lessonNumber = unit.lessons.findIndex((l) => l.id === lesson.id) + 1;
    return `#/secao/${chapter.number}/unidade/${unit.number}/licao/${lessonNumber}`;
  }
  function applyHash() {
    const hash = window.location.hash;
    const m = hash.match(/^#\/secao\/(\d+)\/unidade\/(\d+)\/licao\/(\d+)$/);
    if (m) {
      const chapter = CHAPTERS.find((c) => c.number === Number(m[1]));
      const unit = chapter?.units.find((u) => u.number === Number(m[2]));
      const lesson = unit?.lessons[Number(m[3]) - 1];
      if (unit && lesson) {
        setSelectedChapterId(chapter.id);
        setSelection({ unit, lesson });
        setShowWelcome(false);
        return;
      }
    }
    const tab = FOOTER_TABS.find((t) => hash === `#/${t.id}`);
    if (tab) {
      setSelection(null);
      setActiveTabId(tab.id);
    } else if (!hash || hash === '#/') {
      setSelection(null);
    }
  }
  useEffect(() => {
    applyHash();
    window.addEventListener('hashchange', applyHash);
    return () => window.removeEventListener('hashchange', applyHash);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    const target = selection ? hashForSelection(selection) : `#/${activeTabId}`;
    if (window.location.hash !== target) window.history.pushState(null, '', target);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selection, activeTabId]);

  if (loading || !progress) {
    return (
      <div className="app-loading">
        <div className="spinner" />
        <p>Carregando seu progresso...</p>
      </div>
    );
  }

  const chapterId = selectedChapterId || pickDefaultChapterId(progress);

  // Próxima lição na sequência: mesma unidade, senão a primeira da próxima
  // unidade/capítulo. Null quando é a última lição de tudo.
  function findNextSelection({ unit, lesson }) {
    const flat = CHAPTERS.flatMap((chapter) =>
      chapter.units.flatMap((u) => u.lessons.map((l) => ({ unit: u, lesson: l })))
    );
    const idx = flat.findIndex((item) => item.lesson.id === lesson.id && item.unit.id === unit.id);
    return idx >= 0 && idx < flat.length - 1 ? flat[idx + 1] : null;
  }
  const nextSelection = selection ? findNextSelection(selection) : null;

  const appState = { progress, syncStatus };
  const actions = {
    onOpenSync: () => setSyncOpen(true),
    onOpenStreak: () => setStreakOpen(true),
    onOpenXp: () => setXpOpen(true),
    onOpenChapters: () => setChaptersOpen(true),
  };
  const ActiveTab = FOOTER_TABS.find((t) => t.id === activeTabId) || FOOTER_TABS[0];

  return (
    <div className="app-shell">
      <Header appState={appState} actions={actions} />

      <main className="app-main">
        {showWelcome && progress.completedLessons.length === 0 ? (
          <Welcome
            onStart={() => {
              localStorage.setItem('psql-quest-welcome-visto', '1');
              setShowWelcome(false);
            }}
          />
        ) : selection ? (
          <LessonView
            key={selection.lesson.id}
            unit={selection.unit}
            lesson={selection.lesson}
            onBack={() => setSelection(null)}
            onComplete={completeLesson}
            completeExercise={completeExercise}
            onNextLesson={nextSelection ? () => setSelection(nextSelection) : null}
          />
        ) : (
          <ActiveTab.Screen
            progress={progress}
            onSelectLesson={(unit, lesson) => setSelection({ unit, lesson })}
            chapterId={chapterId}
          />
        )}
      </main>

      {!selection && <FooterNav activeId={activeTabId} onChange={setActiveTabId} />}

      <SyncPanel open={syncOpen} onClose={() => setSyncOpen(false)} syncStatus={syncStatus} linkPin={linkPin} />
      <StreakDetailPanel open={streakOpen} onClose={() => setStreakOpen(false)} progress={progress} />
      <XpDetailPanel open={xpOpen} onClose={() => setXpOpen(false)} progress={progress} />
      <ChapterSwitcherPanel
        open={chaptersOpen}
        onClose={() => setChaptersOpen(false)}
        progress={progress}
        selectedChapterId={chapterId}
        onSelectChapter={setSelectedChapterId}
      />
    </div>
  );
}
