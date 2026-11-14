import { Flame, X } from 'lucide-react';
import { getRecentDays } from '../progress/streak.js';
import './StreakDetailPanel.css';

export default function StreakDetailPanel({ open, onClose, progress }) {
  if (!open) return null;

  const days = getRecentDays(progress, 7);
  const streak = progress.streakCount || 0;
  const studiedToday = days[days.length - 1].studied;

  return (
    <div className="streak-overlay" onClick={onClose}>
      <div className="streak-panel" onClick={(e) => e.stopPropagation()}>
        <div className="streak-panel-header">
          <h3>Sequência de estudos</h3>
          <button className="icon-btn" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <div className="streak-count-display">
          <Flame size={40} />
          <span className="streak-count-number">{streak}</span>
          <span className="streak-count-label">{streak === 1 ? 'dia seguido' : 'dias seguidos'}</span>
        </div>

        <div className="streak-week-row">
          {days.map((day) => (
            <div key={day.key} className={`streak-day ${day.studied ? 'streak-day-done' : ''}`}>
              <span className="streak-day-weekday">{day.weekday}</span>
              <div className="streak-day-circle">{day.studied && <Flame size={14} />}</div>
            </div>
          ))}
        </div>

        <p className="streak-message">
          {studiedToday
            ? 'Você já estudou hoje — sequência garantida!'
            : streak > 0
              ? 'Complete um exercício hoje pra manter sua sequência viva.'
              : 'Complete um exercício pra começar uma sequência nova.'}
        </p>
      </div>
    </div>
  );
}
