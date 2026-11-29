// Minicurso Segurança, Unidade 3: Escalada de Privilégio

export default {
  id: 'ms3',
  number: 3,
  title: 'Escalada de Privilégio',
  description: 'Como uma permissão generosa demais vira porta aberta — PUBLIC, SECURITY DEFINER e o custo de conceder mais do que o necessário.',
  lessons: [
    {
      id: 'ms3l1',
      title: 'PUBLIC: o grupo que todo mundo já é membro',
      intro:
        'PUBLIC não é um usuário — é um pseudo-grupo especial do Postgres do qual TODO usuário já é membro automaticamente, sem precisar de nenhum GRANT de associação. Conceder uma permissão a PUBLIC é conceder pra qualquer usuário que já existe ou que ainda vai ser criado — é fácil esquecer disso e deixar uma porta aberta sem perceber.',
      example: {
        setupSql: 'CREATE TABLE relatorio_vendas (id INTEGER PRIMARY KEY, valor NUMERIC); GRANT SELECT ON relatorio_vendas TO PUBLIC;',
        sql: "SELECT grantee, privilege_type FROM information_schema.role_table_grants WHERE table_name = 'relatorio_vendas';",
        caption: 'grantee aparece como "PUBLIC" — não é o nome de uma pessoa, é literalmente "todo mundo".',
      },
      exercises: [
        {
          id: 'ms3l1e1',
          type: 'write_sql',
          mutates: true,
          setupSql: 'CREATE TABLE dados_sensiveis (id INTEGER PRIMARY KEY, informacao TEXT);',
          prompt: 'Conceda permissão de SELECT na tabela dados_sensiveis para PUBLIC (todo mundo).',
          referenceSql: 'GRANT SELECT ON dados_sensiveis TO PUBLIC;',
          verifyQuery:
            "SELECT grantee, privilege_type FROM information_schema.role_table_grants WHERE table_name = 'dados_sensiveis' AND grantee = 'PUBLIC';",
          hint: 'GRANT SELECT ON tabela TO PUBLIC;',
          explanation: 'GRANT ... TO PUBLIC concede a permissão a todo usuário existente e também a qualquer usuário criado no futuro — sem exceção.',
        },
        {
          id: 'ms3l1e2',
          type: 'find_error',
          buggyQuery: 'GRANT SELECT ON dados_financeiros TO PUBLIC; -- "só vou dar leitura pro time de suporte"',
          options: [
            { id: 'a', text: 'PUBLIC não é "o time de suporte" — é literalmente todo usuário do banco, atual e futuro' },
            { id: 'b', text: 'GRANT não aceita SELECT, só INSERT' },
            { id: 'c', text: 'Falta a palavra ROLE antes de PUBLIC' },
            { id: 'd', text: 'SELECT deveria ser ALL' },
          ],
          correctOptionId: 'a',
          hint: 'O comentário no código revela a intenção — ela bate com o que PUBLIC realmente significa?',
          explanation: 'Esse é o erro de configuração mais comum: achar que PUBLIC significa um grupo específico, quando na verdade significa literalmente todo mundo.',
        },
      ],
    },
    {
      id: 'ms3l2',
      title: 'Funções com privilégio emprestado',
      intro:
        'Uma função normalmente roda com as permissões de quem a CHAMA. Mas uma função marcada SECURITY DEFINER roda com as permissões de quem a CRIOU — mesmo que quem chame seja um usuário bem mais restrito. Isso é útil (permite dar acesso controlado a uma ação específica, sem dar acesso total à tabela), mas perigoso se a função não validar direito o que está fazendo.',
      example: {
        sql: "SELECT 'Uma função SECURITY DEFINER criada pelo dono do banco roda com OS PRIVILÉGIOS DO DONO, mesmo chamada por um usuário comum' AS conceito;",
        caption: 'É como dar a alguém uma chave mestra emprestada só pra abrir uma porta específica — só que se a fechadura da função tiver defeito, a chave mestra inteira fica exposta.',
      },
      exercises: [
        {
          id: 'ms3l2e1',
          type: 'find_error',
          buggyQuery:
            '// Função criada pelo administrador (dono do banco), SECURITY DEFINER:\nCREATE FUNCTION apagar_qualquer_pedido(id_pedido INTEGER) RETURNS VOID\nSECURITY DEFINER\nAS $$ DELETE FROM pedidos WHERE id = id_pedido; $$ LANGUAGE SQL;\n-- Liberada pra qualquer usuário comum chamar',
          options: [
            { id: 'a', text: 'Como roda com os privilégios de quem criou, qualquer usuário comum que a chame consegue apagar QUALQUER pedido, mesmo sem ter permissão de DELETE direto na tabela' },
            { id: 'b', text: 'SECURITY DEFINER não existe em PostgreSQL' },
            { id: 'c', text: 'RETURNS VOID deveria ser RETURNS INTEGER' },
            { id: 'd', text: 'Funções não podem rodar DELETE' },
          ],
          correctOptionId: 'a',
          hint: 'Quem tem a permissão de verdade aqui — quem chama a função, ou quem a criou?',
          explanation:
            'Essa função "empresta" o privilégio de quem a criou (geralmente mais poderoso) pra qualquer um que a chame — se não houver nenhuma checagem interna de quem pode apagar o quê, vira uma porta de escalada de privilégio.',
        },
        {
          id: 'ms3l2e2',
          type: 'fill_blank',
          template: 'Uma função SECURITY DEFINER roda com os privilégios de quem a ___, não de quem a chama.',
          correctAnswers: ['criou', 'criador'],
          hint: 'É o oposto do comportamento padrão de uma função comum.',
          explanation: 'SECURITY DEFINER inverte o padrão: em vez de rodar com o privilégio de quem chama, roda com o privilégio de quem criou a função.',
        },
      ],
    },
    {
      id: 'ms3l3',
      title: 'Fechando a porta: REVOKE de PUBLIC',
      intro:
        'Como PUBLIC é tão fácil de conceder sem perceber, uma prática comum de hardening é revogar explicitamente qualquer acesso de PUBLIC em tabelas sensíveis, e só depois conceder pontualmente pros usuários/grupos que realmente precisam — invertendo a lógica de "aberto por padrão" pra "fechado por padrão".',
      example: {
        setupSql: 'CREATE TABLE folha_pagamento (id INTEGER PRIMARY KEY, salario NUMERIC); GRANT SELECT ON folha_pagamento TO PUBLIC;',
        sql: "SELECT grantee FROM information_schema.role_table_grants WHERE table_name = 'folha_pagamento';",
        caption: 'Antes do REVOKE, PUBLIC aparece com acesso — exatamente o que vamos fechar no exercício.',
      },
      exercises: [
        {
          id: 'ms3l3e1',
          type: 'write_sql',
          mutates: true,
          setupSql: 'CREATE TABLE folha_pagamento (id INTEGER PRIMARY KEY, salario NUMERIC); GRANT SELECT ON folha_pagamento TO PUBLIC;',
          prompt: 'Revogue o acesso de SELECT de PUBLIC na tabela folha_pagamento.',
          referenceSql: 'REVOKE SELECT ON folha_pagamento FROM PUBLIC;',
          verifyQuery:
            "SELECT grantee FROM information_schema.role_table_grants WHERE table_name = 'folha_pagamento' AND grantee = 'PUBLIC';",
          hint: 'REVOKE SELECT ON tabela FROM PUBLIC;',
          explanation: 'REVOKE ... FROM PUBLIC fecha o acesso geral — depois disso, nenhum usuário tem a permissão a menos que seja concedida pontualmente pra ele ou pro grupo certo.',
        },
        {
          id: 'ms3l3e2',
          type: 'fill_blank',
          template: 'Hardening de permissões costuma inverter a lógica padrão: de "aberto a menos que negado" pra "___ a menos que concedido".',
          correctAnswers: ['fechado', 'negado', 'bloqueado'],
          hint: 'É o oposto do que PUBLIC generoso representa.',
          explanation: 'Fechado por padrão (negar tudo, conceder só o necessário) é o princípio do menor privilégio aplicado na prática.',
        },
      ],
    },
  ],
};
