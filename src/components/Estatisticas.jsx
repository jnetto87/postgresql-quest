import { Zap, BookOpenCheck, ListChecks, Layers } from 'lucide-react';
import { UNITS, CHAPTERS, getAllLessonsFlat } from '../curriculum/units.js';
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

  const unitsCompletedCount = UNITS.filter((unit) => unit.lessons.every((l) => progress.completedLessons.includes(l.id))).length;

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

      {/* Agrupado por seção, com um cabeçalho próprio antes de cada
          bloco — sem isso, "Unidade 1" reaparecendo pra cada seção
          nova fica confuso numa lista achatada. */}
      {CHAPTERS.map((chapter) => {
        const chapterDone = chapter.units.filter((u) => u.lessons.every((l) => progress.completedLessons.includes(l.id))).length;
        return (
          <div key={chapter.id} className="stats-chapter-group">
            <div className="stats-chapter-heading">
              <span className="stats-chapter-label">
                Seção {chapter.number} · {chapter.title}
              </span>
              <span className="stats-chapter-count">
                {chapterDone}/{chapter.units.length}
              </span>
            </div>

            <div className="unit-progress-list">
              {chapter.units.map((unit) => {
                const done = unit.lessons.every((l) => progress.completedLessons.includes(l.id));
                const started = unit.lessons.some((l) => progress.completedLessons.includes(l.id));
                const doneLessons = unit.lessons.filter((l) => progress.completedLessons.includes(l.id)).length;
                return (
                  <div key={unit.id} className="unit-progress-row">
                    <div className="unit-progress-row-top">
                      <span>
                        Unidade {unit.number}: {unit.title}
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
      })}
    </div>
  );
}
