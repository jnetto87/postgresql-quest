// Unidade 7: Valores Nulos e COALESCE

export default {
  id: 'u7',
  number: 7,
  title: 'Valores Nulos e COALESCE',
  description: 'IS NULL, IS NOT NULL e COALESCE — entendendo "ausência de valor" antes de somar ou contar dados.',
  lessons: [
    {
      id: 'u7l1',
      title: 'O que é NULL?',
      intro:
        'NULL representa ausência de valor — não é zero, não é texto vazio, é "não preenchido". Por isso NULL nunca se compara com o operador =; a pergunta "essa coluna tem valor?" usa IS NULL (tem ausência) ou IS NOT NULL (tem valor preenchido).',
      example: {
        sql: 'SELECT nome, categoria FROM produtos WHERE categoria IS NULL;',
        caption: 'IS NULL encontra as linhas onde aquela coluna não tem nenhum valor preenchido.',
      },
      exercises: [
        {
          id: 'u7l1e1',
          type: 'write_sql',
          prompt: 'Mostre o nome e o preço dos produtos que NÃO têm categoria definida.',
          referenceSql: 'SELECT nome, preco FROM produtos WHERE categoria IS NULL;',
          hint: 'WHERE coluna IS NULL',
          explanation:
            'WHERE categoria IS NULL filtra só as linhas em que a coluna categoria está vazia — nenhum produto com categoria preenchida aparece aqui.',
        },
        {
          id: 'u7l1e2',
          type: 'fill_blank',
          template: 'SELECT * FROM produtos WHERE categoria ___ NULL;',
          correctAnswers: ['IS'],
          hint: 'NULL não é um valor comum — não dá pra comparar com =.',
          explanation:
            'NULL não se compara com operadores normais como =. A sintaxe certa é IS NULL (ou IS NOT NULL) — por isso existe uma palavra própria pra isso.',
        },
      ],
    },
    {
      id: 'u7l2',
      title: 'IS NOT NULL e o erro mais comum',
      intro:
        'IS NOT NULL faz o oposto de IS NULL: encontra as linhas que TÊM valor preenchido naquela coluna. O erro mais comum de quem está aprendendo é tentar escrever "coluna = NULL" — isso não dá erro de sintaxe, mas nunca retorna nenhuma linha, porque NULL nunca é "igual" a nada, nem a si mesmo.',
      example: {
        sql: 'SELECT nome, categoria FROM produtos WHERE categoria IS NOT NULL ORDER BY categoria;',
        caption: 'Só os produtos com categoria preenchida aparecem, já ordenados por categoria.',
      },
      exercises: [
        {
          id: 'u7l2e1',
          type: 'write_sql',
          prompt: 'Mostre nome e categoria dos produtos que TÊM categoria definida.',
          referenceSql: 'SELECT nome, categoria FROM produtos WHERE categoria IS NOT NULL;',
          hint: 'WHERE coluna IS NOT NULL',
          explanation: 'IS NOT NULL inverte o filtro de IS NULL — só passam as linhas com valor preenchido naquela coluna.',
        },
        {
          id: 'u7l2e2',
          type: 'find_error',
          buggyQuery: 'SELECT * FROM produtos WHERE categoria = NULL;',
          options: [
            { id: 'a', text: 'NULL não se compara com =; o certo é categoria IS NULL' },
            { id: 'b', text: 'Faltam aspas em torno de NULL' },
            { id: 'c', text: 'categoria deveria se chamar categorias' },
            { id: 'd', text: 'Falta um ORDER BY no final' },
          ],
          correctOptionId: 'a',
          hint: 'Essa consulta não dá erro — mas nunca retorna nenhuma linha. Por quê?',
          explanation:
            'categoria = NULL nunca é verdadeiro, nem para linhas com categoria vazia — por isso essa consulta sempre retorna zero linhas, silenciosamente. É um dos bugs mais comuns e mais difíceis de notar em SQL.',
        },
      ],
    },
    {
      id: 'u7l3',
      title: 'COALESCE: valor padrão quando for NULL',
      intro:
        "COALESCE(coluna, 'valor padrão') devolve o valor da coluna quando ele existe, e o valor padrão quando a coluna é NULL. É útil pra exibir dados pra alguém sem mostrar \"vazio\" na tela.",
      example: {
        sql: "SELECT nome, COALESCE(categoria, 'Sem categoria') AS categoria FROM produtos;",
        caption: 'Onde a categoria é NULL, aparece o texto "Sem categoria" no lugar — o resto continua normal.',
      },
      exercises: [
        {
          id: 'u7l3e1',
          type: 'write_sql',
          prompt:
            "Mostre o nome de todos os produtos e a categoria — mas quando a categoria for nula, mostre 'Sem categoria' no lugar, com o apelido categoria.",
          referenceSql: "SELECT nome, COALESCE(categoria, 'Sem categoria') AS categoria FROM produtos;",
          hint: "COALESCE(coluna, 'valor padrão') AS apelido",
          explanation:
            "COALESCE troca o NULL por 'Sem categoria' só na exibição — os dados reais da tabela continuam intactos.",
        },
        {
          id: 'u7l3e2',
          type: 'fill_blank',
          template: "SELECT nome, ___(categoria, 'Sem categoria') FROM produtos;",
          correctAnswers: ['COALESCE'],
          hint: 'Função que devolve um valor padrão quando a coluna é NULL.',
          explanation: 'COALESCE é a função que substitui NULL por um valor padrão que você escolhe.',
        },
      ],
    },
  ],
};
