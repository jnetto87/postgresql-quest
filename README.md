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

## Sincronização entre dispositivos (opcional)

Por padrão o progresso fica só no navegador (IndexedDB). Pra sincronizar entre celular e PC, dá pra ligar uma nuvem gratuita (Supabase):

1. Crie uma conta e um projeto em [supabase.com](https://supabase.com) (plano free é suficiente).
2. No projeto, vá em **SQL Editor** e rode o conteúdo de `supabase-setup.sql` (cria a tabela e a política de acesso).
3. Vá em **Project Settings > API** e copie a **Project URL** e a **anon public key**.
4. Copie `.env.example` pra `.env` e preencha com esses dois valores. Rode `npm run dev` de novo.
5. Na Vercel: **Project Settings > Environment Variables**, adicione `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY` com os mesmos valores, e redeploy.
6. **Use sempre o domínio de produção da Vercel** (`seu-projeto.vercel.app`), não a URL de preview que muda a cada deploy — o navegador trata URLs diferentes como sites diferentes e o IndexedDB local não segue junto.
7. No app, clique no ícone de nuvem no topo, escolha um código pessoal (qualquer texto, só seu) e clique em "Vincular". Use o mesmo código em todos os aparelhos.

Quem sabe o código pode ler e alterar esse progresso — não é um sistema de autenticação de verdade, é mais parecido com uma senha de wifi. Suficiente pra progresso de estudo pessoal.

Sem configurar isso, o app funciona normalmente — só fica sem sincronizar entre aparelhos.

## O que foi cortado do spec original (de propósito)

Unidades 5-7 (INSERT/UPDATE/DELETE, CREATE TABLE, avaliação final), as áreas Praticar/Desafios/Estatísticas/Revisão, sequência diária, corações e conquistas. A ideia foi validar primeiro o motor central — execução real de SQL + validação por resultado — antes de investir em mais conteúdo e gamificação. Ver `src/curriculum/units.js` pra entender a estrutura e adicionar as próximas unidades seguindo o mesmo padrão.

## Estrutura

Ver `ARQUITETURA.md` pra entender o padrão usado (cabeçalho e rodapé como
módulos plugáveis, identidade visual separada em um arquivo só) e receitas
prontas pra adicionar coisas novas sem precisar mexer em meia dúzia de
arquivos.

```
src/
  styles/tokens.css   # Identidade visual fixa (cores, raios, fonte)
  layout/             # Cabeçalho e rodapé, cada um com seus módulos plugáveis
  database/           # PGlite: schema, seed, execução e o validador semântico de resultados
  curriculum/         # Unidades, lições e exercícios (dados puros, fácil de expandir)
  progress/           # Persistência em IndexedDB (idb) + XP
  sync/               # Sincronização via Supabase (PIN, pull/push)
  hooks/              # useProgress — conecta tudo isso ao React
  components/         # Telas (Trilha, Praticar, Estatisticas, LessonView) e widgets (editor SQL, tabela de resultados)
```

## Expandindo

Pra adicionar uma unidade nova: copie o formato de uma `UNIT` existente em `src/curriculum/units.js` e escreva lições com `intro`, `example` e `exercises`. O motor (execução, validação, XP, bloqueio de trilha) já funciona pra qualquer conteúdo novo sem precisar mexer em código.
