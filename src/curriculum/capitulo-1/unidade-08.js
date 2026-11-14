// Unidade 8: Funções de Agregação e GROUP BY

export default {
  id: 'u8',
  number: 8,
  title: 'Funções de Agregação e GROUP BY',
  description: 'COUNT, SUM, AVG, MAX, MIN, GROUP BY e HAVING — resumindo muitas linhas em números que respondem perguntas de verdade.',
  lessons: [
    {
      id: 'u8l1',
      title: 'COUNT e SUM — e o cuidado com NULL',
      intro:
        'COUNT(*) conta todas as linhas, não importa o que tenha dentro. COUNT(coluna) conta só as linhas em que aquela coluna NÃO é NULL — por isso os dois podem dar números diferentes na mesma tabela. SUM soma os valores de uma coluna numérica.',
      example: {
        sql: 'SELECT COUNT(*) AS total_produtos, COUNT(categoria) AS com_categoria FROM produtos;',
        caption: 'total_produtos conta tudo; com_categoria ignora a linha com categoria NULL — por isso os números são diferentes.',
      },
      exercises: [
        {
          id: 'u8l1e1',
          type: 'write_sql',
          prompt: 'Mostre quantos clientes existem ao todo, com o apelido total.',
          referenceSql: 'SELECT COUNT(*) AS total FROM clientes;',
          hint: 'COUNT(*) AS apelido',
          explanation: 'COUNT(*) conta todas as linhas da tabela, sem olhar pra nenhuma coluna específica.',
        },
        {
          id: 'u8l1e2',
          type: 'fill_blank',
          template: 'SELECT ___(preco) AS soma_precos FROM produtos;',
          correctAnswers: ['SUM'],
          hint: 'Função que soma os valores de uma coluna numérica.',
          explanation: 'SUM(preco) soma o valor da coluna preco de todas as linhas retornadas.',
        },
      ],
    },
    {
      id: 'u8l2',
      title: 'AVG, MAX e MIN',
      intro:
        'AVG calcula a média de uma coluna numérica. MAX encontra o maior valor, MIN encontra o menor. Assim como COUNT e SUM, essas funções sempre resumem várias linhas num número só.',
      example: {
        sql: 'SELECT AVG(preco) AS preco_medio, MAX(preco) AS mais_caro, MIN(preco) AS mais_barato FROM produtos;',
        caption: 'As três funções rodam ao mesmo tempo, cada uma resumindo a coluna preco de um jeito diferente.',
      },
      exercises: [
        {
          id: 'u8l2e1',
          type: 'write_sql',
          prompt: 'Mostre a idade média dos clientes, com o apelido idade_media.',
          referenceSql: 'SELECT AVG(idade) AS idade_media FROM clientes;',
          hint: 'AVG(coluna) AS apelido',
          explanation: 'AVG(idade) soma todas as idades e divide pela quantidade de clientes — a média.',
        },
        {
          id: 'u8l2e2',
          type: 'find_error',
          buggyQuery: 'SELECT MAX(preco) AS mais_caro FROM produtos WHERE preco = MAX(preco);',
          options: [
            { id: 'a', text: 'Função de agregação (MAX) não pode ser usada dentro do WHERE' },
            { id: 'b', text: 'Falta um GROUP BY antes do WHERE' },
            { id: 'c', text: 'MAX deveria se chamar MAXIMUM' },
            { id: 'd', text: 'Falta ORDER BY no final' },
          ],
          correctOptionId: 'a',
          hint: 'WHERE filtra ANTES de agregar — ele ainda não sabe o que é MAX(preco) nesse momento.',
          explanation:
            'O WHERE roda antes das funções de agregação serem calculadas, então ele não pode usar MAX(preco) como condição. Esse tipo de comparação pede outra ferramenta (subconsulta), fora do escopo desta unidade.',
        },
      ],
    },
    {
      id: 'u8l3',
      title: 'GROUP BY e HAVING',
      intro:
        'GROUP BY agrupa linhas que têm o mesmo valor numa coluna, e as funções de agregação passam a calcular por grupo em vez de pela tabela inteira. HAVING filtra esses GRUPOS depois de formados — diferente de WHERE, que filtra linhas individuais antes de agrupar.',
      example: {
        sql: "SELECT categoria, COUNT(*) AS total FROM produtos WHERE categoria IS NOT NULL GROUP BY categoria;",
        caption: 'Cada categoria vira um grupo, e COUNT(*) conta quantos produtos caem em cada grupo.',
      },
      exercises: [
        {
          id: 'u8l3e1',
          type: 'write_sql',
          prompt: 'Mostre cada cidade dos clientes e quantos clientes moram nela, com o apelido total.',
          referenceSql: 'SELECT cidade, COUNT(*) AS total FROM clientes GROUP BY cidade;',
          hint: 'GROUP BY cidade + COUNT(*) AS total',
          explanation: 'GROUP BY cidade separa os clientes em grupos por cidade, e COUNT(*) conta quantos existem em cada grupo.',
        },
        {
          id: 'u8l3e2',
          type: 'fill_blank',
          template: 'SELECT categoria, COUNT(*) FROM produtos GROUP BY categoria ___ COUNT(*) > 1;',
          correctAnswers: ['HAVING'],
          hint: 'Filtra grupos já formados — não confundir com WHERE.',
          explanation: 'HAVING filtra os grupos depois que o GROUP BY já os formou — aqui, só passam categorias com mais de 1 produto.',
        },
      ],
    },
  ],
};
