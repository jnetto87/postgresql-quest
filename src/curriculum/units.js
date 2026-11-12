// AGREGADOR DO CURRÍCULO. Não edite unidades aqui — este arquivo só
// descobre os capítulos (pastas capitulo-*/) e junta tudo numa lista só,
// pra manter Trilha.jsx, Praticar.jsx e Estatisticas.jsx exatamente como
// estão (eles continuam importando UNITS e getAllLessonsFlat daqui).
//
// PRA ADICIONAR UMA UNIDADE: crie o arquivo unidade-NN.js dentro da
// pasta do capítulo certo (ex: capitulo-1/unidade-08.js), copiando o
// formato de uma unidade existente. Nada neste arquivo muda.
//
// PRA ADICIONAR UM CAPÍTULO NOVO: crie a pasta capitulo-2/ com um
// index.js igual ao de capitulo-1/index.js (só troca id/number/title),
// e pelo menos um arquivo unidade-01.js dentro. Nada neste arquivo muda.

const chapterModules = import.meta.glob('./capitulo-*/index.js', { eager: true });

export const CHAPTERS = Object.keys(chapterModules)
  .sort()
  .map((path) => chapterModules[path].CHAPTER);

export const UNITS = CHAPTERS.flatMap((chapter) => chapter.units);

export function getAllLessonsFlat() {
  const flat = [];
  UNITS.forEach((unit) => {
    unit.lessons.forEach((lesson, idx) => {
      flat.push({ unitId: unit.id, unitNumber: unit.number, lesson, lessonIndex: idx });
    });
  });
  return flat;
}

export function getLessonById(lessonId) {
  for (const unit of UNITS) {
    const lesson = unit.lessons.find((l) => l.id === lessonId);
    if (lesson) return { unit, lesson };
  }
  return null;
}
