import { openDB } from 'idb';
import { computeStreakUpdate } from './streak.js';

const DB_NAME = 'postgresql-quest-progress';
const STORE_NAME = 'state';
const KEY = 'progress';

const DEFAULT_PROGRESS = {
  xp: 0,
  completedLessons: [], // array de lessonId
  completedExercises: {}, // { lessonId: [exerciseId, ...] }
  streakCount: 0, // dias seguidos estudando — ver progress/streak.js
  lastStudyDate: null, // 'YYYY-MM-DD' local — ver progress/streak.js
  updatedAt: 0, // timestamp (ms) da última alteração — usado pela sincronização
};

let dbPromise = null;

function getIdb() {
  if (!dbPromise) {
    dbPromise = openDB(DB_NAME, 1, {
      upgrade(db) {
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME);
        }
      },
    });
  }
  return dbPromise;
}

export async function loadProgress() {
  const db = await getIdb();
  const saved = await db.get(STORE_NAME, KEY);
  return saved ? { ...DEFAULT_PROGRESS, ...saved } : { ...DEFAULT_PROGRESS };
}

/**
 * Salva localmente. touch=true (padrão) atualiza updatedAt — use false
 * só quando estiver gravando uma versão que já veio com seu próprio
 * timestamp (ex: vinda da nuvem), pra não fingir que mudou agora.
 */
export async function saveProgress(progress, touch = true) {
  const db = await getIdb();
  const toSave = touch ? { ...progress, updatedAt: Date.now() } : progress;
  await db.put(STORE_NAME, toSave, KEY);
  return toSave;
}

export const XP_PER_EXERCISE = 10;
export const XP_LESSON_BONUS = 15;

/**
 * Marca um exercício como concluído corretamente e soma XP (idempotente:
 * exercícios já concluídos não dão XP de novo).
 */
export async function markExerciseComplete(lessonId, exerciseId) {
  const progress = await loadProgress();
  const done = progress.completedExercises[lessonId] || [];
  if (!done.includes(exerciseId)) {
    progress.completedExercises[lessonId] = [...done, exerciseId];
    progress.xp += XP_PER_EXERCISE;
  }
  Object.assign(progress, computeStreakUpdate(progress));
  return saveProgress(progress);
}

/**
 * Marca uma lição inteira como concluída (todos os exercícios corretos)
 * e dá um bônus de XP, uma única vez.
 */
export async function markLessonComplete(lessonId) {
  const progress = await loadProgress();
  if (!progress.completedLessons.includes(lessonId)) {
    progress.completedLessons = [...progress.completedLessons, lessonId];
    progress.xp += XP_LESSON_BONUS;
  }
  return saveProgress(progress);
}

export async function resetAllProgress() {
  return saveProgress({ ...DEFAULT_PROGRESS, completedExercises: {} });
}
