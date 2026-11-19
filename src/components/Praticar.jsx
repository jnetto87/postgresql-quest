import { RotateCcw, Lock } from 'lucide-react';
import { CHAPTERS, getAllLessonsFlat } from '../curriculum/units.js';
import './Trilha.css';

export default function Praticar({ progress, onSelectLesson }) {
  const flat = getAllLessonsFlat();
  const completed = new Set(progress.completedLessons);

  function isUnlocked(lessonId, flatIndex) {
    if (completed.has(lessonId)) return true;
    if (flatIndex === 0) return true;
    const prevLessonId = flat[flatIndex - 1].lesson.id;
    return completed.has(prevLessonId);
  }

  let flatIndex = -1;
  const practiceableChapters = CHAPTERS.map((chapter) => {
    const units = chapter.units
      .map((unit) => {
        const lessons = unit.lessons.map((lesson) => {
          flatIndex += 1;
          return { lesson, unlocked: isUnlocked(lesson.id, flatIndex) };
        });
        return { unit, lessons };
      })
      .filter((u) => u.lessons.some((l) => l.unlocked));
    return { chapter, units };
  }).filter((c) => c.units.length > 0);

  if (practiceableChapters.length === 0) {
    return (
      <div className="praticar">
        <h2 className="screen-title">Praticar</h2>
        <p className="empty-state">Complete a primeira lição na aba Aprender pra desbloquear a prática livre.</p>
      </div>
    );
  }

  return (
    <div className="praticar">
      <h2 className="screen-title">Praticar</h2>
      <p className="screen-subtitle">
        Refaça qualquer lição já desbloqueada, sem pressa. Isso não muda sua posição na trilha.
      </p>

      {practiceableChapters.map(({ chapter, units }) => (
        <section key={chapter.id} className="chapter-block">
          <div className="chapter-heading">
            <span className="chapter-number">Seção {chapter.number}</span>
            <h2>{chapter.title}</h2>
          </div>

          {units.map(({ unit, lessons }) => (
            <section key={unit.id} className="unit-block">
              <div className="unit-header">
                <div className="unit-number">Unidade {unit.number}</div>
                <h3>{unit.title}</h3>
              </div>
              <div className="lesson-nodes">
                {lessons
                  .filter((l) => l.unlocked)
                  .map(({ lesson }) => (
                    <button key={lesson.id} className="lesson-node lesson-node-available" onClick={() => onSelectLesson(unit, lesson)}>
                      <span className="lesson-node-icon">
                        <RotateCcw size={20} />
                      </span>
                      <span className="lesson-node-title">{lesson.title}</span>
                    </button>
                  ))}
              </div>
            </section>
          ))}
        </section>
      ))}
    </div>
  );
}
