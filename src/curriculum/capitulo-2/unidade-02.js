// Capítulo 2, Unidade 2: ALTER TABLE — modificando tabelas que já existem

export default {
  id: 'u12',
  number: 2,
  title: 'ALTER TABLE: modificando tabelas que já existem',
  description: 'ADD COLUMN, DROP COLUMN e RENAME COLUMN — mudando a estrutura de uma tabela sem precisar recriá-la do zero.',
  lessons: [
    {
      id: 'u12l1',
      title: 'ADD COLUMN: acrescentando uma coluna',
      intro:
        'Nem toda coluna que uma tabela vai precisar existe desde a criação dela. ALTER TABLE tabela ADD COLUMN coluna tipo; acrescenta uma coluna nova numa tabela que já existe, sem apagar nenhum dado que já estava lá — as linhas antigas ganham NULL na coluna nova (ou o valor de DEFAULT, se você definir um).',
      example: {
        setupSql:
          "CREATE TABLE produtos_v2 (id INTEGER PRIMARY KEY, nome TEXT); INSERT INTO produtos_v2 VALUES (1, 'Caneca'); ALTER TABLE produtos_v2 ADD COLUMN preco NUMERIC(10,2);",
        sql: 'SELECT * FROM produtos_v2;',
        caption: 'A linha que já existia continua lá — só ganhou a coluna preco nova, preenchida com NULL.',
      },
      exercises: [
        {
          id: 'u12l1e1',
          type: 'write_sql',
          mutates: true,
          setupSql: 'CREATE TABLE fornecedores (id INTEGER PRIMARY KEY, nome TEXT);',
          prompt: 'A tabela fornecedores já existe. Adicione uma coluna chamada telefone do tipo TEXT.',
          referenceSql: 'ALTER TABLE fornecedores ADD COLUMN telefone TEXT;',
          verifyQuery: "SELECT column_name, data_type FROM information_schema.columns WHERE table_name = 'fornecedores' ORDER BY ordinal_position;",
          hint: 'ALTER TABLE tabela ADD COLUMN coluna tipo;',
          explanation: 'ADD COLUMN acrescenta a coluna nova na estrutura da tabela, sem afetar as linhas que já existiam.',
        },
        {
          id: 'u12l1e2',
          type: 'fill_blank',
          template: 'ALTER TABLE clientes_teste ___ COLUMN apelido TEXT;',
          correctAnswers: ['ADD'],
          hint: 'Palavra que acrescenta algo novo numa tabela que já existe.',
          explanation: 'ADD COLUMN é a sintaxe pra acrescentar uma coluna numa tabela já existente.',
        },
      ],
    },
    {
      id: 'u12l2',
      title: 'DROP COLUMN: removendo uma coluna',
      intro:
        'ALTER TABLE tabela DROP COLUMN coluna; remove uma coluna inteira, e com ela todos os dados que estavam guardados nessa coluna — permanentemente, sem desfazer. É uma operação pra usar com cuidado, igual DELETE e DROP TABLE.',
      example: {
        setupSql:
          'CREATE TABLE clientes_v2 (id INTEGER PRIMARY KEY, nome TEXT, observacao_antiga TEXT); ALTER TABLE clientes_v2 DROP COLUMN observacao_antiga;',
        sql: "SELECT column_name FROM information_schema.columns WHERE table_name = 'clientes_v2';",
        caption: 'A coluna observacao_antiga desapareceu completamente da estrutura da tabela.',
      },
      exercises: [
        {
          id: 'u12l2e1',
          type: 'write_sql',
          mutates: true,
          setupSql: 'CREATE TABLE produtos_antigos (id INTEGER PRIMARY KEY, nome TEXT, codigo_legado TEXT);',
          prompt: 'Remova a coluna codigo_legado da tabela produtos_antigos.',
          referenceSql: 'ALTER TABLE produtos_antigos DROP COLUMN codigo_legado;',
          verifyQuery: "SELECT column_name FROM information_schema.columns WHERE table_name = 'produtos_antigos' ORDER BY ordinal_position;",
          hint: 'ALTER TABLE tabela DROP COLUMN coluna;',
          explanation: 'DROP COLUMN remove a coluna e os dados dela de forma permanente — as outras colunas da tabela continuam intactas.',
        },
        {
          id: 'u12l2e2',
          type: 'find_error',
          buggyQuery: 'ALTER TABLE clientes_v3 REMOVE COLUMN telefone;',
          options: [
            { id: 'a', text: 'REMOVE não existe em SQL — o certo é DROP COLUMN' },
            { id: 'b', text: 'Falta a palavra TABLE duas vezes' },
            { id: 'c', text: 'telefone deveria estar entre aspas' },
            { id: 'd', text: 'Falta um WHERE no final' },
          ],
          correctOptionId: 'a',
          hint: 'A mesma palavra que remove uma tabela inteira também remove uma coluna.',
          explanation: 'A palavra-chave certa é DROP, a mesma usada em DROP TABLE — REMOVE não é um comando SQL válido.',
        },
      ],
    },
    {
      id: 'u12l3',
      title: 'RENAME COLUMN: renomeando sem perder dados',
      intro:
        'ALTER TABLE tabela RENAME COLUMN antigo TO novo; muda só o nome da coluna — todos os dados continuam exatamente como estavam, só acessíveis por um nome diferente a partir de agora.',
      example: {
        setupSql:
          'CREATE TABLE pedidos_v2 (id INTEGER PRIMARY KEY, qtd INTEGER); INSERT INTO pedidos_v2 VALUES (1, 3); ALTER TABLE pedidos_v2 RENAME COLUMN qtd TO quantidade;',
        sql: 'SELECT * FROM pedidos_v2;',
        caption: 'O valor 3 continua lá, só que agora embaixo do nome quantidade.',
      },
      exercises: [
        {
          id: 'u12l3e1',
          type: 'write_sql',
          mutates: true,
          setupSql: 'CREATE TABLE produtos_renomear (id INTEGER PRIMARY KEY, nm TEXT);',
          prompt: 'Renomeie a coluna nm para nome na tabela produtos_renomear.',
          referenceSql: 'ALTER TABLE produtos_renomear RENAME COLUMN nm TO nome;',
          verifyQuery: "SELECT column_name FROM information_schema.columns WHERE table_name = 'produtos_renomear' ORDER BY ordinal_position;",
          hint: 'ALTER TABLE tabela RENAME COLUMN antigo TO novo;',
          explanation: 'RENAME COLUMN troca só o nome — o tipo de dado e os valores já guardados continuam exatamente os mesmos.',
        },
        {
          id: 'u12l3e2',
          type: 'fill_blank',
          template: 'ALTER TABLE clientes_v4 RENAME COLUMN antigo ___ novo;',
          correctAnswers: ['TO'],
          hint: 'Palavra que liga o nome antigo ao nome novo.',
          explanation: 'TO separa o nome antigo do nome novo na sintaxe de RENAME COLUMN.',
        },
      ],
    },
  ],
};
