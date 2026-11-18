// Seção 2, Unidade 7: SET ROLE — testando permissões na prática

export default {
  id: 'u17',
  number: 7,
  title: 'SET ROLE: testando na prática',
  description: 'Virar outro papel dentro da mesma sessão e ver, de verdade, o que ele pode e não pode fazer — sem precisar de uma segunda conexão.',
  lessons: [
    {
      id: 'u17l1',
      title: 'SET ROLE: assumindo a identidade de outro papel',
      intro:
        'SET ROLE papel; faz a sessão atual "virar" esse papel — toda ação seguinte é avaliada com as permissões DELE, não as suas. É assim que a gente vai conseguir testar, de verdade, o que um usuário restrito consegue ou não fazer.',
      example: {
        setupSql:
          'DROP TABLE IF EXISTS vendas_demo; DROP ROLE IF EXISTS vendedor_set; CREATE TABLE vendas_demo (id INTEGER PRIMARY KEY); CREATE ROLE vendedor_set LOGIN; GRANT SELECT ON vendas_demo TO vendedor_set; SET ROLE vendedor_set;',
        sql: 'SELECT current_user;',
        caption: 'current_user confirma: a sessão agora é vendedor_set, não mais o administrador.',
      },
      exercises: [
        {
          id: 'u17l1e1',
          type: 'write_sql',
          expectFailure: true,
          setupSql:
            'DROP TABLE IF EXISTS vendas_restrita; DROP ROLE IF EXISTS consultor_set; CREATE TABLE vendas_restrita (id INTEGER PRIMARY KEY); CREATE ROLE consultor_set LOGIN; GRANT SELECT ON vendas_restrita TO consultor_set; SET ROLE consultor_set;',
          expectedErrorPattern: /permission denied/i,
          prompt: 'Você virou consultor_set (só tem SELECT). Tente inserir uma linha na tabela vendas_restrita — isso DEVE ser recusado.',
          hint: 'INSERT INTO vendas_restrita VALUES (1);',
          explanation: 'consultor_set nunca recebeu permissão de INSERT — o Postgres recusa a ação, mesmo sendo um comando SQL perfeitamente válido.',
        },
        {
          id: 'u17l1e2',
          type: 'fill_blank',
          template: '___ ROLE vendedor_set;',
          correctAnswers: ['SET'],
          hint: 'Palavra que faz a sessão assumir outro papel.',
          explanation: 'SET ROLE troca a identidade da sessão atual pelo papel indicado.',
        },
      ],
    },
    {
      id: 'u17l2',
      title: 'RESET ROLE: voltando pra identidade original',
      intro:
        'Depois de testar como outro papel, RESET ROLE; devolve a sessão pro usuário original — essencial pra continuar administrando o banco normalmente depois do teste.',
      example: {
        setupSql: 'DROP ROLE IF EXISTS temp_set2; CREATE ROLE temp_set2 LOGIN; SET ROLE temp_set2; RESET ROLE;',
        sql: 'SELECT current_user;',
        caption: 'Mesmo tendo virado temp_set2 no meio do caminho, RESET ROLE devolveu a sessão pro usuário original antes dessa consulta.',
      },
      exercises: [
        {
          id: 'u17l2e1',
          type: 'write_sql',
          mutates: true,
          setupSql: 'DROP ROLE IF EXISTS temp_set3; CREATE ROLE temp_set3 LOGIN; SET ROLE temp_set3;',
          prompt: 'Você está atualmente como temp_set3. Volte pro seu usuário original.',
          referenceSql: 'RESET ROLE;',
          verifyQuery: 'SELECT current_user;',
          hint: 'RESET ROLE;',
          explanation: 'RESET ROLE devolve a sessão pro papel que fez login originalmente — o oposto de SET ROLE.',
        },
        {
          id: 'u17l2e2',
          type: 'find_error',
          buggyQuery: 'RESET CURRENT_USER;',
          options: [
            { id: 'a', text: 'O comando certo é RESET ROLE, não RESET CURRENT_USER' },
            { id: 'b', text: 'Falta um ponto e vírgula' },
            { id: 'c', text: 'RESET deveria ser SET' },
            { id: 'd', text: 'CURRENT_USER deveria estar entre aspas' },
          ],
          correctOptionId: 'a',
          hint: 'current_user é uma informação que você consulta, não um comando que você reseta.',
          explanation: 'RESET ROLE é o comando correto — current_user é só a forma de consultar quem é o usuário ativo no momento.',
        },
      ],
    },
    {
      id: 'u17l3',
      title: 'Combinando SET ROLE com uma ação (revisão prática)',
      intro:
        'Juntando tudo: criar o papel, conceder uma permissão limitada, virar esse papel com SET ROLE, e tentar uma ação — vendo na prática o que passa e o que é bloqueado.',
      example: {
        setupSql:
          "DROP TABLE IF EXISTS clientes_vip; DROP ROLE IF EXISTS atendente_set; CREATE TABLE clientes_vip (id INTEGER PRIMARY KEY, nome TEXT); INSERT INTO clientes_vip VALUES (1, 'Cliente Ouro'); CREATE ROLE atendente_set LOGIN; GRANT SELECT ON clientes_vip TO atendente_set; SET ROLE atendente_set;",
        sql: 'SELECT * FROM clientes_vip;',
        caption: 'Como atendente_set só tem SELECT, essa leitura funciona — mas um DELETE seria recusado.',
      },
      exercises: [
        {
          id: 'u17l3e1',
          type: 'write_sql',
          expectFailure: true,
          setupSql:
            'DROP TABLE IF EXISTS contratos_vip; DROP ROLE IF EXISTS juridico_set; CREATE TABLE contratos_vip (id INTEGER PRIMARY KEY); CREATE ROLE juridico_set LOGIN; GRANT SELECT ON contratos_vip TO juridico_set; SET ROLE juridico_set;',
          expectedErrorPattern: /permission denied/i,
          prompt: 'Você é juridico_set (só SELECT). Tente apagar todos os registros de contratos_vip — deve ser recusado.',
          hint: 'DELETE FROM contratos_vip;',
          explanation: 'Sem permissão de DELETE, a exclusão é recusada inteira — nem uma linha é apagada.',
        },
        {
          id: 'u17l3e2',
          type: 'write_sql',
          mutates: true,
          setupSql:
            "DROP TABLE IF EXISTS avisos_vip; DROP ROLE IF EXISTS gestor_set; CREATE TABLE avisos_vip (id INTEGER PRIMARY KEY, texto TEXT); CREATE ROLE gestor_set LOGIN; GRANT SELECT, INSERT ON avisos_vip TO gestor_set; SET ROLE gestor_set;",
          prompt: "Como gestor_set (que tem SELECT e INSERT), insira um aviso com id 1 e texto 'Reunião às 10h'.",
          referenceSql: "INSERT INTO avisos_vip VALUES (1, 'Reunião às 10h');",
          verifyQuery: 'SELECT * FROM avisos_vip;',
          hint: 'Um INSERT normal — a diferença é que agora ele roda como um papel restrito, não como admin.',
          explanation: 'Como gestor_set tem INSERT concedido, a ação permitida funciona normalmente, mesmo sendo um papel restrito.',
        },
      ],
    },
  ],
};
