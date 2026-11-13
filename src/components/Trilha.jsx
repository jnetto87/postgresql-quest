import { CheckCircle2, Lock, PlayCircle } from 'lucide-react';
import { UNITS, getAllLessonsFlat } from '../curriculum/units.js';
import './Trilha.css';

export default function Trilha({ progress, onSelectLesson }) {
  const flat = getAllLessonsFlat();
  const completed = new Set(progress.completedLessons);

  function lessonStatus(lessonId, flatIndex) {
    if (completed.has(lessonId)) return 'done';
    if (flatIndex === 0) return 'available';
    const prevLessonId = flat[flatIndex - 1].lesson.id;
    return completed.has(prevLessonId) ? 'available' : 'locked';
  }

  let flatIndex = -1;

  return (
    <div className="trilha">
      {UNITS.map((unit) => {
        const unitLessons = unit.lessons.map((lesson) => {
          flatIndex += 1;
          return { lesson, status: lessonStatus(lesson.id, flatIndex) };
        });
        const doneCount = unitLessons.filter((l) => l.status === 'done').length;

        return (
          <section key={unit.id} className="unit-block">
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
