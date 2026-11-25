// MINICURSO Segurança. Descobre sozinho todo arquivo unidade-*.js
// desta pasta — mesmo padrão de capitulo-1/index.js e capitulo-2/index.js.

const modules = import.meta.glob('./unidade-*.js', { eager: true });

const units = Object.keys(modules)
  .sort()
  .map((path) => modules[path].default);

export const MINICOURSE = {
  id: 'seguranca',
  title: 'Segurança',
  description: 'SQL Injection e os erros clássicos que comprometem um banco inteiro.',
  icon: 'Shield',
  // Trava de entrada: só libera depois que a Seção 2 (Integridade e
  // Segurança) estiver 100% concluída — esse minicurso parte direto
  // do que foi ensinado em GRANT/REVOKE/roles.
  unlock: { requiresChapterId: 'capitulo-2' },
  units,
};
