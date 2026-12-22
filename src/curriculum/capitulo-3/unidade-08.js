// Seção 3, Unidade 8: Transações (BEGIN/COMMIT/ROLLBACK/SAVEPOINT)

export default {
  id: 'u28',
  number: 8,
  title: 'Transações: tudo ou nada',
  description: 'BEGIN, COMMIT, ROLLBACK e SAVEPOINT — pra agrupar comandos que só fazem sentido juntos, sem deixar o banco pela metade.',
  lessons: [
    {
      id: 'u28l1',
      title: 'BEGIN e COMMIT: confirmando um conjunto de comandos',
      intro:
        'Uma transação agrupa vários comandos num bloco só: ou todos valem, ou nenhum vale. BEGIN abre o bloco, e COMMIT confirma tudo de uma vez. É o que garante, por exemplo, que baixar o estoque e registrar o pedido aconteçam juntos — nunca um sem o outro.',
      example: {
        sql: 'BEGIN; UPDATE produtos SET estoque = estoque - 1 WHERE id = 2; INSERT INTO pedidos (id, cliente_id, produto_id, quantidade, data_pedido) VALUES (11, 8, 2, 1, CURRENT_DATE); COMMIT;',
        caption: 'Estoque baixado e pedido registrado no mesmo bloco: o COMMIT confirma os dois juntos.',
      },
      exercises: [
        {
          id: 'u28l1e1',
          type: 'write_sql',
          mutates: true,
          prompt:
            'Numa transação só: baixe o estoque do produto 1 em 1 unidade e registre um pedido novo com id 11, cliente_id 8, produto_id 1, quantidade 1 e data_pedido 2024-06-01. Confirme com COMMIT.',
          referenceSql:
            "BEGIN; UPDATE produtos SET estoque = estoque - 1 WHERE id = 1; INSERT INTO pedidos (id, cliente_id, produto_id, quantidade, data_pedido) VALUES (11, 8, 1, 1, '2024-06-01'); COMMIT;",
          verifyQuery:
            'SELECT (SELECT estoque FROM produtos WHERE id = 1) AS estoque_produto_1, (SELECT COUNT(*) FROM pedidos WHERE id = 11) AS pedido_criado;',
          hint: 'BEGIN; ... UPDATE ...; INSERT ...; COMMIT;',
          explanation:
            'Os dois comandos rodam dentro do mesmo bloco e o COMMIT confirma os dois juntos — se algo falhasse no meio, nada ficaria gravado pela metade.',
        },
        {
          id: 'u28l1e2',
          type: 'fill_blank',
          template: 'BEGIN; UPDATE produtos SET preco = preco * 1.10 WHERE categoria = \'Móveis\'; ___;',
          correctAnswers: ['COMMIT'],
          hint: 'Palavra que confirma e grava a transação.',
          explanation: 'COMMIT encerra a transação gravando todas as alterações feitas desde o BEGIN.',
        },
      ],
    },
    {
      id: 'u28l2',
      title: 'ROLLBACK: desfazendo sem deixar rastro',
      intro:
        'ROLLBACK é o botão de desfazer da transação: tudo que foi alterado desde o BEGIN volta ao estado anterior, como se nada tivesse acontecido. É perfeito pra testar um comando perigoso com segurança — você roda, confere o resultado e desfaz antes de confirmar.',
      example: {
        sql: 'BEGIN; DELETE FROM pedidos WHERE cliente_id = 1; ROLLBACK;',
        caption: 'Os pedidos do cliente 1 foram apagados dentro da transação, mas o ROLLBACK trouxe todos de volta.',
      },
      exercises: [
        {
          id: 'u28l2e1',
          type: 'write_sql',
          mutates: true,
          prompt:
            'Abra uma transação, apague todos os pedidos do cliente 1 e depois desfaça tudo com ROLLBACK. No final, os pedidos do cliente 1 devem continuar existindo.',
          referenceSql: 'BEGIN; DELETE FROM pedidos WHERE cliente_id = 1; ROLLBACK;',
          verifyQuery: 'SELECT COUNT(*) AS pedidos_cliente_1 FROM pedidos WHERE cliente_id = 1;',
          hint: 'BEGIN; DELETE ...; ROLLBACK;',
          explanation:
            'O DELETE até rodou dentro da transação, mas o ROLLBACK desfez tudo — a contagem final continua sendo os 3 pedidos originais do cliente 1.',
        },
        {
          id: 'u28l2e2',
          type: 'find_error',
          buggyQuery: 'UPDATE produtos SET preco = 0; ROLLBACK;',
          options: [
            { id: 'a', text: 'Sem BEGIN antes, o UPDATE já foi confirmado sozinho e o ROLLBACK não desfaz nada' },
            { id: 'b', text: 'ROLLBACK só funciona depois de DELETE, não de UPDATE' },
            { id: 'c', text: 'preco não pode receber o valor 0' },
            { id: 'd', text: 'Falta um ponto e vírgula entre os dois comandos' },
          ],
          correctOptionId: 'a',
          hint: 'Fora de uma transação explícita, cada comando se confirma sozinho.',
          explanation:
            'Sem BEGIN, o Postgres roda em autocommit: cada comando é confirmado na hora. Quando o ROLLBACK chega, não existe transação aberta pra desfazer — e todos os preços já viraram 0.',
        },
      ],
    },
    {
      id: 'u28l3',
      title: 'SAVEPOINT: desfazendo só um pedaço',
      intro:
        'SAVEPOINT marca um ponto dentro da transação pra onde você pode voltar sem desfazer tudo: ROLLBACK TO nome_do_ponto desfaz só o que veio depois da marca, e o restante da transação continua valendo até o COMMIT. É útil quando uma etapa pode falhar sem condenar o bloco inteiro.',
      example: {
        sql: 'BEGIN; UPDATE produtos SET estoque = estoque - 1 WHERE id = 2; SAVEPOINT depois_da_baixa; UPDATE produtos SET estoque = estoque - 100 WHERE id = 3; ROLLBACK TO depois_da_baixa; COMMIT;',
        caption: 'A baixa exagerada no produto 3 foi desfeita, mas a baixa do produto 2 foi confirmada no COMMIT.',
      },
      exercises: [
        {
          id: 'u28l3e1',
          type: 'write_sql',
          mutates: true,
          prompt:
            'Numa transação: baixe o estoque do produto 2 em 1, crie um SAVEPOINT chamado marco, baixe o estoque do produto 3 em 5, volte pro marco com ROLLBACK TO marco e confirme com COMMIT. Só a baixa do produto 2 deve valer.',
          referenceSql:
            'BEGIN; UPDATE produtos SET estoque = estoque - 1 WHERE id = 2; SAVEPOINT marco; UPDATE produtos SET estoque = estoque - 5 WHERE id = 3; ROLLBACK TO marco; COMMIT;',
          verifyQuery: 'SELECT id, estoque FROM produtos WHERE id IN (2, 3) ORDER BY id;',
          hint: 'BEGIN; UPDATE produto 2; SAVEPOINT marco; UPDATE produto 3; ROLLBACK TO marco; COMMIT;',
          explanation:
            'O ROLLBACK TO marco desfez apenas a baixa do produto 3, feita depois do SAVEPOINT. A baixa do produto 2, anterior à marca, foi confirmada pelo COMMIT.',
        },
        {
          id: 'u28l3e2',
          type: 'fill_blank',
          template: 'BEGIN; DELETE FROM pedidos WHERE id = 10; ___ antes_de_apagar; DELETE FROM pedidos WHERE id = 9; ROLLBACK TO antes_de_apagar; COMMIT;',
          correctAnswers: ['SAVEPOINT'],
          hint: 'Palavra que marca um ponto de retorno dentro da transação.',
          explanation:
            'SAVEPOINT antes_de_apagar marca o ponto; o ROLLBACK TO volta até ele, desfazendo só a exclusão do pedido 9 e mantendo a do pedido 10.',
        },
      ],
    },
  ],
};
