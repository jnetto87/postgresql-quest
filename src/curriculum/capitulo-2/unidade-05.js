// Seção 2, Unidade 5: CREATE ROLE — criando usuários com login e senha

export default {
  id: 'u15',
  number: 5,
  title: 'CREATE ROLE: criando usuários',
  description: 'No Postgres, todo usuário é um papel (role). CREATE ROLE, LOGIN, PASSWORD e NOLOGIN — a base de tudo que vem depois nessa seção.',
  lessons: [
    {
      id: 'u15l1',
      title: 'O que é um papel (role) e CREATE ROLE',
      intro:
        'O Postgres não separa "usuário" de "papel" (role) — todo usuário é um papel com login habilitado. CREATE ROLE nome LOGIN; cria um papel que pode se conectar ao banco. Sem LOGIN, o papel existe, mas ninguém consegue entrar como ele (voltamos nisso na Unidade 8, pra representar grupos).',
      example: {
        setupSql: 'DROP ROLE IF EXISTS visualizador; CREATE ROLE visualizador LOGIN;',
        sql: "SELECT rolname, rolcanlogin FROM pg_roles WHERE rolname = 'visualizador';",
        caption: 'rolcanlogin mostra true — esse papel já pode se conectar como um usuário de verdade.',
      },
      exercises: [
        {
          id: 'u15l1e1',
          type: 'write_sql',
          mutates: true,
          setupSql: 'DROP ROLE IF EXISTS gerente;',
          prompt: 'Crie um papel chamado gerente que possa fazer login.',
          referenceSql: 'CREATE ROLE gerente LOGIN;',
          verifyQuery: "SELECT rolname, rolcanlogin FROM pg_roles WHERE rolname = 'gerente';",
          hint: 'CREATE ROLE nome LOGIN;',
          explanation: 'CREATE ROLE gerente LOGIN; cria o papel e já habilita login — sem essa palavra, ele existiria mas ninguém poderia se conectar como ele.',
        },
        {
          id: 'u15l1e2',
          type: 'fill_blank',
          template: 'CREATE ROLE suporte ___;',
          correctAnswers: ['LOGIN'],
          hint: 'Palavra que habilita esse papel a se conectar.',
          explanation: 'LOGIN é o que transforma um papel comum num usuário que pode de fato se conectar ao banco.',
        },
      ],
    },
    {
      id: 'u15l2',
      title: 'Senha com PASSWORD',
      intro:
        "PASSWORD 'senha' define a senha de login de um papel — o texto da senha vai entre aspas simples, igual qualquer outro texto em SQL. Por segurança, o Postgres nunca mostra a senha de volta em nenhuma consulta, nem pra quem é administrador.",
      example: {
        setupSql: "DROP ROLE IF EXISTS financeiro_user; CREATE ROLE financeiro_user LOGIN PASSWORD 'financa2024';",
        sql: "SELECT rolname, rolcanlogin FROM pg_roles WHERE rolname = 'financeiro_user';",
        caption: 'O papel foi criado com senha — mas repare que a senha em si nunca aparece em nenhuma consulta, por segurança.',
      },
      exercises: [
        {
          id: 'u15l2e1',
          type: 'write_sql',
          mutates: true,
          setupSql: 'DROP ROLE IF EXISTS auditor;',
          prompt: "Crie um papel chamado auditor, com login e senha 'auditoria2024'.",
          referenceSql: "CREATE ROLE auditor LOGIN PASSWORD 'auditoria2024';",
          verifyQuery: "SELECT rolname, rolcanlogin FROM pg_roles WHERE rolname = 'auditor';",
          hint: "CREATE ROLE nome LOGIN PASSWORD 'senha';",
          explanation: 'A senha vai sempre entre aspas simples, igual qualquer valor de texto — não existe sintaxe especial pra senha em SQL.',
        },
        {
          id: 'u15l2e2',
          type: 'find_error',
          buggyQuery: 'CREATE ROLE editor LOGIN PASSWORD senha123;',
          options: [
            { id: 'a', text: "Falta aspas simples em volta da senha: PASSWORD 'senha123'" },
            { id: 'b', text: 'PASSWORD deveria ser SENHA' },
            { id: 'c', text: 'LOGIN deveria vir depois de PASSWORD' },
            { id: 'd', text: 'Falta a palavra ROLE duas vezes' },
          ],
          correctOptionId: 'a',
          hint: 'Como todo texto em SQL precisa ser escrito?',
          explanation: 'Sem aspas, senha123 seria interpretado como um nome (de coluna ou papel), não como texto — e o Postgres recusa com erro de sintaxe.',
        },
      ],
    },
    {
      id: 'u15l3',
      title: 'NOLOGIN: papéis que não são usuários',
      intro:
        'NOLOGIN cria um papel que NÃO pode se conectar diretamente — ele existe só pra representar um conjunto de permissões (um "grupo"), que outros papéis vão herdar mais adiante. Por enquanto, guarde só o conceito: nem todo papel precisa ser uma pessoa de verdade.',
      example: {
        setupSql: 'DROP ROLE IF EXISTS equipe_rh; CREATE ROLE equipe_rh NOLOGIN;',
        sql: "SELECT rolname, rolcanlogin FROM pg_roles WHERE rolname = 'equipe_rh';",
        caption: 'rolcanlogin agora é false — ninguém consegue se conectar diretamente como equipe_rh.',
      },
      exercises: [
        {
          id: 'u15l3e1',
          type: 'write_sql',
          mutates: true,
          setupSql: 'DROP ROLE IF EXISTS equipe_ti;',
          prompt: 'Crie um papel chamado equipe_ti que NÃO pode fazer login.',
          referenceSql: 'CREATE ROLE equipe_ti NOLOGIN;',
          verifyQuery: "SELECT rolname, rolcanlogin FROM pg_roles WHERE rolname = 'equipe_ti';",
          hint: 'CREATE ROLE nome NOLOGIN;',
          explanation: 'NOLOGIN garante que esse papel nunca vai ser usado pra conectar diretamente — só pra agrupar permissões.',
        },
        {
          id: 'u15l3e2',
          type: 'fill_blank',
          template: 'CREATE ROLE equipe_marketing ___;',
          correctAnswers: ['NOLOGIN'],
          hint: 'Palavra que impede esse papel de se conectar.',
          explanation: 'NOLOGIN é o oposto de LOGIN — o papel existe no banco, mas não pode ser usado pra autenticação direta.',
        },
      ],
    },
  ],
};
