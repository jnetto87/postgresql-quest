// Seção 3, Unidade 9: LEFT JOIN, CASE WHEN e UNION

export default {
  id: 'u29',
  number: 9,
  title: 'LEFT JOIN, CASE WHEN e UNION',
  description: 'Três ferramentas de relatório: manter quem não tem correspondência, classificar linhas com condições e empilhar resultados de consultas diferentes.',
  lessons: [
    {
      id: 'u29l1',
      title: 'LEFT JOIN: ninguém fica de fora',
      intro:
        'O JOIN comum só mostra linhas que têm correspondência dos dois lados — cliente sem pedido simplesmente some do resultado. O LEFT JOIN mantém todas as linhas da tabela da esquerda e preenche com NULL onde não há correspondência. É assim que você descobre, por exemplo, quem se cadastrou e nunca comprou.',
      example: {
        sql: 'SELECT c.nome, p.id AS pedido_id FROM clientes c LEFT JOIN pedidos p ON p.cliente_id = c.id ORDER BY c.id;',
        caption: 'Todos os clientes aparecem; quem nunca fez pedido vem com pedido_id NULL.',
      },
      exercises: [
        {
          id: 'u29l1e1',
          type: 'write_sql',
          prompt: 'Mostre o nome dos clientes que nunca fizeram um pedido, usando LEFT JOIN.',
          referenceSql:
            'SELECT c.nome FROM clientes c LEFT JOIN pedidos p ON p.cliente_id = c.id WHERE p.id IS NULL;',
          hint: 'LEFT JOIN pedidos e depois WHERE p.id IS NULL — NULL marca quem não teve correspondência.',
          explanation:
            'O LEFT JOIN traz todos os clientes, com NULL nas colunas de pedidos pra quem nunca comprou. O WHERE p.id IS NULL filtra exatamente esses — no nosso banco, o Heitor Castro.',
        },
        {
          id: 'u29l1e2',
          type: 'write_sql',
          prompt:
            'Mostre o nome de todos os produtos e a quantidade total pedida de cada um (somando pedidos.quantidade), incluindo produtos que nunca foram pedidos — esses devem aparecer com total NULL ou zero. Ordene pelo nome do produto.',
          referenceSql:
            'SELECT pr.nome, SUM(p.quantidade) AS total_pedido FROM produtos pr LEFT JOIN pedidos p ON p.produto_id = pr.id GROUP BY pr.nome ORDER BY pr.nome;',
          hint: 'LEFT JOIN + GROUP BY pr.nome + SUM(p.quantidade).',
          explanation:
            'Sem o LEFT, produtos nunca pedidos (como a Mesa de Escritório e a Mochila) sumiriam do relatório. Com ele, aparecem com SUM NULL, mostrando que ninguém pediu ainda.',
        },
      ],
    },
    {
      id: 'u29l2',
      title: 'CASE WHEN: classificando linhas na consulta',
      intro:
        'CASE WHEN é o "se... então... senão" do SQL: ele testa condições em ordem e devolve um valor pra cada linha, criando uma coluna de classificação na hora. Serve pra transformar número em rótulo — faixa de preço, nível de estoque, status do cliente — sem alterar nada na tabela.',
      example: {
        sql: "SELECT nome, preco, CASE WHEN preco >= 500 THEN 'caro' WHEN preco >= 150 THEN 'médio' ELSE 'barato' END AS faixa FROM produtos ORDER BY preco DESC;",
        caption: 'Cada produto ganha um rótulo de faixa conforme o preço, calculado na própria consulta.',
      },
      exercises: [
        {
          id: 'u29l2e1',
          type: 'write_sql',
          prompt:
            "Mostre o nome e o estoque de cada produto, com uma coluna chamada situacao que vale 'sem estoque' quando estoque é 0, 'estoque baixo' quando estoque é menor que 10 e 'ok' nos outros casos. Ordene pelo nome.",
          referenceSql:
            "SELECT nome, estoque, CASE WHEN estoque = 0 THEN 'sem estoque' WHEN estoque < 10 THEN 'estoque baixo' ELSE 'ok' END AS situacao FROM produtos ORDER BY nome;",
          hint: 'CASE WHEN estoque = 0 THEN ... WHEN estoque < 10 THEN ... ELSE ... END',
          explanation:
            'As condições são testadas em ordem: primeiro o zero, depois o estoque baixo, e o ELSE captura o restante. A ordem importa — se o < 10 viesse primeiro, o zero cairia nele.',
        },
        {
          id: 'u29l2e2',
          type: 'find_error',
          buggyQuery:
            "SELECT nome, CASE WHEN preco > 500 THEN 'caro' ELSE 'barato' FROM produtos;",
          options: [
            { id: 'a', text: 'Falta o END fechando o CASE' },
            { id: 'b', text: 'CASE não pode ser usado junto com SELECT' },
            { id: 'c', text: "Os textos 'caro' e 'barato' deveriam estar sem aspas" },
            { id: 'd', text: 'WHEN precisa vir depois de ELSE' },
          ],
          correctOptionId: 'a',
          hint: 'Todo CASE aberto precisa ser fechado com uma palavra específica.',
          explanation:
            'A estrutura é CASE WHEN condição THEN valor ELSE valor END — sem o END, o Postgres não sabe onde a classificação termina e recusa a consulta.',
        },
      ],
    },
    {
      id: 'u29l3',
      title: 'UNION: empilhando resultados',
      intro:
        'UNION junta o resultado de duas consultas uma embaixo da outra, como empilhar duas listas — desde que as duas tenham o mesmo número de colunas e tipos compatíveis. Por padrão ele remove duplicados; UNION ALL mantém tudo, inclusive repetições, e costuma ser mais rápido.',
      example: {
        sql: "SELECT nome FROM clientes WHERE cidade = 'Manaus' UNION SELECT nome FROM clientes WHERE idade > 40;",
        caption: 'Uma lista só com clientes de Manaus e clientes acima de 40 anos, sem ninguém repetido.',
      },
      exercises: [
        {
          id: 'u29l3e1',
          type: 'write_sql',
          prompt:
            "Monte uma lista única de nomes: clientes que moram em 'Manaus' junto com clientes que moram em 'Recife', usando UNION.",
          referenceSql:
            "SELECT nome FROM clientes WHERE cidade = 'Manaus' UNION SELECT nome FROM clientes WHERE cidade = 'Recife';",
          hint: 'Dois SELECTs de uma coluna só, ligados por UNION.',
          explanation:
            'Os dois SELECTs devolvem uma coluna de nomes, então o UNION empilha os resultados numa lista só — e remove qualquer nome duplicado entre as duas cidades.',
        },
        {
          id: 'u29l3e2',
          type: 'fill_blank',
          template: 'SELECT nome FROM produtos WHERE estoque = 0 ___ ALL SELECT nome FROM produtos WHERE preco > 1000;',
          correctAnswers: ['UNION'],
          hint: 'Palavra que empilha os resultados de duas consultas.',
          explanation:
            'UNION ALL empilha os dois resultados mantendo duplicados — diferente do UNION comum, que elimina repetições.',
        },
      ],
    },
  ],
};
