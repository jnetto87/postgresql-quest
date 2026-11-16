// CAPÍTULO 2. Descobre sozinho todo arquivo unidade-*.js desta pasta —
// mesmo padrão do capitulo-1/index.js.

const modules = import.meta.glob('./unidade-*.js', { eager: true });

const units = Object.keys(modules)
  .sort()
  .map((path) => modules[path].default);

export const CHAPTER = {
  id: 'capitulo-2',
  number: 2,
  title: 'Integridade e Segurança',
  description: 'Como proteger e administrar um banco de verdade: dados que não quebram e usuários que só fazem o que deveriam.',
  topics: ['FOREIGN KEY', 'ALTER TABLE', 'CHECK', 'Usuários', 'GRANT/REVOKE'],
  units,
};
