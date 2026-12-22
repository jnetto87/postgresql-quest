import { X, CheckCircle2 } from 'lucide-react';
import { CHAPTERS } from '../curriculum/units.js';
import './ChapterSwitcherPanel.css';

function chapterProgress(chapter, progress) {
  const total = chapter.units.length;
  const done = chapter.units.filter((unit) => unit.lessons.every((l) => progress.completedLessons.includes(l.id))).length;
  return { done, total, pct: total === 0 ? 0 : Math.round((done / total) * 100) };
}

export default function ChapterSwitcherPanel({ open, onClose, progress, selectedChapterId, onSelectChapter }) {
  if (!open) return null;

  return (
    <div className="chapter-overlay" onClick={onClose}>
      <div className="chapter-panel" onClick={(e) => e.stopPropagation()}>
        <div className="chapter-panel-header">
          <h3>Seções</h3>
          <button className="icon-btn" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <div className="chapter-list">
          {CHAPTERS.map((chapter) => {
            const { done, total, pct } = chapterProgress(chapter, progress);
            const isSelected = chapter.id === selectedChapterId;
            const isComplete = done === total;
            return (
              <button
                key={chapter.id}
                className={`chapter-card ${isSelected ? 'chapter-card-selected' : ''}`}
                style={{ '--secao-cor': `var(--secao-${chapter.number}, var(--accent))` }}
                onClick={() => {
                  onSelectChapter(chapter.id);
                  onClose();
                }}
              >
                <div className="chapter-card-top">
                  <span className="chapter-card-number">Seção {chapter.number}</span>
                  {isComplete && <CheckCircle2 size={18} className="chapter-card-check" />}
                </div>
                <h4 className="chapter-card-title">{chapter.title}</h4>
                <p className="chapter-card-description">{chapter.description}</p>
                {chapter.topics && (
                  <div className="chapter-card-topics">
                    {chapter.topics.map((topic) => (
                      <span key={topic} className="chapter-topic-chip">
                        {topic}
                      </span>
                    ))}
                  </div>
                )}
                <div className="chapter-card-progress-row">
                  <div className="chapter-card-progress-track">
                    <div className="chapter-card-progress-fill" style={{ width: `${pct}%` }} />
                  </div>
                  <span className="chapter-card-progress-text">
                    {done}/{total} unidades
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
