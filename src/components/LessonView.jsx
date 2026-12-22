import { useEffect, useState } from 'react';
import './LessonView.css';
import { ArrowLeft, ArrowRight, PartyPopper } from 'lucide-react';
import ResultsTable from './ResultsTable.jsx';
import WriteSqlExercise from './exercises/WriteSqlExercise.jsx';
import FillBlankExercise from './exercises/FillBlankExercise.jsx';
import FindErrorExercise from './exercises/FindErrorExercise.jsx';
import { resetDemoData, runReferenceQuery } from '../database/db.js';
// setupSql opcional no exemplo: roda antes do SELECT de demonstração,
// pra mostrar o efeito de um INSERT/UPDATE/DELETE/CREATE TABLE.

const EXERCISE_COMPONENTS = {
  write_sql: WriteSqlExercise,
  fill_blank: FillBlankExercise,
  find_error: FindErrorExercise,
};

export default function LessonView({ unit, lesson, onBack, onComplete, completeExercise, onNextLesson }) {
  const [step, setStep] = useState('intro'); // 'intro' | exercise index | 'done'
  const [exampleResult, setExampleResult] = useState(null);
  const [loadingDb, setLoadingDb] = useState(true);

  useEffect(() => {
    window.scrollTo({ top: 0 });
    let cancelled = false;
    setLoadingDb(true);
    resetDemoData().then(async () => {
      if (lesson.example.setupSql) {
        await runReferenceQuery(lesson.example.setupSql);
      }
      const res = await runReferenceQuery(lesson.example.sql);
      if (!cancelled) {
        setExampleResult(res);
        setLoadingDb(false);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [lesson.id]);

  const exercises = lesson.exercises;
  const currentIndex = typeof step === 'number' ? step : -1;

  function handleExerciseCorrect(exerciseId) {
    completeExercise(lesson.id, exerciseId);
  }

  function goNext() {
    if (step === 'intro') {
      setStep(0);
    } else if (currentIndex < exercises.length - 1) {
      setStep(currentIndex + 1);
    } else {
      onComplete(lesson.id);
      setStep('done');
    }
  }

  // Progresso honesto: conta só exercícios já concluídos, não o atual.
  const progressPct =
    step === 'intro' ? 0 : step === 'done' ? 100 : Math.round((currentIndex / exercises.length) * 100);
  const lessonNumber = unit.lessons.findIndex((l) => l.id === lesson.id) + 1;

  return (
    <div className="lesson-view">
      <div className="lesson-topbar">
        <button className="icon-btn" onClick={onBack} aria-label="Voltar">
          <ArrowLeft size={20} />
        </button>
        <div className="lesson-progress-track">
          <div className="lesson-progress-fill" style={{ width: `${progressPct}%` }} />
        </div>
      </div>

      <div className="lesson-content">
        {step === 'intro' && (
          <div className="lesson-intro">
            <div className="unit-tag">
              Unidade {unit.number} · Lição {lessonNumber} de {unit.lessons.length}
            </div>
            <h2>{lesson.title}</h2>
            <p className="lesson-intro-text">{lesson.intro}</p>

            <div className="example-box">
              <div className="example-label">Exemplo</div>
              <pre className="example-sql">{lesson.example.sql}</pre>
              <p className="example-caption">{lesson.example.caption}</p>
              {!loadingDb && exampleResult && (
                <ResultsTable columns={exampleResult.columns} rows={exampleResult.rows} error={exampleResult.error} />
              )}
            </div>

            <button className="btn btn-primary btn-block" onClick={goNext}>
              Começar exercícios <ArrowRight size={16} />
            </button>
          </div>
        )}

        {currentIndex >= 0 && step !== 'done' && (
          <ExerciseStep
            key={exercises[currentIndex].id}
            exercise={exercises[currentIndex]}
            index={currentIndex}
            total={exercises.length}
            onCorrect={() => handleExerciseCorrect(exercises[currentIndex].id)}
            onNext={goNext}
          />
        )}

        {step === 'done' && (
          <div className="lesson-done">
            <PartyPopper size={48} />
            <h2>Lição concluída!</h2>
            <p>Você mandou bem em "{lesson.title}". +15 XP de bônus.</p>
            {onNextLesson ? (
              <>
                <button className="btn btn-primary btn-block" onClick={onNextLesson}>
                  Próxima lição <ArrowRight size={16} />
                </button>
                <button className="btn btn-block" onClick={onBack} style={{ marginTop: 10 }}>
                  Voltar para a trilha
                </button>
              </>
            ) : (
              <button className="btn btn-primary btn-block" onClick={onBack}>
                Voltar para a trilha
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function ExerciseStep({ exercise, index, total, onCorrect, onNext }) {
  const [answered, setAnswered] = useState(false);
  const Component = EXERCISE_COMPONENTS[exercise.type];

  function handleCorrect() {
    setAnswered(true);
    onCorrect();
  }

  return (
    <div>
      <div className="exercise-counter">
        Exercício {index + 1} de {total}
      </div>
      <Component exercise={exercise} onCorrect={handleCorrect} />
      {answered && (
        <button className="btn btn-primary btn-block" onClick={onNext} style={{ marginTop: 16 }}>
          Continuar <ArrowRight size={16} />
        </button>
      )}
    </div>
  );
}
