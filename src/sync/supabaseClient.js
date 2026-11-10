import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Se as variáveis de ambiente não estiverem configuradas, o app continua
// funcionando 100% localmente (IndexedDB) — a sincronização é opcional.
export const supabase = url && anonKey ? createClient(url, anonKey) : null;

export function isCloudConfigured() {
  return supabase !== null;
}
