import { Zap, BookOpenCheck, ListChecks, Layers } from 'lucide-react';
import { UNITS, getAllLessonsFlat } from '../curriculum/units.js';
import './Estatisticas.css';

export default function Estatisticas({ progress }) {
  const flat = getAllLessonsFlat();
  const totalLessons = flat.length;
  const completedLessonsCount = progress.completedLessons.length;

  const totalExercises = UNITS.reduce(
    (sum, u) => sum + u.lessons.reduce((s, l) => s + l.exercises.length, 0),
    0
  );
  const completedExercisesCount = Object.values(progress.completedExercises).reduce(
    (sum, arr) => sum + arr.length,
    0
  );

  const unitsStatus = UNITS.map((unit) => {
    const done = unit.lessons.every((l) => progress.completedLessons.includes(l.id));
    const started = unit.lessons.some((l) => progress.completedLessons.includes(l.id));
    return { unit, done, started };
  });
  const unitsCompletedCount = unitsStatus.filter((u) => u.done).length;

  const cards = [
    { icon: Zap, label: 'XP acumulado', value: progress.xp, color: 'var(--accent)' },
    { icon: BookOpenCheck, label: 'Lições concluídas', value: `${completedLessonsCount}/${totalLessons}`, color: 'var(--blue)' },
    { icon: ListChecks, label: 'Exercícios concluídos', value: `${completedExercisesCount}/${totalExercises}`, color: 'var(--amber)' },
    { icon: Layers, label: 'Unidades dominadas', value: `${unitsCompletedCount}/${UNITS.length}`, color: 'var(--accent)' },
  ];

  return (
    <div className="estatisticas">
      <h2 className="screen-title">Estatísticas</h2>

      <div className="stats-grid">
        {cards.map((c) => (
          <div className="stat-card" key={c.label}>
            <c.icon size={20} color={c.color} />
            <div className="stat-value">{c.value}</div>
            <div className="stat-label">{c.label}</div>
          </div>
        ))}
      </div>

      <h3 className="section-subtitle">Progresso por unidade</h3>
      <div className="unit-progress-list">
        {unitsStatus.map(({ unit, done, started }) => {
          const doneLessons = unit.lessons.filter((l) => progress.completedLessons.includes(l.id)).length;
          return (
            <div key={unit.id} className="unit-progress-row">
              <div className="unit-progress-row-top">
                <span>
                  Unidade {unit.number} · {unit.title}
                </span>
                <span className={done ? 'badge-done' : started ? 'badge-progress' : 'badge-pending'}>
                  {done ? 'Concluída' : started ? 'Em andamento' : 'Não iniciada'}
                </span>
              </div>
              <div className="mini-progress-track">
                <div
                  className="mini-progress-fill"
                  style={{ width: `${Math.round((doneLessons / unit.lessons.length) * 100)}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
