// Capítulo 2, Unidade 1: Chaves Estrangeiras e Integridade Referencial

export default {
  id: 'u11',
  number: 1,
  title: 'Chaves Estrangeiras e Integridade Referencial',
  description: 'FOREIGN KEY, REFERENCES e ON DELETE — protegendo de verdade a ligação entre tabelas que você já usa desde o JOIN.',
  lessons: [
    {
      id: 'u11l1',
      title: 'O que é uma chave estrangeira',
      intro:
        'Desde o Capítulo 1, pedidos.cliente_id aponta pra um id da tabela clientes — mas até agora isso era só uma convenção, nada impedia inserir um pedido com um cliente_id que não existe. Uma FOREIGN KEY transforma essa convenção numa regra que o PostgreSQL passa a aplicar sozinho: REFERENCES tabela(coluna) diz a que linha aquela coluna precisa apontar.',
      example: {
        setupSql: 'CREATE TABLE pedidos_teste (id INTEGER PRIMARY KEY, cliente_id INTEGER REFERENCES clientes(id));',
        sql: 'INSERT INTO pedidos_teste (id, cliente_id) VALUES (1, 9999);',
        caption: '9999 não existe na tabela clientes — a FOREIGN KEY bloqueia essa linha antes mesmo dela entrar.',
      },
      exercises: [
        {
          id: 'u11l1e1',
          type: 'write_sql',
          mutates: true,
          prompt:
            'Crie uma tabela chamada avaliacoes_produto com: id (INTEGER, chave primária) e produto_id (INTEGER, que deve ser uma chave estrangeira referenciando o id da tabela produtos).',
          referenceSql: 'CREATE TABLE avaliacoes_produto (id INTEGER PRIMARY KEY, produto_id INTEGER REFERENCES produtos(id));',
          verifyQuery:
            "SELECT tc.constraint_type, kcu.column_name, ccu.table_name AS foreign_table, ccu.column_name AS foreign_column FROM information_schema.table_constraints tc JOIN information_schema.key_column_usage kcu ON tc.constraint_name = kcu.constraint_name JOIN information_schema.constraint_column_usage ccu ON tc.constraint_name = ccu.constraint_name WHERE tc.table_name = 'avaliacoes_produto' AND tc.constraint_type = 'FOREIGN KEY';",
          hint: 'produto_id INTEGER REFERENCES produtos(id)',
          explanation:
            'REFERENCES produtos(id) transforma produto_id numa chave estrangeira: o PostgreSQL passa a exigir que todo valor inserido ali já exista como id na tabela produtos.',
        },
        {
          id: 'u11l1e2',
          type: 'fill_blank',
          template: 'CREATE TABLE pedidos_vip (id INTEGER PRIMARY KEY, cliente_id INTEGER ___ clientes(id));',
          correctAnswers: ['REFERENCES'],
          hint: 'Palavra que declara que essa coluna aponta pra outra tabela.',
          explanation: 'REFERENCES declara que essa coluna é uma chave estrangeira, apontando pra uma coluna de outra tabela.',
        },
      ],
    },
    {
      id: 'u11l2',
      title: 'Adicionando FK numa tabela que já existe',
      intro:
        'Nem toda tabela nasce com FOREIGN KEY — às vezes ela já existe sem essa proteção, e você precisa acrescentar depois. ALTER TABLE tabela ADD CONSTRAINT nome FOREIGN KEY (coluna) REFERENCES outra_tabela(coluna) faz exatamente isso, sem precisar recriar a tabela do zero.',
      example: {
        setupSql:
          'CREATE TABLE pedidos_antigos (id INTEGER PRIMARY KEY, cliente_id INTEGER); ALTER TABLE pedidos_antigos ADD CONSTRAINT fk_pedidos_antigos_cliente FOREIGN KEY (cliente_id) REFERENCES clientes(id);',
        sql: "SELECT constraint_name, constraint_type FROM information_schema.table_constraints WHERE table_name = 'pedidos_antigos';",
        caption: 'Mesmo criada sem FK no início, a tabela ganhou a restrição depois, via ALTER TABLE.',
      },
      exercises: [
        {
          id: 'u11l2e1',
          type: 'write_sql',
          mutates: true,
          setupSql: 'CREATE TABLE avaliacoes_servico (id INTEGER PRIMARY KEY, cliente_id INTEGER);',
          prompt:
            'A tabela avaliacoes_servico já existe sem nenhuma restrição. Adicione uma chave estrangeira na coluna cliente_id, referenciando o id da tabela clientes, chamando a restrição de fk_avaliacoes_cliente.',
          referenceSql:
            'ALTER TABLE avaliacoes_servico ADD CONSTRAINT fk_avaliacoes_cliente FOREIGN KEY (cliente_id) REFERENCES clientes(id);',
          verifyQuery:
            "SELECT constraint_name, constraint_type FROM information_schema.table_constraints WHERE table_name = 'avaliacoes_servico' AND constraint_type = 'FOREIGN KEY';",
          hint: 'ALTER TABLE tabela ADD CONSTRAINT nome FOREIGN KEY (coluna) REFERENCES outra_tabela(coluna);',
          explanation:
            'ALTER TABLE ... ADD CONSTRAINT acrescenta uma restrição numa tabela que já existe, sem precisar recriá-la.',
        },
        {
          id: 'u11l2e2',
          type: 'find_error',
          buggyQuery: 'ALTER TABLE avaliacoes_servico ADD FOREIGN KEY cliente_id REFERENCES clientes(id);',
          options: [
            { id: 'a', text: 'Falta parênteses em volta de cliente_id: (cliente_id)' },
            { id: 'b', text: 'Falta a palavra CONSTRAINT antes do nome da restrição' },
            { id: 'c', text: 'REFERENCES deveria ser FOREIGN' },
            { id: 'd', text: 'ALTER TABLE não aceita ADD' },
          ],
          correctOptionId: 'a',
          hint: 'A lista de colunas de uma FOREIGN KEY sempre vai entre parênteses — mesmo quando é uma coluna só.',
          explanation:
            'FOREIGN KEY (cliente_id) precisa dos parênteses em volta da coluna, mesmo com uma coluna só — sem eles é erro de sintaxe. Dar um nome à restrição com CONSTRAINT é opcional (o Postgres gera um nome sozinho se você omitir).',
        },
      ],
    },
    {
      id: 'u11l3',
      title: 'ON DELETE: o que acontece quando o "pai" é removido?',
      intro:
        'Quando alguém tenta apagar uma linha que outras linhas dependem (via FOREIGN KEY), o PostgreSQL precisa saber o que fazer. ON DELETE RESTRICT (o padrão) bloqueia a exclusão. ON DELETE CASCADE apaga automaticamente as linhas dependentes junto. Você escolhe o comportamento na hora de criar a chave estrangeira.',
      example: {
        setupSql:
          'CREATE TABLE pedidos_cascade (id INTEGER PRIMARY KEY, cliente_id INTEGER REFERENCES clientes(id) ON DELETE CASCADE); INSERT INTO pedidos_cascade VALUES (1, 1); DELETE FROM clientes WHERE id = 1;',
        sql: 'SELECT * FROM pedidos_cascade;',
        caption: 'Ao apagar o cliente 1, ON DELETE CASCADE apagou automaticamente o pedido que dependia dele — por isso a tabela está vazia agora.',
      },
      exercises: [
        {
          id: 'u11l3e1',
          type: 'write_sql',
          mutates: true,
          prompt:
            'Crie uma tabela chamada favoritos com: id (INTEGER, chave primária) e produto_id (INTEGER, chave estrangeira referenciando o id de produtos, que deve ser apagado automaticamente em cascata se o produto for removido).',
          referenceSql: 'CREATE TABLE favoritos (id INTEGER PRIMARY KEY, produto_id INTEGER REFERENCES produtos(id) ON DELETE CASCADE);',
          verifyQuery:
            "SELECT rc.delete_rule FROM information_schema.referential_constraints rc JOIN information_schema.table_constraints tc ON rc.constraint_name = tc.constraint_name WHERE tc.table_name = 'favoritos';",
          hint: 'REFERENCES produtos(id) ON DELETE CASCADE',
          explanation:
            'ON DELETE CASCADE faz as linhas de favoritos que apontam pra um produto serem apagadas automaticamente quando esse produto é removido.',
        },
        {
          id: 'u11l3e2',
          type: 'fill_blank',
          template: 'CREATE TABLE avaliacoes2 (id INTEGER PRIMARY KEY, produto_id INTEGER REFERENCES produtos(id) ON DELETE ___);',
          correctAnswers: ['CASCADE'],
          hint: 'Faz os registros dependentes serem apagados junto com o "pai".',
          explanation: 'CASCADE propaga a exclusão: apagar o produto apaga automaticamente tudo que depende dele por essa FK.',
        },
      ],
    },
  ],
};
