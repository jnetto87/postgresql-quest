import { useState } from 'react';
import './Exercise.css';
import { CheckCircle2, XCircle, Lightbulb, Play } from 'lucide-react';
import SqlEditor from '../SqlEditor.jsx';
import ResultsTable from '../ResultsTable.jsx';
import { runStudentQuery, runReferenceQuery, resetDemoData } from '../../database/db.js';
import { compareResults } from '../../database/validator.js';

// Exercícios que alteram dados (INSERT/UPDATE/DELETE/CREATE TABLE) têm
// exercise.mutates = true e exercise.verifyQuery: comparamos o ESTADO
// resultante (via verifyQuery) em vez do retorno direto do comando.
export default function WriteSqlExercise({ exercise, onCorrect }) {
  const [sql, setSql] = useState('');
  const [result, setResult] = useState(null); // { columns, rows, error }
  const [status, setStatus] = useState('idle'); // idle | correct | incorrect
  const [feedback, setFeedback] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [checking, setChecking] = useState(false);

  async function handleCheck() {
    if (!sql.trim()) return;
    setChecking(true);

    if (exercise.mutates) {
      await resetDemoData();
      const studentExec = await runStudentQuery(sql);
      if (!studentExec.ok) {
        setResult(studentExec);
        setStatus('incorrect');
        setFeedback(studentExec.error);
        setChecking(false);
        return;
      }
      const studentState = await runReferenceQuery(exercise.verifyQuery);
      setResult(studentState);

      await resetDemoData();
      await runReferenceQuery(exercise.referenceSql);
      const referenceState = await runReferenceQuery(exercise.verifyQuery);

      const comparison = compareResults(studentState.rows, referenceState.rows, exercise.verifyQuery);
      await resetDemoData(); // limpa antes do próximo exercício

      if (comparison.match) {
        setStatus('correct');
        setFeedback('A tabela ficou exatamente como esperado!');
        onCorrect();
      } else {
        setStatus('incorrect');
        setFeedback(comparison.reason);
      }
      setChecking(false);
      return;
    }

    const studentResult = await runStudentQuery(sql);
    if (!studentResult.ok) {
      setResult(studentResult);
      setStatus('incorrect');
      setFeedback(studentResult.error);
      setChecking(false);
      return;
    }
    setResult(studentResult);
    const referenceResult = await runReferenceQuery(exercise.referenceSql);
    const comparison = compareResults(studentResult.rows, referenceResult.rows, exercise.referenceSql);
    if (comparison.match) {
      setStatus('correct');
      setFeedback('Resultado correto!');
      onCorrect();
    } else {
      setStatus('incorrect');
      setFeedback(comparison.reason);
    }
    setChecking(false);
  }

  return (
    <div className="exercise-card">
      <div className="exercise-type-tag">Escreva o SQL</div>
      <p className="exercise-prompt">{exercise.prompt}</p>

      <SqlEditor value={sql} onChange={setSql} disabled={status === 'correct'} />

      <div className="exercise-actions">
        <button className="btn btn-primary" onClick={handleCheck} disabled={checking || status === 'correct' || !sql.trim()}>
          <Play size={16} /> Executar e verificar
        </button>
        {!showHint && status !== 'correct' && (
          <button className="btn btn-ghost" onClick={() => setShowHint(true)}>
            <Lightbulb size={16} /> Dica
          </button>
        )}
      </div>

      {showHint && status !== 'correct' && <div className="hint-box">💡 {exercise.hint}</div>}

      {exercise.mutates && result && (
        <div className="example-label" style={{ marginTop: 8 }}>
          Estado da tabela depois do seu comando
        </div>
      )}
      {result && <ResultsTable columns={result.columns} rows={result.rows} error={result.error} />}

      {status === 'correct' && (
        <div className="feedback feedback-correct">
          <CheckCircle2 size={18} /> {feedback}
          <p className="explanation">{exercise.explanation}</p>
        </div>
      )}
      {status === 'incorrect' && (
        <div className="feedback feedback-incorrect">
          <XCircle size={18} /> {feedback}
        </div>
      )}
    </div>
  );
}
