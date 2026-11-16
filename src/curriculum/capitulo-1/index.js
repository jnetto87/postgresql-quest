// CAPÍTULO 1. Descobre sozinho todo arquivo unidade-*.js desta pasta —
// pra adicionar a Unidade 8, 9 ou 10, basta CRIAR o arquivo
// unidade-08.js (mesmo formato dos outros). Nenhuma linha aqui precisa
// mudar.

const modules = import.meta.glob('./unidade-*.js', { eager: true });

const units = Object.keys(modules)
  .sort() // 'unidade-01.js' < 'unidade-02.js' ... ordem alfabética = ordem numérica (por causa do zero à esquerda)
  .map((path) => modules[path].default);

export const CHAPTER = {
  id: 'capitulo-1',
  number: 1,
  title: 'Fundamentos de PostgreSQL',
  description:
    'SELECT, WHERE, ORDER BY, INSERT/UPDATE/DELETE, CREATE TABLE, valores nulos, agregação e JOIN — a base pra ler e escrever qualquer consulta simples.',
  topics: ['SELECT/WHERE', 'INSERT/UPDATE/DELETE', 'CREATE TABLE', 'Agregação', 'JOIN'],
  units,
};
