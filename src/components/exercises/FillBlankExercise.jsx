import { useState } from 'react';
import './Exercise.css';
import { CheckCircle2, XCircle, Lightbulb } from 'lucide-react';

export default function FillBlankExercise({ exercise, onCorrect }) {
  const [answer, setAnswer] = useState('');
  const [status, setStatus] = useState('idle');
  const [showHint, setShowHint] = useState(false);

  const [before, after] = exercise.template.split('___');

  function handleCheck() {
    const normalized = answer.trim().toUpperCase();
    const isCorrect = exercise.correctAnswers.some((a) => a.toUpperCase() === normalized);
    if (isCorrect) {
      setStatus('correct');
      onCorrect();
    } else {
      setStatus('incorrect');
    }
  }

  return (
    <div className="exercise-card">
      <div className="exercise-type-tag">Complete a lacuna</div>
      <div className="fill-blank-line">
        <code>{before}</code>
        <input
          className="blank-input"
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          disabled={status === 'correct'}
          onKeyDown={(e) => e.key === 'Enter' && handleCheck()}
        />
        <code>{after}</code>
      </div>

      <div className="exercise-actions">
        <button className="btn btn-primary" onClick={handleCheck} disabled={status === 'correct' || !answer.trim()}>
          Verificar
        </button>
        {!showHint && status !== 'correct' && (
          <button className="btn btn-ghost" onClick={() => setShowHint(true)}>
            <Lightbulb size={16} /> Dica
          </button>
        )}
      </div>

      {showHint && status !== 'correct' && <div className="hint-box">💡 {exercise.hint}</div>}

      {status === 'correct' && (
        <div className="feedback feedback-correct">
          <CheckCircle2 size={18} /> Isso aí!
          <p className="explanation">{exercise.explanation}</p>
        </div>
      )}
      {status === 'incorrect' && (
        <div className="feedback feedback-incorrect">
          <XCircle size={18} /> Ainda não é isso. Tente de novo.
        </div>
      )}
    </div>
  );
}
