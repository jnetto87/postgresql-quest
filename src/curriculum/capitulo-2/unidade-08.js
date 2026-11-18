// Seção 2, Unidade 8: Papéis de grupo e herança de permissão

export default {
  id: 'u18',
  number: 8,
  title: 'Papéis de grupo e herança',
  description: 'Em vez de repetir GRANT pra cada usuário novo, conceda uma vez pro grupo — e deixe os usuários herdarem automaticamente.',
  lessons: [
    {
      id: 'u18l1',
      title: 'Papel de grupo: NOLOGIN representando um conjunto de permissões',
      intro:
        'Em vez de dar GRANT direto pra cada usuário, cria-se um papel NOLOGIN representando um "grupo" (como equipe_vendas), concede as permissões pro grupo uma única vez, e depois qualquer usuário pode virar membro dele.',
      example: {
        setupSql:
          'DROP TABLE IF EXISTS pedidos_grupo; DROP ROLE IF EXISTS equipe_vendas_demo; CREATE TABLE pedidos_grupo (id INTEGER PRIMARY KEY); CREATE ROLE equipe_vendas_demo NOLOGIN; GRANT SELECT, INSERT ON pedidos_grupo TO equipe_vendas_demo;',
        sql: "SELECT privilege_type FROM information_schema.role_table_grants WHERE grantee = 'equipe_vendas_demo' ORDER BY privilege_type;",
        caption: 'O grupo já tem as permissões concedidas — mesmo sem nenhum usuário ainda vinculado a ele.',
      },
      exercises: [
        {
          id: 'u18l1e1',
          type: 'write_sql',
          mutates: true,
          setupSql: 'DROP ROLE IF EXISTS equipe_financeiro_demo;',
          prompt: 'Crie um papel de grupo chamado equipe_financeiro_demo, sem permissão de login.',
          referenceSql: 'CREATE ROLE equipe_financeiro_demo NOLOGIN;',
          verifyQuery: "SELECT rolname, rolcanlogin FROM pg_roles WHERE rolname = 'equipe_financeiro_demo';",
          hint: 'CREATE ROLE nome NOLOGIN;',
          explanation: 'Um papel de grupo nunca precisa de LOGIN — ele só existe pra agrupar permissões que outros papéis vão herdar.',
        },
        {
          id: 'u18l1e2',
          type: 'write_sql',
          mutates: true,
          setupSql:
            'DROP TABLE IF EXISTS relatorios_grupo; DROP ROLE IF EXISTS equipe_financeiro_demo2; CREATE TABLE relatorios_grupo (id INTEGER PRIMARY KEY); CREATE ROLE equipe_financeiro_demo2 NOLOGIN;',
          prompt: 'Conceda SELECT na tabela relatorios_grupo pro papel de grupo equipe_financeiro_demo2.',
          referenceSql: 'GRANT SELECT ON relatorios_grupo TO equipe_financeiro_demo2;',
          verifyQuery: "SELECT privilege_type FROM information_schema.role_table_grants WHERE grantee = 'equipe_financeiro_demo2';",
          hint: 'O GRANT funciona igual pra papel de grupo e pra usuário comum.',
          explanation: 'Conceder permissão a um papel de grupo é idêntico a conceder a um usuário — a diferença aparece na herança, na próxima lição.',
        },
      ],
    },
    {
      id: 'u18l2',
      title: 'GRANT role TO role: herdando permissões de um grupo',
      intro:
        'GRANT grupo TO usuario; faz o usuário "herdar" todas as permissões do grupo automaticamente — sem precisar repetir GRANT tabela por tabela pra cada novo usuário que entra na equipe.',
      example: {
        setupSql:
          'DROP TABLE IF EXISTS vendas_heranca; DROP ROLE IF EXISTS equipe_vendas_h; DROP ROLE IF EXISTS novo_vendedor_h; CREATE TABLE vendas_heranca (id INTEGER PRIMARY KEY); CREATE ROLE equipe_vendas_h NOLOGIN; GRANT SELECT, INSERT ON vendas_heranca TO equipe_vendas_h; CREATE ROLE novo_vendedor_h LOGIN; GRANT equipe_vendas_h TO novo_vendedor_h;',
        sql: "SELECT roleid::regrole::text AS grupo, member::regrole::text AS usuario FROM pg_auth_members WHERE member::regrole::text = 'novo_vendedor_h';",
        caption: 'pg_auth_members registra a herança: novo_vendedor_h agora é membro de equipe_vendas_h.',
      },
      exercises: [
        {
          id: 'u18l2e1',
          type: 'write_sql',
          mutates: true,
          setupSql:
            'DROP ROLE IF EXISTS equipe_suporte_h; DROP ROLE IF EXISTS novo_atendente_h; CREATE ROLE equipe_suporte_h NOLOGIN; CREATE ROLE novo_atendente_h LOGIN;',
          prompt: 'Faça novo_atendente_h herdar as permissões do papel de grupo equipe_suporte_h.',
          referenceSql: 'GRANT equipe_suporte_h TO novo_atendente_h;',
          verifyQuery: "SELECT roleid::regrole::text AS grupo FROM pg_auth_members WHERE member::regrole::text = 'novo_atendente_h';",
          hint: 'GRANT grupo TO usuario; — mesma sintaxe de conceder privilégio numa tabela, só que entre dois papéis.',
          explanation: 'Quando o alvo do GRANT é outro papel (não uma tabela), o efeito é herança: o usuário passa a ter tudo que o grupo tem.',
        },
        {
          id: 'u18l2e2',
          type: 'fill_blank',
          template: 'GRANT equipe_rh_h ___ novo_funcionario_h;',
          correctAnswers: ['TO'],
          hint: 'Mesma palavra usada pra conceder um privilégio numa tabela.',
          explanation: 'TO funciona igual tanto pra GRANT privilegio ON tabela quanto pra GRANT grupo — sempre indica quem está recebendo.',
        },
      ],
    },
    {
      id: 'u18l3',
      title: 'Testando a herança na prática',
      intro:
        'Um usuário que herdou de um grupo pode usar as permissões do grupo imediatamente, sem precisar de nenhum GRANT direto adicional — vamos confirmar isso tentando uma ação de verdade.',
      example: {
        setupSql:
          'DROP TABLE IF EXISTS estoque_heranca; DROP ROLE IF EXISTS equipe_estoque_h; DROP ROLE IF EXISTS func_estoque_h; CREATE TABLE estoque_heranca (id INTEGER PRIMARY KEY); CREATE ROLE equipe_estoque_h NOLOGIN; GRANT SELECT ON estoque_heranca TO equipe_estoque_h; CREATE ROLE func_estoque_h LOGIN; GRANT equipe_estoque_h TO func_estoque_h; SET ROLE func_estoque_h;',
        sql: 'SELECT * FROM estoque_heranca;',
        caption: 'func_estoque_h nunca recebeu GRANT direto nessa tabela — a permissão veio inteira por herança do grupo.',
      },
      exercises: [
        {
          id: 'u18l3e1',
          type: 'write_sql',
          expectFailure: true,
          setupSql:
            'DROP TABLE IF EXISTS financeiro_heranca; DROP ROLE IF EXISTS equipe_fin_h; DROP ROLE IF EXISTS func_fin_h; CREATE TABLE financeiro_heranca (id INTEGER PRIMARY KEY); CREATE ROLE equipe_fin_h NOLOGIN; GRANT SELECT ON financeiro_heranca TO equipe_fin_h; CREATE ROLE func_fin_h LOGIN; GRANT equipe_fin_h TO func_fin_h; SET ROLE func_fin_h;',
          expectedErrorPattern: /permission denied/i,
          prompt: 'func_fin_h herdou só SELECT do grupo equipe_fin_h. Tente inserir uma linha em financeiro_heranca — deve ser recusado.',
          hint: 'INSERT INTO financeiro_heranca VALUES (1);',
          explanation: 'A herança só repassa o que o grupo realmente tem — como o grupo só tinha SELECT, o INSERT continua bloqueado.',
        },
        {
          id: 'u18l3e2',
          type: 'find_error',
          buggyQuery: 'GRANT TO equipe_estoque_h2 func_estoque_h2;',
          options: [
            { id: 'a', text: 'A ordem está errada: o certo é GRANT equipe_estoque_h2 TO func_estoque_h2' },
            { id: 'b', text: 'Falta a palavra ROLE antes dos dois nomes' },
            { id: 'c', text: 'TO deveria ser FROM' },
            { id: 'd', text: 'Falta GRANT duas vezes' },
          ],
          correctOptionId: 'a',
          hint: 'O que vem primeiro: quem concede ou quem recebe?',
          explanation: 'GRANT sempre segue a ordem: o que está sendo concedido primeiro, TO depois, e só então quem recebe.',
        },
      ],
    },
  ],
};
