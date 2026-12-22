// Seção 3, Unidade 2: Subqueries e CTEs

export default {
  id: 'u22',
  number: 2,
  title: 'Subqueries e CTEs',
  description: 'Consultas dentro de consultas — pra filtrar com o resultado de outra pergunta, e pra nomear consultas temporárias com WITH.',
  lessons: [
    {
      id: 'u22l1',
      title: 'Subconsulta no WHERE: filtrando com outra consulta',
      intro:
        'Uma subconsulta é um SELECT inteiro escrito dentro de outra consulta. Usada com IN, ela filtra por uma lista de valores que vem do resultado de outra pergunta — em vez de você precisar saber os valores de antemão.',
      example: {
        sql: 'SELECT nome FROM clientes WHERE id IN (SELECT cliente_id FROM pedidos);',
        caption: 'A subconsulta busca todos os cliente_id que aparecem em pedidos; o IN usa essa lista pra filtrar clientes.',
      },
      exercises: [
        {
          id: 'u22l1e1',
          type: 'write_sql',
          prompt: 'Mostre o nome dos clientes que já fizeram pelo menos um pedido.',
          referenceSql: 'SELECT nome FROM clientes WHERE id IN (SELECT cliente_id FROM pedidos);',
          hint: 'WHERE id IN (SELECT ...)',
          explanation: 'A subconsulta entre parênteses roda primeiro, devolvendo a lista de cliente_id presentes em pedidos — o IN filtra clientes por essa lista.',
        },
        {
          id: 'u22l1e2',
          type: 'fill_blank',
          template: 'SELECT nome FROM produtos WHERE id ___ (SELECT produto_id FROM pedidos);',
          correctAnswers: ['IN'],
          hint: 'Palavra que filtra por uma lista de valores vinda de outra consulta.',
          explanation: 'IN compara um valor contra uma lista inteira — aqui, a lista que a subconsulta devolve.',
        },
      ],
    },
    {
      id: 'u22l2',
      title: 'Subconsulta escalar: usando um valor único',
      intro:
        'Quando a subconsulta devolve exatamente UM valor (como uma média calculada com AVG), ela pode ser usada diretamente numa comparação, no lugar de um número fixo. Isso é chamado de subconsulta escalar.',
      example: {
        sql: 'SELECT nome, preco FROM produtos WHERE preco > (SELECT AVG(preco) FROM produtos);',
        caption: 'A subconsulta calcula a média de todos os preços; o WHERE compara cada produto contra esse valor único.',
      },
      exercises: [
        {
          id: 'u22l2e1',
          type: 'write_sql',
          prompt: 'Mostre todos os dados dos produtos com preço acima da média de todos os produtos.',
          referenceSql: 'SELECT * FROM produtos WHERE preco > (SELECT AVG(preco) FROM produtos);',
          hint: 'WHERE preco > (SELECT AVG(preco) FROM produtos)',
          explanation: 'A subconsulta devolve um único número (a média) — por isso pode ser comparada diretamente com >, sem precisar de IN.',
        },
        {
          id: 'u22l2e2',
          type: 'write_sql',
          expectFailure: true,
          expectedErrorPattern: /more than one row returned by a subquery/i,
          prompt:
            "Tente mostrar o produto cujo preço é IGUAL ao preço de algum produto da categoria 'Eletrônicos', usando uma subconsulta com =. Como existem vários produtos eletrônicos, essa consulta DEVE dar erro.",
          hint: "SELECT * FROM produtos WHERE preco = (SELECT preco FROM produtos WHERE categoria = 'Eletrônicos');",
          explanation:
            '= espera um valor único dos dois lados. Como a subconsulta devolve vários preços (um por produto eletrônico), o Postgres recusa — esse é o erro clássico de confundir subconsulta de lista com subconsulta escalar.',
        },
      ],
    },
    {
      id: 'u22l3',
      title: 'CTEs com WITH: nomeando consultas temporárias',
      intro:
        'WITH nome AS (SELECT ...) cria uma Common Table Expression (CTE) — basicamente uma consulta temporária com nome, que você pode usar como se fosse uma tabela no restante do comando. É útil pra quebrar uma consulta complexa em pedaços com nome, mais fácil de ler que subconsultas aninhadas.',
      example: {
        sql: "WITH clientes_manaus AS (SELECT * FROM clientes WHERE cidade = 'Manaus') SELECT nome, idade FROM clientes_manaus;",
        caption: 'clientes_manaus existe só durante essa consulta — depois dela, some, sem deixar nenhuma tabela nova no banco.',
      },
      exercises: [
        {
          id: 'u22l3e1',
          type: 'write_sql',
          prompt:
            "Usando um CTE chamado produtos_caros (produtos com preço maior que 200), mostre só o nome desses produtos.",
          referenceSql: 'WITH produtos_caros AS (SELECT * FROM produtos WHERE preco > 200) SELECT nome FROM produtos_caros;',
          hint: 'WITH nome_do_cte AS (SELECT ...) SELECT ... FROM nome_do_cte;',
          explanation: 'O CTE produtos_caros guarda o resultado do filtro, e o SELECT final lê dele como se fosse uma tabela normal.',
        },
        {
          id: 'u22l3e2',
          type: 'fill_blank',
          template: '___ clientes_jovens AS (SELECT * FROM clientes WHERE idade < 25) SELECT nome FROM clientes_jovens;',
          correctAnswers: ['WITH'],
          hint: 'Palavra que inicia a criação de uma CTE.',
          explanation: 'WITH é a palavra-chave que declara uma ou mais CTEs antes do SELECT principal.',
        },
      ],
    },
  ],
};
