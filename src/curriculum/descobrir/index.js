// AGREGADOR dos minicursos de Descobrir. Descobre sozinho toda pasta
// com um index.js dentro (ex: descobrir/seguranca/index.js) — pra
// adicionar um minicurso novo, basta criar a pasta, nada aqui muda.

const modules = import.meta.glob('./*/index.js', { eager: true });

export const MINICOURSES = Object.keys(modules)
  .sort()
  .map((path) => modules[path].MINICOURSE);
