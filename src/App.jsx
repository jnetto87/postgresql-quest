import { useState } from 'react';
import Trilha from './components/Trilha.jsx';
import LessonView from './components/LessonView.jsx';
import XPBar from './components/XPBar.jsx';
import { useProgress } from './hooks/useProgress.js';

export default function App() {
  const { progress, loading, completeExercise, completeLesson } = useProgress();
  const [selection, setSelection] = useState(null); // { unit, lesson } | null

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
      <XPBar xp={progress.xp} />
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
          <Trilha progress={progress} onSelectLesson={(unit, lesson) => setSelection({ unit, lesson })} />
        )}
      </main>
    </div>
  );
}
