// Seção 2, Unidade 9: Boas práticas de segurança

export default {
  id: 'u19',
  number: 9,
  title: 'Boas práticas de segurança',
  description: 'Princípio do menor privilégio, dono vs usuário comum, e um exercício final montando um usuário restrito do zero.',
  lessons: [
    {
      id: 'u19l1',
      title: 'Princípio do menor privilégio',
      intro:
        'A regra de ouro de segurança em banco de dados: conceda só o que a pessoa realmente precisa pro trabalho dela, nunca "por garantia" ou "pra não precisar mexer de novo depois". Cada permissão a mais é um risco a mais.',
      example: {
        setupSql:
          'DROP TABLE IF EXISTS dados_sensiveis; DROP ROLE IF EXISTS estagiario_priv; CREATE TABLE dados_sensiveis (id INTEGER PRIMARY KEY); CREATE ROLE estagiario_priv LOGIN; GRANT SELECT ON dados_sensiveis TO estagiario_priv;',
        sql: "SELECT privilege_type FROM information_schema.role_table_grants WHERE grantee = 'estagiario_priv';",
        caption: 'Um estagiário que só precisa consultar recebe só SELECT — nada de INSERT, UPDATE ou DELETE "de brinde".',
      },
      exercises: [
        {
          id: 'u19l1e1',
          type: 'find_error',
          buggyQuery: 'GRANT ALL PRIVILEGES ON dados_sensiveis TO estagiario_priv2;',
          options: [
            { id: 'a', text: 'Viola o menor privilégio — um estagiário que só consulta não deveria ganhar DELETE/UPDATE também' },
            { id: 'b', text: 'ALL PRIVILEGES não existe em SQL' },
            { id: 'c', text: 'Falta listar cada privilégio separado por vírgula' },
            { id: 'd', text: 'TO deveria ser FOR' },
          ],
          correctOptionId: 'a',
          hint: 'A consulta roda sem erro nenhum — o problema não é de sintaxe.',
          explanation:
            'Essa consulta funciona perfeitamente — o problema é de segurança, não de sintaxe: dar acesso total pra quem só precisa ler é desnecessário e arriscado.',
        },
        {
          id: 'u19l1e2',
          type: 'write_sql',
          mutates: true,
          setupSql:
            'DROP TABLE IF EXISTS clientes_priv; DROP ROLE IF EXISTS consultor_priv; CREATE TABLE clientes_priv (id INTEGER PRIMARY KEY); CREATE ROLE consultor_priv LOGIN;',
          prompt: 'Seguindo o princípio do menor privilégio, conceda só SELECT na tabela clientes_priv pro papel consultor_priv.',
          referenceSql: 'GRANT SELECT ON clientes_priv TO consultor_priv;',
          verifyQuery: "SELECT privilege_type FROM information_schema.role_table_grants WHERE grantee = 'consultor_priv';",
          hint: 'Só o privilégio estritamente necessário — nada a mais.',
          explanation: 'GRANT SELECT concede exatamente o necessário pra consultar, sem abrir brecha pra alterar ou apagar dados.',
        },
      ],
    },
    {
      id: 'u19l2',
      title: 'Dono da tabela vs usuário comum',
      intro:
        'Quem cria uma tabela (o OWNER) sempre tem controle total sobre ela, independente de qualquer GRANT — inclusive pra conceder e revogar permissões de outros papéis. Isso é bem diferente de um usuário comum, que só tem exatamente o que foi concedido explicitamente a ele.',
      example: {
        sql: "SELECT tablename, tableowner FROM pg_tables WHERE tablename = 'clientes';",
        caption: 'tableowner mostra quem é o dono — normalmente quem rodou o CREATE TABLE originalmente.',
      },
      exercises: [
        {
          id: 'u19l2e1',
          type: 'write_sql',
          prompt: 'Mostre o nome da tabela e o dono (tableowner) da tabela produtos.',
          referenceSql: "SELECT tablename, tableowner FROM pg_tables WHERE tablename = 'produtos';",
          hint: 'pg_tables tem as colunas tablename e tableowner.',
          explanation: 'pg_tables guarda metadados de todas as tabelas do banco, incluindo quem é o dono de cada uma.',
        },
        {
          id: 'u19l2e2',
          type: 'fill_blank',
          template: "SELECT tablename, ___ FROM pg_tables WHERE tablename = 'pedidos';",
          correctAnswers: ['tableowner'],
          hint: 'Coluna que mostra quem é dono da tabela.',
          explanation: 'tableowner é a coluna de pg_tables que identifica o dono de cada tabela.',
        },
      ],
    },
    {
      id: 'u19l3',
      title: 'Revisão final: montando um usuário restrito do zero',
      intro:
        'Juntando tudo desta seção: criar o papel, conceder só o necessário, e confirmar na prática que qualquer ação fora disso é bloqueada pelo próprio banco.',
      example: {
        sql: "SELECT rolname, rolcanlogin FROM pg_roles WHERE rolname LIKE '%demo%' OR rolname LIKE '%_h' LIMIT 5;",
        caption: 'Vários papéis que você já criou ao longo da seção — cada um com seu próprio nível de acesso.',
      },
      exercises: [
        {
          id: 'u19l3e1',
          type: 'write_sql',
          mutates: true,
          setupSql: 'DROP ROLE IF EXISTS vendedor_final;',
          prompt: 'Crie um papel chamado vendedor_final, com login.',
          referenceSql: 'CREATE ROLE vendedor_final LOGIN;',
          verifyQuery: "SELECT rolname, rolcanlogin FROM pg_roles WHERE rolname = 'vendedor_final';",
          hint: 'CREATE ROLE nome LOGIN;',
          explanation: 'O primeiro passo de qualquer usuário novo: existir como papel, com login habilitado.',
        },
        {
          id: 'u19l3e2',
          type: 'write_sql',
          expectFailure: true,
          setupSql:
            'DROP TABLE IF EXISTS pedidos_final2; DROP ROLE IF EXISTS vendedor_final2; CREATE TABLE pedidos_final2 (id INTEGER PRIMARY KEY); CREATE ROLE vendedor_final2 LOGIN; GRANT SELECT, INSERT ON pedidos_final2 TO vendedor_final2; SET ROLE vendedor_final2;',
          expectedErrorPattern: /permission denied/i,
          prompt: 'vendedor_final2 só tem SELECT e INSERT. Tente apagar um pedido (DELETE) — deve ser recusado.',
          hint: 'DELETE FROM pedidos_final2 WHERE id = 1;',
          explanation:
            'Fechando a seção: um usuário bem configurado só consegue fazer exatamente o que foi concedido a ele — nem mais, nem menos.',
        },
      ],
    },
  ],
};
