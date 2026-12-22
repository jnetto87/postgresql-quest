import { useEffect, useRef } from 'react';
import { CheckCircle2, Lock, PlayCircle } from 'lucide-react';
import { getAllLessonsFlat } from '../curriculum/units.js';
import './Trilha.css';

// Mostra UM capítulo por vez (o selecionado no seletor de capítulo do
// cabeçalho) — o bloqueio sequencial continua global entre capítulos,
// só a exibição é filtrada.
export default function Trilha({ progress, onSelectLesson, chapter }) {
  const flat = getAllLessonsFlat(); // ordem global, cruzando todos os capítulos
  const completed = new Set(progress.completedLessons);
  const flatIndexByLessonId = new Map(flat.map((entry, i) => [entry.lesson.id, i]));
  const unitRefs = useRef({});

  function lessonStatus(lessonId) {
    if (completed.has(lessonId)) return 'done';
    const flatIndex = flatIndexByLessonId.get(lessonId);
    if (flatIndex === 0) return 'available';
    const prevLessonId = flat[flatIndex - 1].lesson.id;
    return completed.has(prevLessonId) ? 'available' : 'locked';
  }

  // Unidade atual: a primeira com alguma lição ainda não concluída —
  // ou a última unidade, se o capítulo inteiro já estiver terminado.
  const currentUnit =
    chapter.units.find((unit) => !unit.lessons.every((l) => completed.has(l.id))) || chapter.units[chapter.units.length - 1];

  useEffect(() => {
    const el = unitRefs.current[currentUnit?.id];
    if (el) {
      el.scrollIntoView({ block: 'start' });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chapter.id]);

  return (
    <div className="trilha" style={{ '--secao-cor': `var(--secao-${chapter.number}, var(--accent))` }}>
      <div className="chapter-heading">
        <span className="chapter-number">Seção {chapter.number}</span>
        <h2>{chapter.title}</h2>
      </div>

      {chapter.units.map((unit) => {
        const unitLessons = unit.lessons.map((lesson) => ({ lesson, status: lessonStatus(lesson.id) }));
        const doneCount = unitLessons.filter((l) => l.status === 'done').length;

        return (
          <section key={unit.id} ref={(el) => (unitRefs.current[unit.id] = el)} className="unit-block">
            <div className="unit-header">
              <div className="unit-number">Unidade {unit.number}</div>
              <h3>{unit.title}</h3>
              <p className="unit-description">{unit.description}</p>
              <div className="unit-progress-text">
                {doneCount}/{unitLessons.length} lições concluídas
              </div>
            </div>

            <div className="lesson-nodes">
              {unitLessons.map(({ lesson, status }) => (
                <button
                  key={lesson.id}
                  className={`lesson-node lesson-node-${status}`}
                  disabled={status === 'locked'}
                  onClick={() => onSelectLesson(unit, lesson)}
                >
                  <span className="lesson-node-icon">
                    {status === 'done' && <CheckCircle2 size={22} />}
                    {status === 'available' && <PlayCircle size={22} />}
                    {status === 'locked' && <Lock size={18} />}
                  </span>
                  <span className="lesson-node-title">{lesson.title}</span>
                </button>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}