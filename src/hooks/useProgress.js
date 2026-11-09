import { useCallback, useEffect, useState } from 'react';
import { loadProgress, markExerciseComplete, markLessonComplete, resetAllProgress } from '../progress/store.js';

export function useProgress() {
  const [progress, setProgress] = useState(null);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    const p = await loadProgress();
    setProgress(p);
    return p;
  }, []);

  useEffect(() => {
    refresh().finally(() => setLoading(false));
  }, [refresh]);

  const completeExercise = useCallback(
    async (lessonId, exerciseId) => {
      const p = await markExerciseComplete(lessonId, exerciseId);
      setProgress(p);
      return p;
    },
    []
  );

  const completeLesson = useCallback(async (lessonId) => {
    const p = await markLessonComplete(lessonId);
    setProgress(p);
    return p;
  }, []);

  const reset = useCallback(async () => {
    const p = await resetAllProgress();
    setProgress(p);
    return p;
  }, []);

  return { progress, loading, completeExercise, completeLesson, reset };
}
