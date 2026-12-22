// Seção 3, Unidade 4: JSONB, arrays e busca de texto

const SETUP_CATALOGO = `
DROP TABLE IF EXISTS catalogo;
CREATE TABLE catalogo (
  id INTEGER PRIMARY KEY,
  nome VARCHAR(100) NOT NULL,
  detalhes JSONB,
  tags TEXT[]
);
INSERT INTO catalogo (id, nome, detalhes, tags) VALUES
  (1, 'Teclado Mecânico', '{"marca": "KeyPro", "cor": "preto", "sem_fio": true}', ARRAY['gamer', 'escritorio']),
  (2, 'Mouse Sem Fio', '{"marca": "KeyPro", "cor": "branco", "sem_fio": true}', ARRAY['escritorio']),
  (3, 'Cadeira Gamer', '{"marca": "SitMax", "cor": "preto", "sem_fio": false}', ARRAY['gamer', 'conforto']),
  (4, 'Luminária de Mesa', '{"marca": "LuzBoa", "cor": "amarelo", "sem_fio": false}', ARRAY['escritorio', 'conforto']);
`;

export default {
  id: 'u24',
  number: 4,
  title: 'JSONB, arrays e busca de texto',
  description: 'Guardar dados flexíveis dentro da tabela: JSONB com os operadores ->, ->> e @>, listas com arrays, e busca de texto com ILIKE e tsvector.',
  lessons: [
    {
      id: 'u24l1',
      title: 'JSONB: lendo dentro do documento com -> e ->>',
      intro:
        'Uma coluna JSONB guarda um documento JSON inteiro dentro da linha — útil quando cada produto tem atributos diferentes. O operador -> pega um campo ainda como JSON, e ->> pega o campo já como texto, pronto pra comparar e exibir.',
      example: {
        setupSql: SETUP_CATALOGO,
        sql: "SELECT nome, detalhes->>'marca' AS marca FROM catalogo;",
        caption: "detalhes->>'marca' entra no JSON de cada produto e devolve a marca como texto.",
      },
      exercises: [
        {
          id: 'u24l1e1',
          type: 'write_sql',
          setupSql: SETUP_CATALOGO,
          prompt: "Na tabela catalogo, mostre o nome dos produtos cuja cor (campo 'cor' do JSON detalhes) é 'preto'.",
          referenceSql: "SELECT nome FROM catalogo WHERE detalhes->>'cor' = 'preto';",
          hint: "WHERE detalhes->>'cor' = 'preto'",
          explanation: "->> extrai o campo cor como texto, então dá pra comparar com = como qualquer coluna comum.",
        },
        {
          id: 'u24l1e2',
          type: 'fill_blank',
          template: "SELECT nome, detalhes___'marca' AS marca FROM catalogo;",
          correctAnswers: ['->>'],
          hint: 'Operador que extrai o campo do JSON já como texto.',
          explanation: '->> devolve texto; -> devolveria JSON, que não compara direto com uma string comum.',
        },
      ],
    },
    {
      id: 'u24l2',
      title: 'Contém: @> no JSONB e ANY nos arrays',
      intro:
        'O operador @> pergunta se o JSON contém um pedaço: detalhes @> \'{"sem_fio": true}\' acha quem tem esse campo com esse valor. Para arrays, o ANY faz o papel parecido: \'gamer\' = ANY(tags) acha quem tem a tag na lista.',
      example: {
        setupSql: SETUP_CATALOGO,
        sql: 'SELECT nome FROM catalogo WHERE detalhes @> \'{"sem_fio": true}\'::jsonb;',
        caption: 'Só os produtos cujo JSON contém "sem_fio": true aparecem — os outros nem precisam ter o campo.',
      },
      exercises: [
        {
          id: 'u24l2e1',
          type: 'write_sql',
          setupSql: SETUP_CATALOGO,
          prompt: "Na tabela catalogo, mostre o nome dos produtos que têm a tag 'gamer' no array tags.",
          referenceSql: "SELECT nome FROM catalogo WHERE 'gamer' = ANY(tags);",
          hint: "'gamer' = ANY(tags)",
          explanation: 'ANY compara o valor com cada elemento do array — se bater com algum, a linha entra.',
        },
        {
          id: 'u24l2e2',
          type: 'write_sql',
          setupSql: SETUP_CATALOGO,
          prompt: 'Na tabela catalogo, mostre o nome dos produtos da marca KeyPro usando o operador @> sobre o JSON detalhes.',
          referenceSql: 'SELECT nome FROM catalogo WHERE detalhes @> \'{"marca": "KeyPro"}\'::jsonb;',
          hint: 'WHERE detalhes @> \'{"marca": "KeyPro"}\'::jsonb',
          explanation: '@> testa contenção: o JSON da linha precisa conter o pedaço informado, campo e valor.',
        },
      ],
    },
    {
      id: 'u24l3',
      title: 'Busca de texto: ILIKE e o básico de tsvector',
      intro:
        'ILIKE é o LIKE que ignora maiúsculas e minúsculas, perfeito pra busca simples por pedaço de texto. Para busca de verdade, to_tsvector quebra o texto em palavras e o operador @@ casa com to_tsquery — é a base da busca textual do PostgreSQL.',
      example: {
        sql: "SELECT nome FROM produtos WHERE nome ILIKE '%mesa%';",
        caption: "ILIKE '%mesa%' acha 'Mesa de Escritório' e 'Luminária de Mesa', sem se importar com maiúsculas.",
      },
      exercises: [
        {
          id: 'u24l3e1',
          type: 'write_sql',
          prompt: "Mostre o nome dos produtos que têm 'sem fio' no nome, sem se importar com maiúsculas/minúsculas.",
          referenceSql: "SELECT nome FROM produtos WHERE nome ILIKE '%sem fio%';",
          hint: "WHERE nome ILIKE '%sem fio%'",
          explanation: 'Os % dos dois lados significam "qualquer coisa antes e depois" — e o ILIKE ignora a caixa das letras.',
        },
        {
          id: 'u24l3e2',
          type: 'find_error',
          buggyQuery: "SELECT nome FROM produtos WHERE to_tsvector('portuguese', nome) = to_tsquery('portuguese', 'mesa');",
          options: [
            { id: 'a', text: 'to_tsvector não aceita o idioma como argumento' },
            { id: 'b', text: 'A comparação entre tsvector e tsquery usa o operador @@, não =' },
            { id: 'c', text: 'Falta um % ao redor da palavra mesa' },
            { id: 'd', text: 'Busca de texto só funciona em colunas JSONB' },
          ],
          correctOptionId: 'b',
          hint: 'tsvector e tsquery são tipos diferentes — existe um operador próprio pra casar os dois.',
          explanation: '@@ é o operador de match da busca textual: to_tsvector(...) @@ to_tsquery(...) pergunta se o texto casa com a busca.',
        },
      ],
    },
  ],
};
