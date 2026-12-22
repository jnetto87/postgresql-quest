// Seção 3, Unidade 7: Índices e EXPLAIN ANALYZE

export default {
  id: 'u27',
  number: 7,
  title: 'Índices e EXPLAIN ANALYZE',
  description: 'Como o Postgres encontra linhas sem ler a tabela inteira — e como enxergar o plano que ele escolhe pra cada consulta.',
  lessons: [
    {
      id: 'u27l1',
      title: 'O que é um índice (e por que ele acelera buscas)',
      intro:
        'Sem índice, pra achar uma linha o Postgres pode precisar ler a tabela inteira, linha por linha — isso se chama Seq Scan. Um índice é uma estrutura separada, parecida com o índice remissivo de um livro: guarda os valores de uma coluna já ordenados, apontando pra linha certa. CREATE INDEX cria esse atalho pra uma coluna que você filtra ou junta com frequência.',
      example: {
        setupSql: 'DROP INDEX IF EXISTS idx_pedidos_cliente;',
        sql: 'CREATE INDEX idx_pedidos_cliente ON pedidos (cliente_id);',
        caption: 'Agora buscar pedidos de um cliente específico usa o índice em vez de varrer todos os pedidos.',
      },
      exercises: [
        {
          id: 'u27l1e1',
          type: 'write_sql',
          mutates: true,
          setupSql: 'DROP INDEX IF EXISTS idx_pedidos_produto;',
          prompt: 'Crie um índice chamado idx_pedidos_produto na coluna produto_id da tabela pedidos.',
          referenceSql: 'CREATE INDEX idx_pedidos_produto ON pedidos (produto_id);',
          verifyQuery:
            "SELECT indexname, tablename FROM pg_indexes WHERE indexname = 'idx_pedidos_produto';",
          hint: 'CREATE INDEX nome_do_indice ON tabela (coluna);',
          explanation:
            'O índice idx_pedidos_produto guarda os produto_id ordenados, então consultas que filtram ou juntam por produto_id encontram as linhas direto, sem varrer a tabela pedidos inteira.',
        },
        {
          id: 'u27l1e2',
          type: 'fill_blank',
          template: 'CREATE ___ idx_clientes_cidade ON clientes (cidade);',
          correctAnswers: ['INDEX'],
          hint: 'Palavra que cria a estrutura de busca rápida.',
          explanation: 'CREATE INDEX é o comando que constrói o atalho de busca pra coluna indicada.',
        },
      ],
    },
    {
      id: 'u27l2',
      title: 'EXPLAIN: enxergando o plano da consulta',
      intro:
        'EXPLAIN mostra o plano que o Postgres pretende usar pra executar uma consulta, sem executá-la: se vai varrer a tabela (Seq Scan), usar um índice (Index Scan), quanto custa cada etapa. EXPLAIN ANALYZE vai além: executa de verdade e mostra o tempo real de cada etapa. É a ferramenta número um pra investigar consulta lenta.',
      example: {
        sql: 'EXPLAIN SELECT * FROM pedidos WHERE cliente_id = 1;',
        caption: 'O plano mostra o caminho escolhido — numa tabela pequena como a nossa, o Seq Scan costuma vencer, e tá tudo bem.',
      },
      exercises: [
        {
          id: 'u27l2e1',
          type: 'find_error',
          buggyQuery: 'EXPLAIN ANALYZE DELETE FROM pedidos;',
          options: [
            { id: 'a', text: 'EXPLAIN ANALYZE executa o comando de verdade — esse DELETE apaga todos os pedidos' },
            { id: 'b', text: 'EXPLAIN só funciona com SELECT, nunca com DELETE' },
            { id: 'c', text: 'Falta um ponto e vírgula depois de ANALYZE' },
            { id: 'd', text: 'DELETE precisa de WHERE pra funcionar' },
          ],
          correctOptionId: 'a',
          hint: 'Lembre: ANALYZE não simula, ele roda o comando e mede.',
          explanation:
            'EXPLAIN sozinho só mostra o plano, mas EXPLAIN ANALYZE executa o comando pra medir o tempo real. Num DELETE ou UPDATE, isso significa alterar os dados de verdade — em produção, o truque é rodar dentro de uma transação e dar ROLLBACK depois.',
        },
        {
          id: 'u27l2e2',
          type: 'fill_blank',
          template: '___ SELECT * FROM produtos WHERE categoria = \'Eletrônicos\';',
          correctAnswers: ['EXPLAIN'],
          hint: 'Palavra que pede o plano de execução sem rodar a consulta.',
          explanation: 'EXPLAIN antes do SELECT devolve o plano escolhido pelo Postgres, sem executar a consulta.',
        },
      ],
    },
    {
      id: 'u27l3',
      title: 'Índice único e quando NÃO criar índice',
      intro:
        'CREATE UNIQUE INDEX cria um índice que também funciona como regra: nenhum valor pode se repetir naquela coluna. Mas índice não é grátis: ele ocupa espaço e deixa INSERT, UPDATE e DELETE mais lentos, porque cada escrita precisa atualizar todos os índices da tabela. Por isso índice se cria na coluna que a consulta realmente usa pra filtrar ou juntar — não em todas.',
      example: {
        setupSql: 'DROP INDEX IF EXISTS idx_clientes_email_unico;',
        sql: 'CREATE UNIQUE INDEX idx_clientes_email_unico ON clientes (email);',
        caption: 'Com esse índice, dois clientes nunca conseguem ter o mesmo email — a busca rápida e a regra vêm juntas.',
      },
      exercises: [
        {
          id: 'u27l3e1',
          type: 'write_sql',
          mutates: true,
          setupSql: 'DROP INDEX IF EXISTS idx_produtos_nome_unico;',
          prompt: 'Crie um índice único chamado idx_produtos_nome_unico na coluna nome da tabela produtos.',
          referenceSql: 'CREATE UNIQUE INDEX idx_produtos_nome_unico ON produtos (nome);',
          verifyQuery:
            "SELECT indexname, indexdef FROM pg_indexes WHERE indexname = 'idx_produtos_nome_unico';",
          hint: 'CREATE UNIQUE INDEX nome ON tabela (coluna);',
          explanation:
            'Além de acelerar buscas por nome, o índice único impede dois produtos com o mesmo nome — se alguém tentar, o Postgres recusa a inserção.',
        },
        {
          id: 'u27l3e2',
          type: 'find_error',
          buggyQuery: 'CREATE INDEX ON produtos;',
          options: [
            { id: 'a', text: 'Falta indicar a coluna entre parênteses depois do nome da tabela' },
            { id: 'b', text: 'Índice só pode ser criado em tabelas com mais de 1000 linhas' },
            { id: 'c', text: 'Falta a palavra UNIQUE pra criar qualquer índice' },
            { id: 'd', text: 'CREATE INDEX precisa vir depois de um SELECT' },
          ],
          correctOptionId: 'a',
          hint: 'Um índice é sempre sobre alguma coluna — qual parte do comando diz isso?',
          explanation:
            'CREATE INDEX precisa da coluna entre parênteses: CREATE INDEX ON produtos (categoria); — sem coluna, o Postgres não sabe o que indexar. O nome do índice é opcional, a coluna não.',
        },
      ],
    },
  ],
};
