import { useState } from 'react';
import { Lock, Shield, CheckCircle2, PlayCircle } from 'lucide-react';
import { MINICOURSES } from '../curriculum/descobrir/index.js';
import { CHAPTERS } from '../curriculum/units.js';
import './Descobrir.css';

const ICONS = { Shield };

function isChapterComplete(chapterId, progress) {
  const chapter = CHAPTERS.find((c) => c.id === chapterId);
  if (!chapter) return false;
  return chapter.units.every((unit) => unit.lessons.every((l) => progress.completedLessons.includes(l.id)));
}

function isUnlocked(minicourse, progress) {
  if (!minicourse.unlock) return true;
  if (minicourse.unlock.requiresChapterId) {
    return isChapterComplete(minicourse.unlock.requiresChapterId, progress);
  }
  return true;
}

function unlockRequirementLabel(minicourse) {
  if (minicourse.unlock?.requiresChapterId) {
    const chapter = CHAPTERS.find((c) => c.id === minicourse.unlock.requiresChapterId);
    return `Desbloqueia ao terminar a Seção ${chapter?.number ?? '?'}`;
  }
  return '';
}

export default function Descobrir({ progress, onSelectLesson }) {
  const [openId, setOpenId] = useState(null);

  const opened = MINICOURSES.find((m) => m.id === openId);

  if (opened) {
    return (
      <div className="descobrir">
        <button className="btn btn-ghost" onClick={() => setOpenId(null)} style={{ marginBottom: 16 }}>
          ← Voltar aos minicursos
        </button>
        <h2 className="screen-title">{opened.title}</h2>
        <p className="screen-subtitle">{opened.description}</p>

        {opened.units.map((unit) => (
          <section key={unit.id} className="unit-block">
            <div className="unit-header">
              <div className="unit-number">Unidade {unit.number}</div>
              <h3>{unit.title}</h3>
              <p className="unit-description">{unit.description}</p>
            </div>
            <div className="lesson-nodes">
              {unit.lessons.map((lesson) => {
                const done = progress.completedLessons.includes(lesson.id);
                return (
                  <button key={lesson.id} className="lesson-node lesson-node-available" onClick={() => onSelectLesson(unit, lesson)}>
                    <span className="lesson-node-icon">{done ? <CheckCircle2 size={22} /> : <PlayCircle size={22} />}</span>
                    <span className="lesson-node-title">{lesson.title}</span>
                  </button>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    );
  }

  return (
    <div className="descobrir">
      <h2 className="screen-title">Descobrir</h2>
      <p className="screen-subtitle">Minicursos temáticos que destravam conforme você avança.</p>

      <div className="minicourse-list">
        {MINICOURSES.map((m) => {
          const unlocked = isUnlocked(m, progress);
          const Icon = ICONS[m.icon] || Shield;
          return (
            <button
              key={m.id}
              className={`minicourse-card ${unlocked ? '' : 'minicourse-card-locked'}`}
              disabled={!unlocked}
              onClick={() => unlocked && setOpenId(m.id)}
            >
              <div className="minicourse-card-icon">{unlocked ? <Icon size={22} /> : <Lock size={20} />}</div>
              <div className="minicourse-card-body">
                <h4 className="minicourse-card-title">{m.title}</h4>
                <p className="minicourse-card-description">{unlocked ? m.description : unlockRequirementLabel(m)}</p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
