// SEÇÃO 3. Descobre sozinho todo arquivo unidade-*.js desta pasta —
// mesmo padrão de capitulo-1/index.js e capitulo-2/index.js.

const modules = import.meta.glob('./unidade-*.js', { eager: true });

const units = Object.keys(modules)
  .sort()
  .map((path) => modules[path].default);

export const CHAPTER = {
  id: 'capitulo-3',
  number: 3,
  title: 'Consultas Avançadas',
  description:
    'Modelagem de dados, subconsultas, CTEs, window functions, JSONB e muito mais — levando o SQL que você já sabe pra outro patamar.',
  topics: ['Normalização', 'Subqueries', 'CTEs'],
  units,
};
