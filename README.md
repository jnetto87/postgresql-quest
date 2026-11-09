# PostgreSQL Quest

App gamificado pra aprender PostgreSQL de verdade, direto no navegador — sem backend, sem conta, sem servidor.

## Como rodar

```bash
npm install
npm run dev
```

Abre em `http://localhost:5173`. Progresso é salvo automaticamente no IndexedDB do navegador (sobrevive a refresh e fechar a aba).

## O que tem nessa v1

- **4 unidades, 12 lições, 24 exercícios** — fundamentos, SELECT/FROM, WHERE/filtros, ORDER BY/LIMIT/DISTINCT.
- **PostgreSQL de verdade rodando no navegador** via PGlite (WASM) — não é simulação.
- **3 tipos de exercício**: escrever SQL (validado pelo *resultado* da query, não pelo texto), completar lacuna, encontrar o erro.
- **XP e trilha com bloqueio progressivo** de lições.
- Zero backend: tudo roda e persiste localmente.

## O que foi cortado do spec original (de propósito)

Unidades 5-7 (INSERT/UPDATE/DELETE, CREATE TABLE, avaliação final), as áreas Praticar/Desafios/Estatísticas/Revisão, sequência diária, corações e conquistas. A ideia foi validar primeiro o motor central — execução real de SQL + validação por resultado — antes de investir em mais conteúdo e gamificação. Ver `src/curriculum/units.js` pra entender a estrutura e adicionar as próximas unidades seguindo o mesmo padrão.

## Estrutura

```
src/
  database/      # PGlite: schema, seed, execução e o validador semântico de resultados
  curriculum/    # Unidades, lições e exercícios (dados puros, fácil de expandir)
  progress/      # Persistência em IndexedDB (idb) + XP
  hooks/         # useProgress — conecta o store ao React
  components/    # Trilha, LessonView, exercícios, editor SQL, tabela de resultados
```

## Expandindo

Pra adicionar uma unidade nova: copie o formato de uma `UNIT` existente em `src/curriculum/units.js` e escreva lições com `intro`, `example` e `exercises`. O motor (execução, validação, XP, bloqueio de trilha) já funciona pra qualquer conteúdo novo sem precisar mexer em código.
