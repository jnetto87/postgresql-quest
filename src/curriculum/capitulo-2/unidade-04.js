// Capítulo 2, Unidade 4: CHECK — validação dentro da própria tabela

export default {
  id: 'u14',
  number: 4,
  title: 'CHECK: validação dentro da própria tabela',
  description: 'CHECK (condição) — ensinando o próprio banco a recusar dados que não fazem sentido, antes mesmo de chegarem na sua aplicação.',
  lessons: [
    {
      id: 'u14l1',
      title: 'O que é CHECK',
      intro:
        'CHECK (condição), escrito na definição de uma coluna, faz o PostgreSQL testar essa condição em todo INSERT ou UPDATE. Se a condição for falsa, o comando é recusado — o dado inválido nunca chega a entrar na tabela, não importa de onde ele veio.',
      example: {
        setupSql: 'CREATE TABLE produtos_check (id INTEGER PRIMARY KEY, preco NUMERIC CHECK (preco > 0));',
        sql: "SELECT cc.check_clause FROM information_schema.check_constraints cc JOIN information_schema.table_constraints tc ON cc.constraint_name = tc.constraint_name WHERE tc.table_name = 'produtos_check' AND cc.check_clause NOT LIKE '%IS NOT NULL%';",
        caption: 'A condição preco > 0 fica registrada na estrutura da tabela — qualquer INSERT ou UPDATE futuro vai ser testado contra ela.',
      },
      exercises: [
        {
          id: 'u14l1e1',
          type: 'write_sql',
          mutates: true,
          prompt: 'Crie uma tabela chamada pedidos_check com: id (INTEGER, chave primária) e quantidade (INTEGER, que só pode ser maior que zero).',
          referenceSql: 'CREATE TABLE pedidos_check (id INTEGER PRIMARY KEY, quantidade INTEGER CHECK (quantidade > 0));',
          verifyQuery:
            "SELECT cc.check_clause FROM information_schema.check_constraints cc JOIN information_schema.table_constraints tc ON cc.constraint_name = tc.constraint_name WHERE tc.table_name = 'pedidos_check' AND cc.check_clause NOT LIKE '%IS NOT NULL%';",
          hint: 'coluna tipo CHECK (coluna > 0)',
          explanation: 'CHECK (quantidade > 0) garante que nenhuma linha consiga ter uma quantidade zero ou negativa.',
        },
        {
          id: 'u14l1e2',
          type: 'fill_blank',
          template: 'CREATE TABLE avaliacoes_check (id INTEGER PRIMARY KEY, nota INTEGER ___ (nota BETWEEN 0 AND 10));',
          correctAnswers: ['CHECK'],
          hint: 'Palavra que define uma condição de validação pra coluna.',
          explanation: 'CHECK (condição) valida o valor da coluna contra uma condição lógica a cada INSERT ou UPDATE.',
        },
      ],
    },
    {
      id: 'u14l2',
      title: 'CHECK em ação: bloqueando dado inválido de verdade',
      intro:
        'A validação do CHECK não é decorativa — tentar inserir um valor que viola a condição é recusado pelo banco de verdade, com um erro específico.',
      example: {
        setupSql: 'CREATE TABLE produtos_check2 (id INTEGER PRIMARY KEY, preco NUMERIC CHECK (preco > 0));',
        sql: "SELECT 'Tentar inserir preço -10 nessa tabela seria recusado com: violates check constraint' AS aviso;",
        caption: 'Na próxima consulta você vai ver esse bloqueio acontecer de verdade, não só descrito.',
      },
      exercises: [
        {
          id: 'u14l2e1',
          type: 'write_sql',
          expectFailure: true,
          setupSql: 'CREATE TABLE produtos_validados (id INTEGER PRIMARY KEY, preco NUMERIC CHECK (preco > 0));',
          expectedErrorPattern: /violates check constraint/i,
          prompt: 'A tabela produtos_validados tem preco protegido por CHECK (preco > 0). Tente inserir um produto com id 1 e preço -10. Essa consulta DEVE ser recusada pelo banco.',
          hint: 'INSERT INTO produtos_validados VALUES (1, -10);',
          explanation: 'O Postgres recusa a inserção porque -10 não satisfaz preco > 0 — o CHECK está funcionando exatamente como deveria.',
        },
        {
          id: 'u14l2e2',
          type: 'find_error',
          buggyQuery: 'CREATE TABLE clientes_idade (id INTEGER PRIMARY KEY, idade INTEGER CHECK idade >= 0);',
          options: [
            { id: 'a', text: 'Falta parênteses em volta da condição: CHECK (idade >= 0)' },
            { id: 'b', text: 'CHECK deveria ser VALIDATE' },
            { id: 'c', text: '>= deveria ser =>' },
            { id: 'd', text: 'Falta a palavra CONSTRAINT' },
          ],
          correctOptionId: 'a',
          hint: 'A condição do CHECK sempre vai entre parênteses.',
          explanation: 'CHECK sempre exige parênteses em volta da condição — sem eles, é erro de sintaxe.',
        },
      ],
    },
    {
      id: 'u14l3',
      title: 'CHECK com várias colunas',
      intro:
        'Um CHECK não precisa olhar só pra uma coluna — ele pode comparar duas colunas da mesma linha entre si, garantindo uma relação lógica entre elas (por exemplo, que um preço com desconto nunca seja maior que o preço original).',
      example: {
        setupSql: 'CREATE TABLE promocoes (id INTEGER PRIMARY KEY, preco_original NUMERIC, preco_promocional NUMERIC CHECK (preco_promocional <= preco_original));',
        sql: "SELECT cc.check_clause FROM information_schema.check_constraints cc JOIN information_schema.table_constraints tc ON cc.constraint_name = tc.constraint_name WHERE tc.table_name = 'promocoes' AND cc.check_clause NOT LIKE '%IS NOT NULL%';",
        caption: 'O CHECK compara duas colunas da mesma tabela — algo que REFERENCES não conseguiria fazer.',
      },
      exercises: [
        {
          id: 'u14l3e1',
          type: 'write_sql',
          mutates: true,
          prompt:
            'Crie uma tabela chamada estoque_reservas com: id (INTEGER, chave primária), estoque_total (INTEGER) e quantidade_reservada (INTEGER), garantindo com CHECK que quantidade_reservada nunca seja maior que estoque_total.',
          referenceSql:
            'CREATE TABLE estoque_reservas (id INTEGER PRIMARY KEY, estoque_total INTEGER, quantidade_reservada INTEGER CHECK (quantidade_reservada <= estoque_total));',
          verifyQuery:
            "SELECT cc.check_clause FROM information_schema.check_constraints cc JOIN information_schema.table_constraints tc ON cc.constraint_name = tc.constraint_name WHERE tc.table_name = 'estoque_reservas' AND cc.check_clause NOT LIKE '%IS NOT NULL%';",
          hint: 'CHECK (quantidade_reservada <= estoque_total)',
          explanation: 'O CHECK compara as duas colunas da mesma linha, impedindo reservar mais do que existe em estoque.',
        },
        {
          id: 'u14l3e2',
          type: 'fill_blank',
          template: 'CREATE TABLE descontos (id INTEGER PRIMARY KEY, preco NUMERIC, preco_final NUMERIC CHECK (preco_final ___ preco));',
          correctAnswers: ['<='],
          hint: 'O preço final nunca deveria ultrapassar o preço original.',
          explanation: '<= garante que preco_final nunca seja maior que preco — uma comparação entre duas colunas da mesma linha.',
        },
      ],
    },
  ],
};
