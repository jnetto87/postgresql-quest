// Seção 3, Unidade 10: Avaliação Final — consultas avançadas combinadas

export default {
  id: 'u30',
  number: 10,
  title: 'Avaliação Final da Seção 3',
  description: 'Desafios de negócio misturando a seção inteira: modelagem, subqueries e CTEs, window functions, JSONB, views, triggers, índices, transações e LEFT JOIN com CASE.',
  lessons: [
    {
      id: 'u30l1',
      title: 'Revisão: ranking e dados flexíveis',
      intro:
        'Window functions e JSONB foram as ferramentas novas de leitura desta seção: uma pra ranquear sem agrupar, outra pra guardar dados flexíveis dentro da coluna. Num relatório de verdade, as duas aparecem juntas o tempo todo.',
      example: {
        sql: 'SELECT nome, categoria, preco, RANK() OVER (PARTITION BY categoria ORDER BY preco DESC) AS posicao FROM produtos WHERE categoria IS NOT NULL;',
        caption: 'RANK() numera os produtos do mais caro pro mais barato dentro de cada categoria, sem esconder nenhuma linha.',
      },
      exercises: [
        {
          id: 'u30l1e1',
          type: 'write_sql',
          prompt:
            'A loja quer o ranking de preços por categoria: mostre nome, categoria, preco e uma coluna posicao com ROW_NUMBER() ordenando do produto mais caro pro mais barato dentro de cada categoria. Ignore produtos sem categoria.',
          referenceSql:
            'SELECT nome, categoria, preco, ROW_NUMBER() OVER (PARTITION BY categoria ORDER BY preco DESC) AS posicao FROM produtos WHERE categoria IS NOT NULL;',
          hint: 'ROW_NUMBER() OVER (PARTITION BY categoria ORDER BY preco DESC)',
          explanation:
            'PARTITION BY categoria reinicia a numeração a cada categoria, e o ORDER BY preco DESC dentro do OVER define quem é o número 1: o mais caro de cada grupo.',
        },
        {
          id: 'u30l1e2',
          type: 'write_sql',
          prompt:
            "Um produto chegou com os atributos guardados em JSONB: '{\"cor\": \"preto\", \"garantia_meses\": 12}'::jsonb. Escreva uma consulta que extraia só a cor, numa coluna chamada cor.",
          referenceSql: "SELECT '{\"cor\": \"preto\", \"garantia_meses\": 12}'::jsonb ->> 'cor' AS cor;",
          hint: "O operador ->> extrai o valor como texto: dados ->> 'cor'",
          explanation:
            "->> busca a chave 'cor' dentro do JSONB e devolve o valor como texto ('preto'), pronto pra exibir ou comparar numa consulta comum.",
        },
      ],
    },
    {
      id: 'u30l2',
      title: 'Revisão: quem comprou, quem não comprou',
      intro:
        'LEFT JOIN com CASE WHEN e CTEs com subconsulta são o coração dos relatórios comerciais: separar cliente ativo de cliente esquecido e comparar cada um com a média da loja.',
      example: {
        sql: "SELECT c.nome, CASE WHEN COUNT(p.id) = 0 THEN 'nunca comprou' ELSE 'já comprou' END AS status FROM clientes c LEFT JOIN pedidos p ON p.cliente_id = c.id GROUP BY c.nome ORDER BY c.nome;",
        caption: 'O LEFT JOIN mantém todo mundo na lista e o CASE transforma a contagem em rótulo de status.',
      },
      exercises: [
        {
          id: 'u30l2e1',
          type: 'write_sql',
          prompt:
            "Relatório de reativação: mostre o nome de cada cliente e uma coluna status que vale 'vip' pra quem fez 2 ou mais pedidos, 'ativo' pra quem fez 1 pedido e 'nunca comprou' pra quem não fez nenhum. Ordene pelo nome.",
          referenceSql:
            "SELECT c.nome, CASE WHEN COUNT(p.id) >= 2 THEN 'vip' WHEN COUNT(p.id) = 1 THEN 'ativo' ELSE 'nunca comprou' END AS status FROM clientes c LEFT JOIN pedidos p ON p.cliente_id = c.id GROUP BY c.nome ORDER BY c.nome;",
          hint: 'LEFT JOIN + GROUP BY c.nome + CASE WHEN COUNT(p.id) >= 2 ...',
          explanation:
            'O LEFT JOIN garante que até quem nunca comprou apareça (com COUNT(p.id) = 0), e o CASE classifica cada cliente pela quantidade de pedidos.',
        },
        {
          id: 'u30l2e2',
          type: 'write_sql',
          prompt:
            'Usando um CTE chamado gasto_por_cliente (cliente_id e o total gasto somando quantidade * preco dos produtos pedidos), mostre o cliente_id e o total de quem gastou acima da média de gasto entre os clientes que já compraram.',
          referenceSql:
            'WITH gasto_por_cliente AS (SELECT p.cliente_id, SUM(p.quantidade * pr.preco) AS total FROM pedidos p JOIN produtos pr ON pr.id = p.produto_id GROUP BY p.cliente_id) SELECT cliente_id, total FROM gasto_por_cliente WHERE total > (SELECT AVG(total) FROM gasto_por_cliente);',
          hint: 'WITH gasto_por_cliente AS (...) SELECT ... WHERE total > (SELECT AVG(total) FROM gasto_por_cliente)',
          explanation:
            'O CTE calcula o gasto de cada cliente uma vez só, e a subconsulta escalar tira a média desse resultado — CTE e subquery trabalhando juntas, sem repetir a soma.',
        },
      ],
    },
    {
      id: 'u30l3',
      title: 'Desafio final da Seção 3',
      intro:
        'Último desafio: operação de verdade, com segurança. Índice pra consulta que a loja roda todo dia e transação pra venda não deixar o banco pela metade — do jeito que você faria num sistema real.',
      example: {
        sql: "SELECT indexname, tablename FROM pg_indexes WHERE schemaname = 'public' ORDER BY tablename, indexname;",
        caption: 'pg_indexes lista os índices que existem no banco — a forma de auditar se os atalhos de busca estão no lugar.',
      },
      exercises: [
        {
          id: 'u30l3e1',
          type: 'write_sql',
          mutates: true,
          setupSql: 'DROP INDEX IF EXISTS idx_pedidos_data;',
          prompt:
            'O relatório diário da loja filtra pedidos pela data. Crie um índice chamado idx_pedidos_data na coluna data_pedido da tabela pedidos.',
          referenceSql: 'CREATE INDEX idx_pedidos_data ON pedidos (data_pedido);',
          verifyQuery:
            "SELECT indexname, tablename FROM pg_indexes WHERE indexname = 'idx_pedidos_data';",
          hint: 'CREATE INDEX idx_pedidos_data ON pedidos (data_pedido);',
          explanation:
            'Filtrar por data_pedido é a consulta diária da loja, então é exatamente a coluna que merece índice — busca rápida onde ela é usada de verdade.',
        },
        {
          id: 'u30l3e2',
          type: 'write_sql',
          mutates: true,
          prompt:
            'Venda completa numa transação: baixe o estoque do produto 6 em 2 unidades, registre o pedido id 11 do cliente 8 pro produto 6 com quantidade 2 e data 2024-06-01, e confirme com COMMIT.',
          referenceSql:
            "BEGIN; UPDATE produtos SET estoque = estoque - 2 WHERE id = 6; INSERT INTO pedidos (id, cliente_id, produto_id, quantidade, data_pedido) VALUES (11, 8, 6, 2, '2024-06-01'); COMMIT;",
          verifyQuery:
            'SELECT (SELECT estoque FROM produtos WHERE id = 6) AS estoque_produto_6, (SELECT quantidade FROM pedidos WHERE id = 11) AS quantidade_pedido;',
          hint: 'BEGIN; UPDATE ...; INSERT ...; COMMIT;',
          explanation:
            'Estoque e pedido mudam juntos ou não mudam: é a transação garantindo que a loja nunca venda o que não baixou do estoque, nem baixe estoque de venda que não existiu.',
        },
      ],
    },
  ],
};
