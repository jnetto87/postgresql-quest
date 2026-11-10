import { useCallback, useEffect, useRef, useState } from 'react';
import { loadProgress, saveProgress, markExerciseComplete, markLessonComplete, resetAllProgress } from '../progress/store.js';
import { getSavedPin, pullCloudProgress, pushCloudProgress, pickNewer, isCloudConfigured } from '../sync/cloudSync.js';

export function useProgress() {
  const [progress, setProgress] = useState(null);
  const [loading, setLoading] = useState(true);
  const [syncStatus, setSyncStatus] = useState('idle'); // idle | syncing | synced | error
  const pinRef = useRef(getSavedPin());

  const pushIfLinked = useCallback(async (p) => {
    const pin = pinRef.current;
    if (!pin || !isCloudConfigured()) return;
    setSyncStatus('syncing');
    const res = await pushCloudProgress(pin, p);
    setSyncStatus(res.ok ? 'synced' : 'error');
  }, []);

  const refresh = useCallback(async () => {
    const p = await loadProgress();
    setProgress(p);
    return p;
  }, []);

  useEffect(() => {
    (async () => {
      const local = await loadProgress();
      const pin = pinRef.current;

      if (pin && isCloudConfigured()) {
        setSyncStatus('syncing');
        const cloud = await pullCloudProgress(pin);
        const winner = pickNewer(local, cloud);
        const saved = await saveProgress(winner, false); // já tem updatedAt próprio
        setProgress(saved);
        setSyncStatus('synced');
        // garante que a nuvem também fique com a versão vencedora
        pushCloudProgress(pin, saved);
      } else {
        setProgress(local);
      }
      setLoading(false);
    })();
  }, []);

  const completeExercise = useCallback(
    async (lessonId, exerciseId) => {
      const p = await markExerciseComplete(lessonId, exerciseId);
      setProgress(p);
      pushIfLinked(p);
      return p;
    },
    [pushIfLinked]
  );

  const completeLesson = useCallback(
    async (lessonId) => {
      const p = await markLessonComplete(lessonId);
      setProgress(p);
      pushIfLinked(p);
      return p;
    },
    [pushIfLinked]
  );

  const reset = useCallback(async () => {
    const p = await resetAllProgress();
    setProgress(p);
    pushIfLinked(p);
    return p;
  }, [pushIfLinked]);

  /**
   * Chamado pelo painel de sincronização quando o PIN muda (vincular,
   * trocar ou desvincular). Faz o pull/merge imediatamente.
   */
  const linkPin = useCallback(
    async (pin) => {
      pinRef.current = pin;
      if (!pin) {
        setSyncStatus('idle');
        return progress;
      }
      setSyncStatus('syncing');
      const local = await loadProgress();
      const cloud = await pullCloudProgress(pin);
      const winner = pickNewer(local, cloud);
      const saved = await saveProgress(winner, false);
      setProgress(saved);
      await pushCloudProgress(pin, saved);
      setSyncStatus('synced');
      return saved;
    },
    [progress]
  );

  return { progress, loading, completeExercise, completeLesson, reset, refresh, syncStatus, linkPin };
}
