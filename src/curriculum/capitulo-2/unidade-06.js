// Seção 2, Unidade 6: GRANT e REVOKE

export default {
  id: 'u16',
  number: 6,
  title: 'GRANT e REVOKE',
  description: 'Concedendo e retirando permissões específicas numa tabela — a peça que faz um papel conseguir (ou não) fazer alguma coisa de verdade.',
  lessons: [
    {
      id: 'u16l1',
      title: 'GRANT: concedendo permissões específicas',
      intro:
        'GRANT privilegio ON tabela TO papel; concede uma ação específica — SELECT, INSERT, UPDATE ou DELETE. Um papel recém-criado não tem NENHUM privilégio em nenhuma tabela até você conceder explicitamente: o padrão do Postgres é negar tudo, não liberar tudo.',
      example: {
        setupSql:
          'DROP TABLE IF EXISTS relatorios_demo; DROP ROLE IF EXISTS leitor_demo; CREATE TABLE relatorios_demo (id INTEGER PRIMARY KEY); CREATE ROLE leitor_demo LOGIN; GRANT SELECT ON relatorios_demo TO leitor_demo;',
        sql: "SELECT privilege_type FROM information_schema.role_table_grants WHERE grantee = 'leitor_demo' AND table_name = 'relatorios_demo';",
        caption: 'role_table_grants mostra exatamente quais privilégios cada papel tem em cada tabela.',
      },
      exercises: [
        {
          id: 'u16l1e1',
          type: 'write_sql',
          mutates: true,
          setupSql:
            'DROP TABLE IF EXISTS pedidos_demo; DROP ROLE IF EXISTS vendedor_demo; CREATE TABLE pedidos_demo (id INTEGER PRIMARY KEY); CREATE ROLE vendedor_demo LOGIN;',
          prompt: 'Conceda permissão de SELECT e INSERT na tabela pedidos_demo para o papel vendedor_demo.',
          referenceSql: 'GRANT SELECT, INSERT ON pedidos_demo TO vendedor_demo;',
          verifyQuery:
            "SELECT privilege_type FROM information_schema.role_table_grants WHERE grantee = 'vendedor_demo' AND table_name = 'pedidos_demo' ORDER BY privilege_type;",
          hint: 'GRANT privilegio1, privilegio2 ON tabela TO papel;',
          explanation: 'Vários privilégios podem ser concedidos numa linha só, separados por vírgula.',
        },
        {
          id: 'u16l1e2',
          type: 'fill_blank',
          template: 'GRANT SELECT ON clientes_demo ___ consultor;',
          correctAnswers: ['TO'],
          hint: 'Palavra que indica quem está recebendo a permissão.',
          explanation: 'TO indica o papel que está recebendo o privilégio concedido pelo GRANT.',
        },
      ],
    },
    {
      id: 'u16l2',
      title: 'Múltiplos privilégios e ALL PRIVILEGES',
      intro:
        'ALL PRIVILEGES concede todos os privilégios de uma vez numa tabela (SELECT, INSERT, UPDATE, DELETE e mais) — útil pra quem realmente precisa de controle total, mas deve ser usado com cautela: lembra que isso inclui DELETE.',
      example: {
        setupSql:
          'DROP TABLE IF EXISTS estoque_demo; DROP ROLE IF EXISTS admin_demo; CREATE TABLE estoque_demo (id INTEGER PRIMARY KEY); CREATE ROLE admin_demo LOGIN; GRANT ALL PRIVILEGES ON estoque_demo TO admin_demo;',
        sql: "SELECT privilege_type FROM information_schema.role_table_grants WHERE grantee = 'admin_demo' AND table_name = 'estoque_demo' ORDER BY privilege_type;",
        caption: 'Uma lista bem maior de privilégios aparece de uma vez, incluindo DELETE e UPDATE.',
      },
      exercises: [
        {
          id: 'u16l2e1',
          type: 'write_sql',
          mutates: true,
          setupSql:
            'DROP TABLE IF EXISTS cupons_demo; DROP ROLE IF EXISTS gerente_demo; CREATE TABLE cupons_demo (id INTEGER PRIMARY KEY); CREATE ROLE gerente_demo LOGIN;',
          prompt: 'Conceda todos os privilégios na tabela cupons_demo para o papel gerente_demo.',
          referenceSql: 'GRANT ALL PRIVILEGES ON cupons_demo TO gerente_demo;',
          verifyQuery:
            "SELECT privilege_type FROM information_schema.role_table_grants WHERE grantee = 'gerente_demo' AND table_name = 'cupons_demo' ORDER BY privilege_type;",
          hint: 'GRANT ALL PRIVILEGES ON tabela TO papel;',
          explanation: 'ALL PRIVILEGES evita ter que listar cada ação separadamente quando o papel realmente precisa de acesso total.',
        },
        {
          id: 'u16l2e2',
          type: 'find_error',
          buggyQuery: 'GRANT SELECT UPDATE ON produtos_x TO analista_x;',
          options: [
            { id: 'a', text: 'Falta vírgula entre SELECT e UPDATE' },
            { id: 'b', text: 'UPDATE não é um privilégio válido' },
            { id: 'c', text: 'ON deveria ser IN' },
            { id: 'd', text: 'Falta aspas em torno de produtos_x' },
          ],
          correctOptionId: 'a',
          hint: 'Como vários privilégios são separados na mesma linha?',
          explanation: 'Sem a vírgula, o Postgres não consegue entender onde um privilégio termina e o outro começa — é erro de sintaxe.',
        },
      ],
    },
    {
      id: 'u16l3',
      title: 'REVOKE: removendo permissões',
      intro:
        'REVOKE privilegio ON tabela FROM papel; faz o inverso do GRANT — remove uma permissão que já tinha sido concedida, sem apagar o papel nem a tabela. O papel continua existindo, só perde aquela ação específica.',
      example: {
        setupSql:
          'DROP TABLE IF EXISTS relatorios_demo2; DROP ROLE IF EXISTS temp_demo; CREATE TABLE relatorios_demo2 (id INTEGER PRIMARY KEY); CREATE ROLE temp_demo LOGIN; GRANT SELECT, INSERT, UPDATE ON relatorios_demo2 TO temp_demo; REVOKE UPDATE ON relatorios_demo2 FROM temp_demo;',
        sql: "SELECT privilege_type FROM information_schema.role_table_grants WHERE grantee = 'temp_demo' AND table_name = 'relatorios_demo2' ORDER BY privilege_type;",
        caption: 'UPDATE sumiu da lista — só SELECT e INSERT continuam concedidos.',
      },
      exercises: [
        {
          id: 'u16l3e1',
          type: 'write_sql',
          mutates: true,
          setupSql:
            'DROP TABLE IF EXISTS contratos_demo; DROP ROLE IF EXISTS assistente_demo; CREATE TABLE contratos_demo (id INTEGER PRIMARY KEY); CREATE ROLE assistente_demo LOGIN; GRANT SELECT, DELETE ON contratos_demo TO assistente_demo;',
          prompt: 'Remova a permissão de DELETE de assistente_demo na tabela contratos_demo (mantendo o SELECT).',
          referenceSql: 'REVOKE DELETE ON contratos_demo FROM assistente_demo;',
          verifyQuery:
            "SELECT privilege_type FROM information_schema.role_table_grants WHERE grantee = 'assistente_demo' AND table_name = 'contratos_demo' ORDER BY privilege_type;",
          hint: 'REVOKE privilegio ON tabela FROM papel;',
          explanation: 'REVOKE remove só o privilégio listado — os outros que o papel já tinha continuam intactos.',
        },
        {
          id: 'u16l3e2',
          type: 'fill_blank',
          template: 'REVOKE INSERT ON pedidos_demo3 ___ estagiario_demo;',
          correctAnswers: ['FROM'],
          hint: 'Palavra que indica de quem a permissão está sendo retirada.',
          explanation: 'FROM indica o papel que está perdendo o privilégio — o oposto do TO usado no GRANT.',
        },
      ],
    },
  ],
};
