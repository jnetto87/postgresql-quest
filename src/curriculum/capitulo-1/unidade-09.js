// Unidade 9: JOIN Básico — combinando tabelas

export default {
  id: 'u9',
  number: 9,
  title: 'JOIN Básico: combinando tabelas',
  description: 'INNER JOIN, alias de tabela e a noção de chave estrangeira — finalmente usando cliente_id e produto_id pra ligar as três tabelas.',
  lessons: [
    {
      id: 'u9l1',
      title: 'INNER JOIN: ligando duas tabelas',
      intro:
        'A tabela pedidos guarda cliente_id, que aponta pra um id da tabela clientes — essa ligação é chamada de chave estrangeira. INNER JOIN combina linhas de duas tabelas usando essa ligação: pra cada pedido, ele busca o cliente correspondente. A cláusula ON diz como as linhas se conectam.',
      example: {
        sql: 'SELECT pedidos.id, clientes.nome FROM pedidos INNER JOIN clientes ON pedidos.cliente_id = clientes.id;',
        caption: 'Cada linha do resultado junta um pedido com o nome do cliente que fez aquele pedido.',
      },
      exercises: [
        {
          id: 'u9l1e1',
          type: 'write_sql',
          prompt: 'Mostre o id do pedido e o nome do cliente que fez cada pedido.',
          referenceSql: 'SELECT pedidos.id, clientes.nome FROM pedidos INNER JOIN clientes ON pedidos.cliente_id = clientes.id;',
          hint: 'FROM tabela1 INNER JOIN tabela2 ON tabela1.coluna = tabela2.coluna',
          explanation:
            'INNER JOIN busca, pra cada pedido, a linha de clientes cujo id bate com o cliente_id do pedido — e junta as duas num resultado só.',
        },
        {
          id: 'u9l1e2',
          type: 'fill_blank',
          template: 'SELECT pedidos.id, produtos.nome FROM pedidos INNER JOIN produtos ___ pedidos.produto_id = produtos.id;',
          correctAnswers: ['ON'],
          hint: 'Palavra que define como as linhas das duas tabelas se conectam.',
          explanation: 'ON define a condição de ligação entre as duas tabelas — aqui, produto_id do pedido precisa bater com o id do produto.',
        },
      ],
    },
    {
      id: 'u9l2',
      title: 'Alias de tabela',
      intro:
        'Assim como AS cria um apelido pra uma coluna, você pode dar um apelido curto pra uma tabela inteira — isso deixa a consulta bem mais enxuta quando tem JOIN envolvido, e é essencial quando duas tabelas têm colunas com o mesmo nome (como id).',
      example: {
        sql: 'SELECT p.id, c.nome FROM pedidos p INNER JOIN clientes c ON p.cliente_id = c.id;',
        caption: 'p e c são apelidos de tabela — o resultado é idêntico ao da lição anterior, só mais curto de escrever.',
      },
      exercises: [
        {
          id: 'u9l2e1',
          type: 'write_sql',
          prompt: 'Usando pe como apelido de pedidos e pr como apelido de produtos, mostre o id do pedido e o nome do produto.',
          referenceSql: 'SELECT pe.id, pr.nome FROM pedidos pe INNER JOIN produtos pr ON pe.produto_id = pr.id;',
          hint: 'FROM tabela apelido INNER JOIN outra_tabela outro_apelido ON apelido.coluna = outro_apelido.coluna',
          explanation: 'Colocar o apelido logo depois do nome da tabela (sem precisar de AS) já basta pra usá-lo no resto da consulta.',
        },
        {
          id: 'u9l2e2',
          type: 'find_error',
          buggyQuery: 'SELECT p.nome FROM produtos p INNER JOIN pedidos pe ON pe.produto_id = id;',
          options: [
            { id: 'a', text: 'id é ambíguo — existe nas duas tabelas, precisa escrever p.id' },
            { id: 'b', text: 'Falta um GROUP BY' },
            { id: 'c', text: 'INNER JOIN deveria ser OUTER JOIN' },
            { id: 'd', text: 'Falta a função COUNT' },
          ],
          correctOptionId: 'a',
          hint: 'Tanto produtos quanto pedidos têm uma coluna chamada id — qual delas o banco deveria usar aqui?',
          explanation:
            'Quando duas tabelas do JOIN têm uma coluna com o mesmo nome, escrever só "id" é ambíguo — é preciso prefixar com o apelido da tabela (p.id) pra dizer qual delas você quer.',
        },
      ],
    },
    {
      id: 'u9l3',
      title: 'Combinando JOIN com WHERE e ORDER BY',
      intro:
        'Depois de um JOIN, a consulta continua aceitando WHERE e ORDER BY normalmente — as regras são as mesmas que você já aprendeu, só que agora filtrando e ordenando colunas que vêm de tabelas diferentes.',
      example: {
        sql: "SELECT c.nome, pr.nome AS produto FROM pedidos pe INNER JOIN clientes c ON pe.cliente_id = c.id INNER JOIN produtos pr ON pe.produto_id = pr.id ORDER BY c.nome;",
        caption: 'Dois INNER JOIN na mesma consulta: pedidos liga com clientes de um lado e produtos do outro.',
      },
      exercises: [
        {
          id: 'u9l3e1',
          type: 'write_sql',
          prompt: 'Mostre o nome do cliente e o nome do produto de cada pedido feito por clientes de Manaus.',
          referenceSql:
            "SELECT c.nome, pr.nome AS produto FROM pedidos pe INNER JOIN clientes c ON pe.cliente_id = c.id INNER JOIN produtos pr ON pe.produto_id = pr.id WHERE c.cidade = 'Manaus';",
          hint: 'Depois dos dois JOIN, adicione WHERE c.cidade = ...',
          explanation: 'O WHERE roda normalmente depois do JOIN, filtrando pelas colunas de qualquer uma das tabelas combinadas.',
        },
        {
          id: 'u9l3e2',
          type: 'write_sql',
          prompt: 'Mostre o nome do cliente e a quantidade de cada pedido, ordenado pelo nome do cliente.',
          referenceSql: 'SELECT c.nome, pe.quantidade FROM pedidos pe INNER JOIN clientes c ON pe.cliente_id = c.id ORDER BY c.nome;',
          hint: 'ORDER BY funciona com colunas de qualquer tabela envolvida no JOIN.',
          explanation: 'ORDER BY c.nome ordena o resultado final pelo nome do cliente, mesmo essa coluna vindo de uma tabela diferente de quantidade.',
        },
      ],
    },
  ],
};
