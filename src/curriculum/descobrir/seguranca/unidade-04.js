// Minicurso Segurança, Unidade 4: Auditoria e Hardening

export default {
  id: 'ms4',
  number: 4,
  title: 'Auditoria e Hardening',
  description: 'Descobrindo quem tem acesso a quê num banco que você não configurou — e um checklist prático de proteção.',
  lessons: [
    {
      id: 'ms4l1',
      title: 'Descobrindo quem tem acesso a uma tabela',
      intro:
        'Antes de corrigir qualquer permissão, você precisa saber o que já existe. information_schema.role_table_grants lista exatamente quem (grantee) tem qual privilégio (privilege_type) em qual tabela — a primeira ferramenta de qualquer auditoria de segurança.',
      example: {
        setupSql: 'CREATE ROLE analista LOGIN; GRANT SELECT ON produtos TO analista;',
        sql: "SELECT grantee, privilege_type FROM information_schema.role_table_grants WHERE table_name = 'produtos';",
        caption: 'Cada linha mostra um par grantee/privilégio — dá pra ver de uma vez quem pode fazer o quê.',
      },
      exercises: [
        {
          id: 'ms4l1e1',
          type: 'write_sql',
          mutates: true,
          setupSql: 'CREATE ROLE suporte_auditoria LOGIN; GRANT SELECT, UPDATE ON clientes TO suporte_auditoria;',
          prompt: 'Mostre o grantee e o privilege_type de todas as permissões concedidas na tabela clientes.',
          referenceSql: "SELECT grantee, privilege_type FROM information_schema.role_table_grants WHERE table_name = 'clientes';",
          verifyQuery: "SELECT grantee, privilege_type FROM information_schema.role_table_grants WHERE table_name = 'clientes' ORDER BY grantee, privilege_type;",
          hint: "SELECT grantee, privilege_type FROM information_schema.role_table_grants WHERE table_name = 'clientes';",
          explanation: 'Essa consulta é o ponto de partida de qualquer auditoria: lista, pra uma tabela específica, exatamente quem tem acesso e a quê.',
        },
        {
          id: 'ms4l1e2',
          type: 'fill_blank',
          template: 'information_schema.role_table_grants tem uma coluna chamada ___ que diz QUEM recebeu a permissão.',
          correctAnswers: ['grantee'],
          hint: 'É a coluna oposta a privilege_type.',
          explanation: 'grantee é quem recebeu a permissão (um usuário, um grupo, ou PUBLIC); privilege_type é qual permissão foi concedida.',
        },
      ],
    },
    {
      id: 'ms4l2',
      title: 'Descobrindo membros de um grupo',
      intro:
        'Permissão também se espalha por membresia de grupo (da Unidade 8 da Seção 2, lembra?). pg_auth_members mostra quem é membro de qual grupo — essencial pra auditoria, porque um usuário pode ter muito mais acesso do que os GRANTs diretos dele sugerem, só por pertencer a um grupo generoso.',
      example: {
        setupSql: 'CREATE ROLE equipe_financeiro NOLOGIN; CREATE ROLE joao LOGIN; GRANT equipe_financeiro TO joao;',
        sql: "SELECT roleid::regrole::text AS grupo, member::regrole::text AS usuario FROM pg_auth_members;",
        caption: 'joao aparece como membro de equipe_financeiro — qualquer permissão desse grupo também é dele, automaticamente.',
      },
      exercises: [
        {
          id: 'ms4l2e1',
          type: 'write_sql',
          mutates: true,
          setupSql: 'CREATE ROLE equipe_vendas NOLOGIN; CREATE ROLE maria LOGIN; GRANT equipe_vendas TO maria;',
          prompt: 'Mostre o nome do grupo e o nome do usuário de todas as associações de grupo registradas em pg_auth_members.',
          referenceSql: 'SELECT roleid::regrole::text AS grupo, member::regrole::text AS usuario FROM pg_auth_members;',
          verifyQuery: 'SELECT roleid::regrole::text AS grupo, member::regrole::text AS usuario FROM pg_auth_members ORDER BY grupo, usuario;',
          hint: 'SELECT roleid::regrole::text AS grupo, member::regrole::text AS usuario FROM pg_auth_members;',
          explanation: 'pg_auth_members guarda cada associação de grupo como uma linha — roleid é o grupo, member é quem foi adicionado a ele.',
        },
        {
          id: 'ms4l2e2',
          type: 'find_error',
          buggyQuery: '// Raciocínio de auditoria:\n"joao não tem nenhum GRANT direto na tabela x, então ele não tem acesso a ela."',
          options: [
            { id: 'a', text: 'Falso — joao pode ter acesso por herança de um grupo do qual é membro, mesmo sem GRANT direto' },
            { id: 'b', text: 'Verdadeiro — só GRANT direto concede acesso' },
            { id: 'c', text: 'Falso — todo usuário tem acesso a tudo por padrão' },
            { id: 'd', text: 'Verdadeiro, mas só se joao for superusuário' },
          ],
          correctOptionId: 'a',
          hint: 'Lembra da herança automática de grupo que você testou na Seção 2?',
          explanation: 'Uma auditoria que só olha GRANTs diretos é incompleta — precisa checar também pg_auth_members, porque herança de grupo concede acesso sem nenhum GRANT direto na tabela.',
        },
      ],
    },
    {
      id: 'ms4l3',
      title: 'Checklist prático de hardening',
      intro:
        'Juntando tudo desta unidade e da anterior: um checklist simples de proteção — (1) revogar acesso de PUBLIC em tabelas sensíveis, (2) nunca usar o usuário admin/postgres pra conexão da aplicação, (3) revisar GRANTs e membresias de grupo periodicamente, (4) desconfiar de funções SECURITY DEFINER sem validação interna. Nenhum desses é sofisticado — são hábitos.',
      example: {
        sql: "SELECT tablename, tableowner FROM pg_tables WHERE schemaname = 'public';",
        caption: 'Verificar o dono (tableowner) de cada tabela é outro hábito simples de auditoria — tabelas sensíveis não deveriam ter dono genérico ou compartilhado.',
      },
      exercises: [
        {
          id: 'ms4l3e1',
          type: 'find_error',
          buggyQuery: '// Decisão de arquitetura:\n"Nossa aplicação web vai se conectar ao banco usando o usuário postgres (superusuário), assim nunca dá erro de permissão."',
          options: [
            { id: 'a', text: 'Usar o superusuário na aplicação elimina qualquer barreira de permissão — um bug na aplicação vira um bug com acesso total ao banco' },
            { id: 'b', text: 'postgres não pode se conectar via aplicação, só via terminal' },
            { id: 'c', text: 'Essa é a prática recomendada, exatamente por nunca dar erro' },
            { id: 'd', text: 'Superusuário e usuário comum têm as mesmas permissões' },
          ],
          correctOptionId: 'a',
          hint: 'Pense no que acontece se a aplicação tiver uma falha de segurança (tipo SQL Injection) e estiver logada como superusuário.',
          explanation:
            '"Nunca dar erro de permissão" é exatamente o problema: se a aplicação tiver qualquer vulnerabilidade, o atacante herda os privilégios dela — e com superusuário, isso significa acesso total, sem nenhuma barreira no caminho.',
        },
        {
          id: 'ms4l3e2',
          type: 'fill_blank',
          template: 'Revogar PUBLIC, evitar superusuário na aplicação, e revisar GRANTs periodicamente são exemplos do princípio do menor ___.',
          correctAnswers: ['privilégio', 'privilegio'],
          hint: 'O mesmo princípio da Unidade 9 da Seção 2.',
          explanation: 'Todos esses hábitos são aplicações práticas do princípio do menor privilégio: cada usuário/aplicação só tem exatamente o acesso que precisa, nada a mais.',
        },
      ],
    },
  ],
};
