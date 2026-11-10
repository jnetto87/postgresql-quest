import { useState } from 'react';
import Trilha from './components/Trilha.jsx';
import Praticar from './components/Praticar.jsx';
import Estatisticas from './components/Estatisticas.jsx';
import NavTabs from './components/NavTabs.jsx';
import LessonView from './components/LessonView.jsx';
import XPBar from './components/XPBar.jsx';
import SyncPanel from './components/SyncPanel.jsx';
import { useProgress } from './hooks/useProgress.js';

export default function App() {
  const { progress, loading, completeExercise, completeLesson, syncStatus, linkPin } = useProgress();
  const [tab, setTab] = useState('aprender'); // 'aprender' | 'praticar' | 'estatisticas'
  const [selection, setSelection] = useState(null); // { unit, lesson } | null
  const [syncOpen, setSyncOpen] = useState(false);

  if (loading || !progress) {
    return (
      <div className="app-loading">
        <div className="spinner" />
        <p>Carregando seu progresso...</p>
      </div>
    );
  }

  return (
    <div className="app-shell">
      <XPBar xp={progress.xp} syncStatus={syncStatus} onOpenSync={() => setSyncOpen(true)} />
      {!selection && <NavTabs active={tab} onChange={setTab} />}
      <main className="app-main">
        {selection ? (
          <LessonView
            unit={selection.unit}
            lesson={selection.lesson}
            onBack={() => setSelection(null)}
            onComplete={completeLesson}
            completeExercise={completeExercise}
          />
        ) : tab === 'aprender' ? (
          <Trilha progress={progress} onSelectLesson={(unit, lesson) => setSelection({ unit, lesson })} />
        ) : tab === 'praticar' ? (
          <Praticar progress={progress} onSelectLesson={(unit, lesson) => setSelection({ unit, lesson })} />
        ) : (
          <Estatisticas progress={progress} />
        )}
      </main>

      <SyncPanel open={syncOpen} onClose={() => setSyncOpen(false)} syncStatus={syncStatus} linkPin={linkPin} />
    </div>
  );
}
