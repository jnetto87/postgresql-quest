// Capítulo 2, Unidade 3: DEFAULT e GENERATED ALWAYS AS IDENTITY

export default {
  id: 'u13',
  number: 3,
  title: 'DEFAULT e Identidade Automática',
  description: 'DEFAULT, NOW() e GENERATED ALWAYS AS IDENTITY — deixando o PostgreSQL preencher valores sozinho quando você não informa.',
  lessons: [
    {
      id: 'u13l1',
      title: 'DEFAULT: valor automático quando não informado',
      intro:
        'DEFAULT valor, escrito na definição da coluna, faz o PostgreSQL preencher esse valor sozinho sempre que um INSERT não menciona aquela coluna. É diferente de COALESCE (que você viu no Capítulo 1): COALESCE troca um NULL já existente na hora da consulta, DEFAULT evita que o NULL exista desde o INSERT.',
      example: {
        setupSql: "CREATE TABLE pedidos_status (id INTEGER PRIMARY KEY, status TEXT DEFAULT 'pendente'); INSERT INTO pedidos_status (id) VALUES (1);",
        sql: 'SELECT * FROM pedidos_status;',
        caption: "Mesmo sem informar status no INSERT, a coluna já veio preenchida com 'pendente'.",
      },
      exercises: [
        {
          id: 'u13l1e1',
          type: 'write_sql',
          mutates: true,
          prompt: 'Crie uma tabela chamada carrinho com: id (INTEGER, chave primária) e quantidade (INTEGER, com valor padrão 1).',
          referenceSql: 'CREATE TABLE carrinho (id INTEGER PRIMARY KEY, quantidade INTEGER DEFAULT 1);',
          verifyQuery: "SELECT column_name, column_default FROM information_schema.columns WHERE table_name = 'carrinho' ORDER BY ordinal_position;",
          hint: 'quantidade INTEGER DEFAULT 1',
          explanation: 'DEFAULT 1 faz a coluna quantidade começar valendo 1 em qualquer INSERT que não a mencione explicitamente.',
        },
        {
          id: 'u13l1e2',
          type: 'fill_blank',
          template: 'CREATE TABLE avaliacoes3 (id INTEGER PRIMARY KEY, nota INTEGER ___ 5);',
          correctAnswers: ['DEFAULT'],
          hint: 'Palavra que define um valor automático pra coluna.',
          explanation: 'DEFAULT 5 faz a coluna nota valer 5 sempre que o INSERT não informar um valor pra ela.',
        },
      ],
    },
    {
      id: 'u13l2',
      title: 'GENERATED ALWAYS AS IDENTITY: ids automáticos',
      intro:
        'Em vez de você escolher cada id manualmente (como fizemos até agora), GENERATED ALWAYS AS IDENTITY faz o PostgreSQL gerar um número novo e único sozinho, a cada INSERT — sempre crescente, nunca repetido.',
      example: {
        setupSql:
          "CREATE TABLE logs (id INTEGER GENERATED ALWAYS AS IDENTITY, mensagem TEXT); INSERT INTO logs (mensagem) VALUES ('primeiro log'); INSERT INTO logs (mensagem) VALUES ('segundo log');",
        sql: 'SELECT * FROM logs;',
        caption: 'Nenhum INSERT informou o id — o PostgreSQL gerou 1 e 2 sozinho, em ordem.',
      },
      exercises: [
        {
          id: 'u13l2e1',
          type: 'write_sql',
          mutates: true,
          prompt: 'Crie uma tabela chamada comentarios com: id (INTEGER, gerado automaticamente com GENERATED ALWAYS AS IDENTITY) e texto (TEXT).',
          referenceSql: 'CREATE TABLE comentarios (id INTEGER GENERATED ALWAYS AS IDENTITY, texto TEXT);',
          verifyQuery: "SELECT column_name, is_identity FROM information_schema.columns WHERE table_name = 'comentarios' ORDER BY ordinal_position;",
          hint: 'id INTEGER GENERATED ALWAYS AS IDENTITY',
          explanation: 'GENERATED ALWAYS AS IDENTITY entrega ao PostgreSQL a responsabilidade de gerar cada novo id sozinho.',
        },
        {
          id: 'u13l2e2',
          type: 'find_error',
          buggyQuery: 'CREATE TABLE comentarios2 (id INTEGER GENERATED ALWAYS IDENTITY, texto TEXT);',
          options: [
            { id: 'a', text: 'Falta a palavra AS entre ALWAYS e IDENTITY' },
            { id: 'b', text: 'GENERATED deveria ser AUTO' },
            { id: 'c', text: 'IDENTITY não existe em PostgreSQL' },
            { id: 'd', text: 'Falta PRIMARY KEY' },
          ],
          correctOptionId: 'a',
          hint: 'A expressão completa tem 4 palavras, nenhuma pode faltar: GENERATED ALWAYS AS IDENTITY.',
          explanation: 'A sintaxe exige as 4 palavras juntas: GENERATED ALWAYS AS IDENTITY — sem o AS, é erro de sintaxe.',
        },
      ],
    },
    {
      id: 'u13l3',
      title: 'DEFAULT com funções: NOW() e datas automáticas',
      intro:
        'DEFAULT também aceita uma função em vez de um valor fixo — NOW() preenche a data e hora atuais automaticamente, sem você precisar calcular nada na hora do INSERT.',
      example: {
        setupSql: 'CREATE TABLE eventos (id INTEGER PRIMARY KEY, criado_em TIMESTAMP DEFAULT NOW()); INSERT INTO eventos (id) VALUES (1);',
        sql: 'SELECT id, criado_em FROM eventos;',
        caption: 'O INSERT não informou criado_em — NOW() preencheu com o momento exato em que a linha foi criada.',
      },
      exercises: [
        {
          id: 'u13l3e1',
          type: 'write_sql',
          mutates: true,
          prompt:
            'Crie uma tabela chamada registros_acesso com: id (INTEGER, chave primária) e data_acesso (TIMESTAMP, com valor padrão igual ao momento atual).',
          referenceSql: 'CREATE TABLE registros_acesso (id INTEGER PRIMARY KEY, data_acesso TIMESTAMP DEFAULT NOW());',
          verifyQuery:
            "SELECT column_name, column_default FROM information_schema.columns WHERE table_name = 'registros_acesso' ORDER BY ordinal_position;",
          hint: 'data_acesso TIMESTAMP DEFAULT NOW()',
          explanation: 'DEFAULT NOW() grava o momento exato da criação da linha, sem precisar informar isso manualmente em cada INSERT.',
        },
        {
          id: 'u13l3e2',
          type: 'fill_blank',
          template: 'CREATE TABLE pedidos_data (id INTEGER PRIMARY KEY, criado_em TIMESTAMP DEFAULT ___());',
          correctAnswers: ['NOW'],
          hint: 'Função que devolve a data e hora atuais.',
          explanation: 'NOW() devolve o momento exato em que a função é executada — ótimo pra registrar quando algo aconteceu.',
        },
      ],
    },
  ],
};
