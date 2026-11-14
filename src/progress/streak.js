// LÓGICA DA SEQUÊNCIA DIÁRIA (streak), isolada do resto do progresso.
// Regra: estudar hoje mantém a sequência; estudar ontem e hoje soma 1;
// pular um dia inteiro zera e recomeça em 1.
//
// progress.streakCount, progress.lastStudyDate e progress.studyDates
// (todos no store padrão) são os únicos campos que essa lógica lê/escreve.
// studyDates guarda os últimos dias estudados (strings 'YYYY-MM-DD'),
// usado pelo calendário do painel de sequência — capado em 30 entradas
// pra nunca crescer sem limite.

const MAX_STUDY_DATES = 30;

export function localDateKey(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/**
 * Dado o progresso atual, retorna { streakCount, lastStudyDate, studyDates }
 * atualizados pra "agora". Idempotente: chamar várias vezes no mesmo dia
 * não altera nada depois da primeira chamada do dia.
 */
export function computeStreakUpdate(progress, now = new Date()) {
  const today = localDateKey(now);
  const existingDates = progress.studyDates || [];

  if (progress.lastStudyDate === today) {
    return {
      streakCount: progress.streakCount || 1,
      lastStudyDate: today,
      studyDates: existingDates.includes(today) ? existingDates : [...existingDates, today].slice(-MAX_STUDY_DATES),
    };
  }

  const yesterday = localDateKey(new Date(now.getTime() - 24 * 60 * 60 * 1000));
  const continuing = progress.lastStudyDate === yesterday;

  return {
    streakCount: continuing ? (progress.streakCount || 0) + 1 : 1,
    lastStudyDate: today,
    studyDates: [...existingDates, today].slice(-MAX_STUDY_DATES),
  };
}

/**
 * Retorna os últimos `days` dias (hoje incluso, mais antigo primeiro),
 * cada um marcado como estudado ou não — pronto pro calendário do painel.
 */
export function getRecentDays(progress, days = 7, now = new Date()) {
  const studied = new Set(progress.studyDates || []);
  const result = [];
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
    const key = localDateKey(date);
    result.push({ key, weekday: date.toLocaleDateString('pt-BR', { weekday: 'narrow' }), studied: studied.has(key) });
  }
  return result;
}
