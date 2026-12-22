// Seção 3, Unidade 3: Window Functions

export default {
  id: 'u23',
  number: 3,
  title: 'Window Functions',
  description: 'Calcular sobre um conjunto de linhas sem juntar tudo numa linha só — ranking, posição e comparações com a linha anterior.',
  lessons: [
    {
      id: 'u23l1',
      title: 'ROW_NUMBER: numerando linhas sem agrupar',
      intro:
        'GROUP BY junta várias linhas numa só. Uma window function faz o contrário: calcula algo olhando para um conjunto de linhas (a "janela"), mas mantém cada linha no resultado. ROW_NUMBER() OVER (ORDER BY ...) numera as linhas na ordem que você definir.',
      example: {
        sql: 'SELECT nome, preco, ROW_NUMBER() OVER (ORDER BY preco DESC) AS posicao FROM produtos;',
        caption: 'Cada produto continua sendo uma linha, e ganha sua posição no ranking de preço — do mais caro pro mais barato.',
      },
      exercises: [
        {
          id: 'u23l1e1',
          type: 'write_sql',
          prompt: 'Mostre o nome e o preço dos produtos, com uma coluna posicao numerando do mais barato pro mais caro.',
          referenceSql: 'SELECT nome, preco, ROW_NUMBER() OVER (ORDER BY preco) AS posicao FROM produtos ORDER BY preco;',
          hint: 'ROW_NUMBER() OVER (ORDER BY preco) AS posicao',
          explanation: 'O OVER (ORDER BY preco) define a janela: a numeração segue a ordem crescente de preço, sem agrupar nenhuma linha.',
        },
        {
          id: 'u23l1e2',
          type: 'fill_blank',
          template: 'SELECT nome, ROW_NUMBER() ___ (ORDER BY idade DESC) AS posicao FROM clientes;',
          correctAnswers: ['OVER'],
          hint: 'Palavra que abre a definição da janela.',
          explanation: 'OVER é o que transforma a função numa window function — é dentro dele que você diz como a janela é ordenada.',
        },
      ],
    },
    {
      id: 'u23l2',
      title: 'PARTITION BY: ranking dentro de cada grupo',
      intro:
        'PARTITION BY dentro do OVER divide a janela em grupos, e o cálculo recomeça do zero em cada grupo. É assim que você faz, por exemplo, o ranking de produtos mais caros dentro de cada categoria, numa consulta só.',
      example: {
        sql: 'SELECT nome, categoria, preco, RANK() OVER (PARTITION BY categoria ORDER BY preco DESC) AS posicao_na_categoria FROM produtos;',
        caption: 'A numeração recomeça em cada categoria: o produto mais caro de Eletrônicos é 1, e o mais caro de Móveis também é 1.',
      },
      exercises: [
        {
          id: 'u23l2e1',
          type: 'write_sql',
          prompt: 'Mostre nome, cidade e idade dos clientes, com uma coluna posicao que numere os mais velhos primeiro dentro de cada cidade.',
          referenceSql: 'SELECT nome, cidade, idade, ROW_NUMBER() OVER (PARTITION BY cidade ORDER BY idade DESC) AS posicao FROM clientes;',
          hint: 'PARTITION BY cidade ORDER BY idade DESC, tudo dentro do OVER.',
          explanation: 'PARTITION BY cidade cria uma janela separada por cidade — a numeração dos mais velhos recomeça em cada uma.',
        },
        {
          id: 'u23l2e2',
          type: 'find_error',
          buggyQuery: 'SELECT nome, categoria, RANK() OVER (GROUP BY categoria ORDER BY preco DESC) AS posicao FROM produtos;',
          options: [
            { id: 'a', text: 'RANK() não existe no PostgreSQL' },
            { id: 'b', text: 'Dentro do OVER se usa PARTITION BY, não GROUP BY' },
            { id: 'c', text: 'Falta um WHERE antes do OVER' },
            { id: 'd', text: 'ORDER BY não pode ficar dentro do OVER' },
          ],
          correctOptionId: 'b',
          hint: 'GROUP BY agrupa linhas; window function mantém as linhas e só divide a janela.',
          explanation: 'A divisão da janela em grupos se faz com PARTITION BY. GROUP BY é de agregação e não pode aparecer dentro do OVER.',
        },
      ],
    },
    {
      id: 'u23l3',
      title: 'LAG e soma acumulada: olhando pra linha vizinha',
      intro:
        'LAG(coluna) OVER (ORDER BY ...) traz o valor da linha anterior, ótimo pra comparar um pedido com o anterior. E uma soma com OVER (ORDER BY ...) vira soma acumulada: cada linha mostra o total até ela.',
      example: {
        sql: 'SELECT id, data_pedido, quantidade, SUM(quantidade) OVER (ORDER BY data_pedido, id) AS total_acumulado FROM pedidos;',
        caption: 'A cada pedido, o total_acumulado soma as quantidades de todos os pedidos até aquele momento.',
      },
      exercises: [
        {
          id: 'u23l3e1',
          type: 'write_sql',
          prompt: 'Mostre id, data_pedido e uma coluna pedido_anterior com a data do pedido anterior (ordenando por data_pedido e id).',
          referenceSql: 'SELECT id, data_pedido, LAG(data_pedido) OVER (ORDER BY data_pedido, id) AS pedido_anterior FROM pedidos ORDER BY data_pedido, id;',
          hint: 'LAG(data_pedido) OVER (ORDER BY data_pedido, id)',
          explanation: 'LAG olha pra linha anterior dentro da janela ordenada — na primeira linha não há anterior, então vem NULL.',
        },
        {
          id: 'u23l3e2',
          type: 'fill_blank',
          template: 'SELECT nome, preco, ___(preco) OVER (ORDER BY preco) AS soma_ate_aqui FROM produtos;',
          correctAnswers: ['SUM'],
          hint: 'Função de soma que, com OVER, vira soma acumulada.',
          explanation: 'SUM com OVER (ORDER BY ...) não junta as linhas: cada uma mostra a soma de todas até ela.',
        },
      ],
    },
  ],
};
