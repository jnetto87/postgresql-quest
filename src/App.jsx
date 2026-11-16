// RAIZ DO APP.
// Esse arquivo só faz 3 coisas: busca o estado (useProgress), decide
// se mostra uma lição ou uma aba do rodapé, e monta a casca visual
// (Header + conteúdo + FooterNav). Lógica de cabeçalho/rodapé mora em
// src/layout/ — veja os comentários lá pra adicionar algo novo.

import { useState } from 'react';
import Header from './layout/header/Header.jsx';
import FooterNav from './layout/footer/FooterNav.jsx';
import { FOOTER_TABS } from './layout/footer/tabs/index.js';
import { CHAPTERS } from './curriculum/units.js';
import LessonView from './components/LessonView.jsx';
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

  if (loading || !progress) {
    return (
      <div className="app-loading">
        <div className="spinner" />
        <p>Carregando seu progresso...</p>
      </div>
    );
  }

  const chapterId = selectedChapterId || pickDefaultChapterId(progress);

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
        {selection ? (
          <LessonView
            unit={selection.unit}
            lesson={selection.lesson}
            onBack={() => setSelection(null)}
            onComplete={completeLesson}
            completeExercise={completeExercise}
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
