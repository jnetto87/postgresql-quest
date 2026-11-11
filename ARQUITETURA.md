# Arquitetura — guia pra adicionar coisas sem quebrar nada

Esse documento existe pra que adicionar uma função nova signifique **criar
1 arquivo + adicionar 1 linha num registro**, não mexer em meia dúzia de
arquivos espalhados. Leia isso antes de pedir (ou fazer) a próxima feature.

## As 4 camadas

```
src/
  styles/tokens.css   → IDENTIDADE VISUAL. Cores, raios, sombra, fonte.
                         Só muda numa decisão consciente de redesign.

  layout/              → REGIÕES FIXAS DA TELA (cabeçalho e rodapé).
    header/
      Header.jsx         (casca — não editar pra adicionar ícone)
      Header.css
      tools/              (cada ferramenta de cabeçalho = 1 arquivo)
        XpTool.jsx
        SyncTool.jsx
        index.js            ← registro (array). Editar só isso pra add/remover.
    footer/
      FooterNav.jsx       (casca — não editar pra adicionar aba)
      FooterNav.css
      tabs/                (cada aba do rodapé = 1 arquivo)
        AprenderTab.jsx
        PraticarTab.jsx
        EstatisticasTab.jsx
        index.js            ← registro (array). Editar só isso pra add/remover.

  components/          → TELAS e WIDGETS reutilizáveis (Trilha, Praticar,
                          Estatisticas, LessonView, SqlEditor, ResultsTable,
                          SyncPanel, os 3 tipos de exercício).

  database/            → PGlite: schema, execução, validador de resultado.
  curriculum/           → Dados das unidades/lições/exercícios (units.js).
  progress/             → Persistência local (IndexedDB) + XP.
  sync/                 → Sincronização via Supabase (PIN, pull/push).
  hooks/                → useProgress — conecta tudo isso ao React.
```

**Regra de ouro:** se uma mudança te faz abrir mais de 2-3 arquivos, provavelmente
ela não está encaixando em nenhuma das camadas acima — e vale parar e pensar
onde ela deveria morar, em vez de só emendar.

## Receitas prontas

### Adicionar um ícone/ferramenta no cabeçalho
(ex: contador de sequência diária)
1. Copie `src/layout/header/tools/XpTool.jsx` → `StreakTool.jsx`.
2. Troque o que ele lê de `appState` e o que renderiza.
3. Em `src/layout/header/tools/index.js`, importe e adicione no array `HEADER_TOOLS`.
4. Pronto — `Header.jsx` nunca precisa mudar.

### Adicionar uma aba nova no rodapé
(ex: Desafios)
1. Crie a tela em `src/components/Desafios.jsx` (um componente normal).
2. Copie `src/layout/footer/tabs/AprenderTab.jsx` → `DesafiosTab.jsx`, trocando
   o `Screen` pra apontar pra essa tela nova.
3. Em `src/layout/footer/tabs/index.js`, importe e adicione no array `FOOTER_TABS`.
4. Pronto — `FooterNav.jsx` e `App.jsx` nunca precisam mudar.

### Adicionar uma unidade/lição/exercício novo
1. Edite só `src/curriculum/units.js`, copiando o formato de uma unidade
   existente (veja o README pra mais detalhes).
2. Se o exercício for tipo `write_sql` com `mutates: true` (INSERT/UPDATE/
   DELETE/CREATE TABLE), ele já funciona com o motor de validação atual —
   só precisa de `referenceSql` + `verifyQuery` certos.

### Adicionar um tipo de exercício novo
(ex: múltipla escolha)
1. Crie o componente em `src/components/exercises/NovoTipoExercise.jsx`.
2. Registre em `EXERCISE_COMPONENTS` dentro de `src/components/LessonView.jsx`.
3. Use esse `type` novo nos exercícios do `units.js`.

### Mudar uma cor, espaçamento ou fonte do app inteiro
Edite só `src/styles/tokens.css`. Todo componente já usa `var(--...)`, então
o app inteiro reflete a mudança sem precisar tocar em nenhum outro arquivo.

### O que NUNCA deveria precisar mudar junto
`src/database/`, `src/progress/`, `src/sync/` são a camada de dados — elas
não sabem nada sobre cabeçalho, rodapé ou design. Uma feature de UI nova
não deveria exigir mexer nelas, e vice-versa.
