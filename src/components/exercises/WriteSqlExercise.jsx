import { useState } from 'react';
import './Exercise.css';
import { CheckCircle2, XCircle, Lightbulb, Play } from 'lucide-react';
import SqlEditor from '../SqlEditor.jsx';
import ResultsTable from '../ResultsTable.jsx';
import { runStudentQuery, runReferenceQuery, resetDemoData, runSetupSql } from '../../database/db.js';
import { compareResults } from '../../database/validator.js';

// Exercícios que alteram dados (INSERT/UPDATE/DELETE/CREATE TABLE) têm
// exercise.mutates = true e exercise.verifyQuery: comparamos o ESTADO
// resultante (via verifyQuery) em vez do retorno direto do comando.
//
// Exercícios que devem ser RECUSADOS pelo banco (violar uma FOREIGN KEY,
// rodar sem permissão) têm exercise.expectFailure = true e
// exercise.expectedErrorPattern (uma RegExp): o exercício só é considerado
// certo se a consulta do aluno falhar E o erro real do Postgres bater com
// esse padrão — não basta falhar por qualquer motivo.
//
// onAttempt(wasCorrect) é chamado toda vez que o aluno verifica uma
// resposta — certa ou errada — pra alimentar a taxa de acerto nas
// Estatísticas. onCorrect() continua separado: só dispara quando acerta,
// porque é ele que soma XP e libera a próxima lição.
//
// Boa prática de terminal: exigimos o ";" no final, mesmo o PGlite não
// precisando dele pra rodar uma consulta só. No psql de verdade, esquecer
// o ";" faz o terminal ficar esperando o resto do comando, sem rodar nada
// — um dos tropeços mais comuns de quem está começando. Essa checagem
// roda ANTES de gastar uma consulta real no banco.
export default function WriteSqlExercise({ exercise, onCorrect, onAttempt }) {
  const [sql, setSql] = useState('');
  const [result, setResult] = useState(null); // { columns, rows, error }
  const [status, setStatus] = useState('idle'); // idle | correct | incorrect
  const [feedback, setFeedback] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [checking, setChecking] = useState(false);

  function markCorrect() {
    setStatus('correct');
    onAttempt?.(true);
    onCorrect();
  }

  function markIncorrect() {
    setStatus('incorrect');
    onAttempt?.(false);
  }

  async function handleCheck() {
    const trimmed = sql.trim();
    if (!trimmed) return;

    // Ponto e vírgula final é opcional no PostgreSQL — não reprova por isso.

    setChecking(true);

    if (exercise.expectFailure) {
      await resetDemoData();
      if (exercise.setupSql) await runSetupSql(exercise.setupSql);
      const studentExec = await runStudentQuery(sql);
      await resetDemoData(); // sempre limpa, dê certo ou errado

      if (studentExec.ok) {
        setResult(studentExec);
        markIncorrect();
        setFeedback('Essa consulta deveria ter sido RECUSADA pelo banco, mas ela rodou sem erro. Revise o que deveria impedir isso.');
      } else if (exercise.expectedErrorPattern.test(studentExec.error)) {
        setResult(studentExec);
        setFeedback('Recusado pelo banco, exatamente como esperado!');
        markCorrect();
      } else {
        setResult(studentExec);
        markIncorrect();
        setFeedback(`Deu erro, mas não pelo motivo esperado: "${studentExec.error}". Revise sua consulta.`);
      }
      setChecking(false);
      return;
    }

    if (exercise.mutates) {
      await resetDemoData();
      if (exercise.setupSql) await runSetupSql(exercise.setupSql); // ex: cria a tabela que o exercício vai ALTER
      const studentExec = await runStudentQuery(sql);
      if (!studentExec.ok) {
        setResult(studentExec);
        markIncorrect();
        setFeedback(studentExec.error);
        setChecking(false);
        return;
      }
      const studentState = await runReferenceQuery(exercise.verifyQuery);
      setResult(studentState);

      await resetDemoData();
      if (exercise.setupSql) await runSetupSql(exercise.setupSql);
      await runReferenceQuery(exercise.referenceSql);
      const referenceState = await runReferenceQuery(exercise.verifyQuery);

      const comparison = compareResults(studentState.rows, referenceState.rows, exercise.verifyQuery);
      await resetDemoData(); // limpa antes do próximo exercício

      if (comparison.match) {
        setFeedback('A tabela ficou exatamente como esperado!');
        markCorrect();
      } else {
        markIncorrect();
        setFeedback(comparison.reason);
      }
      setChecking(false);
      return;
    }

    // setupSql também vale pra SELECT comum (ex.: tabela JSONB criada
    // só pro exercício) — roda antes do aluno e antes da referência.
    if (exercise.setupSql) {
      await resetDemoData();
      await runSetupSql(exercise.setupSql);
    }
    const studentResult = await runStudentQuery(sql);
    if (!studentResult.ok) {
      setResult(studentResult);
      markIncorrect();
      setFeedback(studentResult.error);
      setChecking(false);
      return;
    }
    setResult(studentResult);
    if (exercise.setupSql) {
      await resetDemoData();
      await runSetupSql(exercise.setupSql);
    }
    const referenceResult = await runReferenceQuery(exercise.referenceSql);
    const comparison = compareResults(studentResult.rows, referenceResult.rows, exercise.referenceSql);
    if (comparison.match) {
      setFeedback('Resultado correto!');
      markCorrect();
    } else {
      markIncorrect();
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
