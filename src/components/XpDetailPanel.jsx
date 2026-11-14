import { Zap, X } from 'lucide-react';
import { UNITS, getAllLessonsFlat } from '../curriculum/units.js';
import './XpDetailPanel.css';

const MILESTONE_STEP = 100;

export default function XpDetailPanel({ open, onClose, progress }) {
  if (!open) return null;

  const totalLessons = getAllLessonsFlat().length;
  const completedLessonsCount = progress.completedLessons.length;
  const totalExercises = UNITS.reduce((sum, u) => sum + u.lessons.reduce((s, l) => s + l.exercises.length, 0), 0);
  const completedExercisesCount = Object.values(progress.completedExercises).reduce((sum, arr) => sum + arr.length, 0);

  const currentMilestone = Math.floor(progress.xp / MILESTONE_STEP) * MILESTONE_STEP;
  const nextMilestone = currentMilestone + MILESTONE_STEP;
  const progressToNext = ((progress.xp - currentMilestone) / MILESTONE_STEP) * 100;

  return (
    <div className="xp-detail-overlay" onClick={onClose}>
      <div className="xp-detail-panel" onClick={(e) => e.stopPropagation()}>
        <div className="xp-detail-header">
          <h3>Seu XP</h3>
          <button className="icon-btn" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <div className="xp-total-display">
          <Zap size={36} />
          <span className="xp-total-number">{progress.xp}</span>
          <span className="xp-total-label">XP acumulado</span>
        </div>

        <div className="xp-milestone-track">
          <div className="xp-milestone-fill" style={{ width: `${progressToNext}%` }} />
        </div>
        <p className="xp-milestone-text">
          {progress.xp} / {nextMilestone} XP até o próximo marco
        </p>

        <div className="xp-breakdown">
          <div className="xp-breakdown-row">
            <span>Lições concluídas</span>
            <strong>
              {completedLessonsCount}/{totalLessons}
            </strong>
          </div>
          <div className="xp-breakdown-row">
            <span>Exercícios concluídos</span>
            <strong>
              {completedExercisesCount}/{totalExercises}
            </strong>
          </div>
        </div>
      </div>
    </div>
  );
}
