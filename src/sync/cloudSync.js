import { supabase, isCloudConfigured } from './supabaseClient.js';

const TABLE = 'pgquest_progress';
const PIN_KEY = 'pgquest_sync_pin';

export { isCloudConfigured };

export function getSavedPin() {
  return localStorage.getItem(PIN_KEY) || '';
}

export function savePin(pin) {
  localStorage.setItem(PIN_KEY, pin);
}

export function clearPin() {
  localStorage.removeItem(PIN_KEY);
}

/**
 * Busca o progresso salvo na nuvem para esse PIN.
 * Retorna null se não existir, a nuvem não estiver configurada, ou der erro.
 */
export async function pullCloudProgress(pin) {
  if (!supabase || !pin) return null;
  const { data, error } = await supabase.from(TABLE).select('data').eq('pin', pin).maybeSingle();
  if (error || !data) return null;
  return data.data;
}

/**
 * Envia o progresso atual pra nuvem, sobrescrevendo o que já existir
 * para esse PIN (upsert). Silencioso em caso de erro — a sincronização
 * é um "extra", nunca deve travar o app.
 */
export async function pushCloudProgress(pin, progress) {
  if (!supabase || !pin) return { ok: false };
  const { error } = await supabase
    .from(TABLE)
    .upsert({ pin, data: progress, updated_at: new Date().toISOString() });
  return { ok: !error, error: error?.message };
}

/**
 * Decide qual versão vale: a com updatedAt mais recente vence (last-write-wins).
 */
export function pickNewer(localProgress, cloudProgress) {
  if (!cloudProgress) return localProgress;
  if (!localProgress) return cloudProgress;
  const localTime = localProgress.updatedAt || 0;
  const cloudTime = cloudProgress.updatedAt || 0;
  return cloudTime > localTime ? cloudProgress : localProgress;
}
