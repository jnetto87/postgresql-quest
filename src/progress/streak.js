// LÓGICA DA SEQUÊNCIA DIÁRIA (streak), isolada do resto do progresso.
// Regra: estudar hoje mantém a sequência; estudar ontem e hoje soma 1;
// pular um dia inteiro zera e recomeça em 1.
//
// progress.streakCount e progress.lastStudyDate (ambos no store padrão)
// são os únicos campos que essa lógica lê/escreve.

function localDateKey(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/**
 * Dado o progresso atual, retorna { streakCount, lastStudyDate } atualizados
 * pra "agora". Idempotente: chamar várias vezes no mesmo dia não altera nada
 * depois da primeira chamada do dia.
 */
export function computeStreakUpdate(progress, now = new Date()) {
  const today = localDateKey(now);

  if (progress.lastStudyDate === today) {
    return { streakCount: progress.streakCount || 1, lastStudyDate: today };
  }

  const yesterday = localDateKey(new Date(now.getTime() - 24 * 60 * 60 * 1000));
  const continuing = progress.lastStudyDate === yesterday;

  return {
    streakCount: continuing ? (progress.streakCount || 0) + 1 : 1,
    lastStudyDate: today,
  };
}
