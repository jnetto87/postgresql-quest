import { PGlite } from '@electric-sql/pglite';
import { SCHEMA_SQL, SEED_SQL, ROLE_CLEANUP_SQL } from './schema.js';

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
 *
 * RESET ROLE vem sempre primeiro: exercícios de usuários/permissões
 * usam SET ROLE pra testar como um usuário restrito, e sem voltar pro
 * usuário admin antes de recriar as tabelas, esse próprio reset falharia
 * ("must be owner of table") — travando todas as lições seguintes.
 */
export async function resetDemoData() {
  const db = await getDb();
  await db.exec('RESET ROLE;');
  await db.exec(ROLE_CLEANUP_SQL);
  await db.exec(SCHEMA_SQL);
  await db.exec(SEED_SQL);
  return db;
}

/**
 * Executa uma query arbitrária do estudante.
 * Retorna { ok, rows, columns, error }.
 * Comandos destrutivos (DROP/ALTER/TRUNCATE) são bloqueados SÓ quando
 * miram as 3 tabelas compartilhadas (clientes, produtos, pedidos) —
 * exercícios de ALTER TABLE/DROP TABLE em tabelas que o próprio
 * exercício criou (fornecedores, produtos_antigos, etc.) continuam
 * funcionando normalmente.
 */
const PROTECTED_TABLES = ['clientes', 'produtos', 'pedidos'];
const DESTRUCTIVE_RE = /\b(?:drop\s+table|truncate(?:\s+table)?|alter\s+table)\s+(?:if\s+exists\s+)?["']?(\w+)["']?/gi;

function hasBlockedDestructiveStatement(sql) {
  if (/\bdrop\s+database\b/i.test(sql)) return true;
  let match;
  DESTRUCTIVE_RE.lastIndex = 0;
  while ((match = DESTRUCTIVE_RE.exec(sql)) !== null) {
    if (PROTECTED_TABLES.includes(match[1].toLowerCase())) return true;
  }
  return false;
}

export async function runStudentQuery(sql) {
  if (hasBlockedDestructiveStatement(sql)) {
    return {
      ok: false,
      rows: [],
      columns: [],
      error:
        'Esse comando altera ou apaga uma das tabelas compartilhadas (clientes, produtos, pedidos) e foi bloqueado. Tabelas criadas pelo próprio exercício podem ser alteradas normalmente.',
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
 * Roda uma ou mais instruções de SETUP (usadas só no exemplo de uma
 * lição, nunca pra exibir resultado) — aceita múltiplas instruções
 * separadas por ponto e vírgula, ao contrário de runReferenceQuery.
 */
export async function runSetupSql(sql) {
  const db = await getDb();
  try {
    await db.exec(sql);
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err.message };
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
