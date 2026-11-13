import { useState } from 'react';
import './Exercise.css';
import { CheckCircle2, XCircle, Lightbulb } from 'lucide-react';

export default function FindErrorExercise({ exercise, onCorrect }) {
  const [selected, setSelected] = useState(null);
  const [status, setStatus] = useState('idle');
  const [showHint, setShowHint] = useState(false);

  function handleSelect(optionId) {
    if (status === 'correct') return;
    setSelected(optionId);
    if (optionId === exercise.correctOptionId) {
      setStatus('correct');
      onCorrect();
    } else {
      setStatus('incorrect');
    }
  }

  return (
    <div className="exercise-card">
      <div className="exercise-type-tag">Encontre o erro</div>
      <p className="exercise-prompt">Essa consulta tem um problema. Qual é?</p>
      <pre className="buggy-query">{exercise.buggyQuery}</pre>

      <div className="options-list">
        {exercise.options.map((opt) => {
          const isSelected = selected === opt.id;
          const isCorrectOpt = opt.id === exercise.correctOptionId;
          let cls = 'option-btn';
          if (status === 'correct' && isCorrectOpt) cls += ' option-correct';
          else if (isSelected && status === 'incorrect') cls += ' option-wrong';
          return (
            <button key={opt.id} className={cls} onClick={() => handleSelect(opt.id)} disabled={status === 'correct'}>
              {opt.text}
            </button>
          );
        })}
      </div>

      {!showHint && status !== 'correct' && (
        <button className="btn btn-ghost" onClick={() => setShowHint(true)}>
          <Lightbulb size={16} /> Dica
        </button>
      )}
      {showHint && status !== 'correct' && <div className="hint-box">💡 {exercise.hint}</div>}

      {status === 'correct' && (
        <div className="feedback feedback-correct">
          <CheckCircle2 size={18} /> Exato!
          <p className="explanation">{exercise.explanation}</p>
        </div>
      )}
      {status === 'incorrect' && (
        <div className="feedback feedback-incorrect">
          <XCircle size={18} /> Não é essa. Olhe de novo a consulta.
        </div>
      )}
    </div>
  );
}
