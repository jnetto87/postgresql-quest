// Seção 2, Unidade 10: Avaliação Final — integridade e segurança combinadas

export default {
  id: 'u110',
  number: 10,
  title: 'Avaliação Final da Seção 2',
  description: 'Revisão geral combinando as duas metades da Seção 2: integridade referencial/validação e usuários/permissões.',
  lessons: [
    {
      id: 'u110l1',
      title: 'Revisão: integridade e validação',
      intro:
        'Nas Unidades 1 a 4 você aprendeu a proteger dados com FOREIGN KEY, ALTER TABLE, DEFAULT e CHECK. Uma única coluna pode acumular várias dessas proteções ao mesmo tempo — é assim que tabelas de verdade são projetadas.',
      example: {
        setupSql:
          'CREATE TABLE avaliacoes_finais (id INTEGER PRIMARY KEY, produto_id INTEGER REFERENCES produtos(id), nota INTEGER CHECK (nota BETWEEN 1 AND 5), criado_em TIMESTAMP DEFAULT NOW());',
        sql: "SELECT column_name, column_default FROM information_schema.columns WHERE table_name = 'avaliacoes_finais' ORDER BY ordinal_position;",
        caption: 'produto_id tem FOREIGN KEY, nota tem CHECK, e criado_em tem DEFAULT — três proteções diferentes, cada uma na coluna certa.',
      },
      exercises: [
        {
          id: 'u110l1e1',
          type: 'write_sql',
          mutates: true,
          prompt:
            'Crie uma tabela chamada pedidos_avaliados com: id (INTEGER, chave primária), pedido_id (INTEGER, referenciando pedidos pelo id), satisfacao (INTEGER, só podendo ser de 1 a 5) e avaliado_em (TIMESTAMP, com valor padrão NOW()).',
          referenceSql:
            'CREATE TABLE pedidos_avaliados (id INTEGER PRIMARY KEY, pedido_id INTEGER REFERENCES pedidos(id), satisfacao INTEGER CHECK (satisfacao BETWEEN 1 AND 5), avaliado_em TIMESTAMP DEFAULT NOW());',
          verifyQuery:
            "SELECT column_name, data_type, column_default FROM information_schema.columns WHERE table_name = 'pedidos_avaliados' ORDER BY ordinal_position;",
          hint: 'REFERENCES pra chave estrangeira, CHECK (coluna BETWEEN 1 AND 5), DEFAULT NOW() na última coluna.',
          explanation:
            'As três proteções convivem na mesma tabela: REFERENCES garante que pedido_id exista de verdade, CHECK garante que satisfacao fique entre 1 e 5, e DEFAULT NOW() preenche a data sozinho quando ela não é informada.',
        },
        {
          id: 'u110l1e2',
          type: 'find_error',
          buggyQuery: "CREATE TABLE devolucoes (id INTEGER PRIMARY KEY, pedido_id INTEGER REFERENCES pedido(id), motivo TEXT CHECK (motivo <> ''));",
          options: [
            { id: 'a', text: 'O nome da tabela referenciada está errado: é pedidos, não pedido' },
            { id: 'b', text: "CHECK (motivo <> '') está com sintaxe inválida" },
            { id: 'c', text: 'Falta a palavra FOREIGN antes de REFERENCES' },
            { id: 'd', text: 'TEXT não pode ter CHECK' },
          ],
          correctOptionId: 'a',
          hint: 'Confira o nome da tabela no schema original — ela está no singular ou no plural?',
          explanation: 'A tabela se chama pedidos (plural). REFERENCES pedido(id) aponta pra uma tabela que não existe.',
        },
      ],
    },
    {
      id: 'u110l2',
      title: 'Revisão: usuários e permissões',
      intro:
        'Nas Unidades 5 a 9 você aprendeu a criar usuários, conceder e retirar permissões, e testar restrições de verdade com SET ROLE. Um usuário só pode fazer exatamente o que foi concedido a ele — nem mais, nem menos.',
      example: {
        setupSql: 'CREATE ROLE suporte LOGIN; GRANT SELECT, UPDATE ON pedidos TO suporte; SET ROLE suporte;',
        sql: 'SELECT current_user;',
        caption: 'suporte pode consultar e atualizar pedidos, mas não pode excluir nem inserir — só o que foi concedido explicitamente.',
      },
      exercises: [
        {
          id: 'u110l2e1',
          type: 'write_sql',
          expectFailure: true,
          setupSql: 'CREATE ROLE suporte LOGIN; GRANT SELECT, UPDATE ON pedidos TO suporte; SET ROLE suporte;',
          expectedErrorPattern: /permission denied/i,
          prompt: 'O usuário suporte só tem SELECT e UPDATE em pedidos. Tente apagar o pedido com id 1. Essa consulta DEVE ser recusada.',
          hint: 'DELETE FROM pedidos WHERE id = 1;',
          explanation: 'suporte nunca recebeu permissão de DELETE, então o Postgres recusa — mesmo sendo um comando sintaticamente correto.',
        },
        {
          id: 'u110l2e2',
          type: 'fill_blank',
          template: '___ SELECT ON produtos FROM suporte;',
          correctAnswers: ['REVOKE'],
          hint: 'Palavra que retira uma permissão concedida antes.',
          explanation: 'REVOKE retira uma permissão que tinha sido concedida com GRANT — o oposto exato do GRANT.',
        },
      ],
    },
    {
      id: 'u110l3',
      title: 'Desafio final da Seção 2',
      intro:
        'Último desafio: combine integridade e segurança no mesmo cenário, do jeito que você faria num projeto de verdade — criando estrutura protegida e testando se as permissões seguram na prática.',
      example: {
        sql: "SELECT tablename, tableowner FROM pg_tables WHERE schemaname = 'public' AND tablename = 'produtos';",
        caption: 'pg_tables mostra quem é dono de cada tabela — outra forma de auditar um banco real, além de GRANT e REVOKE.',
      },
      exercises: [
        {
          id: 'u110l3e1',
          type: 'write_sql',
          mutates: true,
          prompt:
            'Crie uma tabela chamada auditoria_estoque com: id (INTEGER, chave primária), produto_id (INTEGER, referenciando produtos pelo id), quantidade_ajustada (INTEGER, que nunca pode ser zero) e registrado_em (TIMESTAMP, com valor padrão NOW()).',
          referenceSql:
            'CREATE TABLE auditoria_estoque (id INTEGER PRIMARY KEY, produto_id INTEGER REFERENCES produtos(id), quantidade_ajustada INTEGER CHECK (quantidade_ajustada <> 0), registrado_em TIMESTAMP DEFAULT NOW());',
          verifyQuery:
            "SELECT column_name, data_type, column_default FROM information_schema.columns WHERE table_name = 'auditoria_estoque' ORDER BY ordinal_position;",
          hint: 'REFERENCES + CHECK (coluna <> 0) + DEFAULT NOW(), juntos na mesma tabela.',
          explanation:
            'quantidade_ajustada <> 0 garante que todo ajuste de estoque seja um aumento ou uma redução real — nunca um ajuste "vazio" sem efeito nenhum.',
        },
        {
          id: 'u110l3e2',
          type: 'write_sql',
          expectFailure: true,
          setupSql: 'CREATE ROLE auditor LOGIN; GRANT SELECT ON produtos TO auditor; SET ROLE auditor;',
          expectedErrorPattern: /permission denied/i,
          prompt:
            "O usuário auditor só pode consultar (SELECT) a tabela produtos. Tente inserir um novo produto com id 999, nome 'Teste', categoria 'Teste', preco 10 e estoque 1. Essa consulta DEVE ser recusada.",
          hint: "INSERT INTO produtos (id, nome, categoria, preco, estoque) VALUES (999, 'Teste', 'Teste', 10, 1);",
          explanation:
            'auditor nunca recebeu permissão de INSERT — o Postgres recusa mesmo com todos os valores corretos, porque a restrição é sobre a AÇÃO, não sobre os dados em si.',
        },
      ],
    },
  ],
};
