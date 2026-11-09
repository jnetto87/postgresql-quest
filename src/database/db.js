import { PGlite } from '@electric-sql/pglite';
import { SCHEMA_SQL, SEED_SQL } from './schema.js';

let dbInstance = null;
let readyPromise = null;

async function createAndSeed() {
  const db = new PGlite();
  await db.exec(SCHEMA_SQL);
  await db.exec(SEED_SQL);
  return db;
}

/**
 * Retorna a instância única do PGlite, criando e populando na primeira chamada.
 */
export function getDb() {
  if (!readyPromise) {
    readyPromise = createAndSeed().then((db) => {
      dbInstance = db;
      return db;
    });
  }
  return readyPromise;
}

/**
 * Reseta os dados de demonstração para o estado inicial.
 * Importante para impedir que um exercício destrua dados usados em outro.
 */
export async function resetDemoData() {
  const db = await getDb();
  await db.exec(SCHEMA_SQL);
  await db.exec(SEED_SQL);
  return db;
}

/**
 * Executa uma query arbitrária do estudante.
 * Retorna { ok, rows, columns, error }.
 * Comandos destrutivos (DROP/ALTER na estrutura) são bloqueados para
 * proteger os dados compartilhados entre exercícios.
 */
const BLOCKED_PATTERN = /\b(drop\s+table|drop\s+database|truncate|alter\s+table)\b/i;

export async function runStudentQuery(sql) {
  if (BLOCKED_PATTERN.test(sql)) {
    return {
      ok: false,
      rows: [],
      columns: [],
      error:
        'Esse comando altera a estrutura das tabelas compartilhadas e foi bloqueado neste exercício. Use apenas comandos de consulta ou manipulação de dados (SELECT, INSERT, UPDATE, DELETE).',
    };
  }
  const db = await getDb();
  try {
    const result = await db.query(sql);
    const columns = result.fields ? result.fields.map((f) => f.name) : [];
    return { ok: true, rows: result.rows, columns, error: null };
  } catch (err) {
    return { ok: false, rows: [], columns: [], error: err.message };
  }
}

/**
 * Executa a query de referência (gabarito) silenciosamente, sem passar
 * pelo bloqueio de comandos — usada internamente para gerar o resultado esperado.
 */
export async function runReferenceQuery(sql) {
  const db = await getDb();
  try {
    const result = await db.query(sql);
    const columns = result.fields ? result.fields.map((f) => f.name) : [];
    return { ok: true, rows: result.rows, columns, error: null };
  } catch (err) {
    return { ok: false, rows: [], columns: [], error: err.message };
  }
}
