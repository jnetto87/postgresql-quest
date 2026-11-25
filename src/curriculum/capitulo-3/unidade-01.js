// Seção 3, Unidade 1: Modelagem e Normalização

export default {
  id: 'u21',
  number: 1,
  title: 'Modelagem e Normalização',
  description: 'Projetar tabelas antes de criar — eliminando repetição de dados e entendendo quando quebrar essa regra de propósito.',
  lessons: [
    {
      id: 'u21l1',
      title: 'O problema da repetição de dados',
      intro:
        'Quando a mesma informação aparece repetida em várias linhas de uma tabela (tipo o nome e a cidade de um fornecedor copiados em cada produto dele), qualquer atualização vira um risco: mudar o nome do fornecedor exige editar várias linhas, e esquecer uma deixa dados contraditórios. A solução é separar essa informação numa tabela própria e ligar pelas chaves que você já conhece desde a Seção 2.',
      example: {
        setupSql: "CREATE TABLE produtos_repetidos (id INTEGER PRIMARY KEY, nome TEXT, fornecedor_nome TEXT, fornecedor_cidade TEXT);",
        sql: "SELECT column_name FROM information_schema.columns WHERE table_name = 'produtos_repetidos' ORDER BY ordinal_position;",
        caption: 'fornecedor_nome e fornecedor_cidade vão se repetir em toda linha de produto do mesmo fornecedor — exatamente o problema que a normalização resolve.',
      },
      exercises: [
        {
          id: 'u21l1e1',
          type: 'find_error',
          buggyQuery: "CREATE TABLE pedidos_com_cliente (id INTEGER PRIMARY KEY, cliente_nome TEXT, cliente_cidade TEXT, produto TEXT, quantidade INTEGER);",
          options: [
            { id: 'a', text: 'cliente_nome e cliente_cidade deveriam estar numa tabela clientes separada, ligada por chave estrangeira' },
            { id: 'b', text: 'quantidade deveria ser TEXT, não INTEGER' },
            { id: 'c', text: 'Falta a palavra TABLE depois de CREATE' },
            { id: 'd', text: 'produto deveria vir antes de cliente_nome' },
          ],
          correctOptionId: 'a',
          hint: 'Pense no que acontece se o mesmo cliente fizer 10 pedidos diferentes.',
          explanation:
            'Guardar dados do cliente direto na tabela de pedidos repete essa informação a cada novo pedido do mesmo cliente — o jeito certo é uma tabela clientes à parte, referenciada por cliente_id.',
        },
        {
          id: 'u21l1e2',
          type: 'write_sql',
          mutates: true,
          setupSql: 'CREATE TABLE fornecedores (id INTEGER PRIMARY KEY, nome TEXT, cidade TEXT);',
          prompt:
            'A tabela fornecedores já existe. Crie a tabela produtos_normalizados com: id (chave primária), nome (TEXT) e fornecedor_id (INTEGER, referenciando fornecedores pelo id) — eliminando a repetição de dados do fornecedor dentro de cada produto.',
          referenceSql: 'CREATE TABLE produtos_normalizados (id INTEGER PRIMARY KEY, nome TEXT, fornecedor_id INTEGER REFERENCES fornecedores(id));',
          verifyQuery:
            "SELECT column_name, data_type FROM information_schema.columns WHERE table_name = 'produtos_normalizados' ORDER BY ordinal_position;",
          hint: 'fornecedor_id INTEGER REFERENCES fornecedores(id) — mesmo padrão de chave estrangeira da Seção 2.',
          explanation:
            'Em vez de repetir nome/cidade do fornecedor em cada produto, a tabela guarda só o fornecedor_id — o dado do fornecedor mora num lugar só, em fornecedores.',
        },
      ],
    },
    {
      id: 'u21l2',
      title: 'Formas normais, de um jeito prático',
      intro:
        'Existem regras formais (1FN, 2FN, 3FN) pra decidir o quanto separar as tabelas, mas o jeito prático de pensar é: cada tabela deveria guardar informação sobre UMA coisa só. Uma tabela de pedidos que também guarda o nome do produto, o preço do produto E o email do cliente está misturando três assuntos diferentes numa linha só.',
      example: {
        setupSql: "CREATE TABLE pedidos_misturados (id INTEGER PRIMARY KEY, produto_nome TEXT, produto_preco NUMERIC, cliente_email TEXT, quantidade INTEGER);",
        sql: "SELECT column_name FROM information_schema.columns WHERE table_name = 'pedidos_misturados' ORDER BY ordinal_position;",
        caption: 'Essa tabela mistura dado de produto, de cliente e do pedido em si — três assuntos que deveriam estar em três tabelas.',
      },
      exercises: [
        {
          id: 'u21l2e1',
          type: 'find_error',
          buggyQuery: "CREATE TABLE itens_venda (id INTEGER PRIMARY KEY, produto_nome TEXT, produto_categoria TEXT, produto_preco NUMERIC, quantidade INTEGER);",
          options: [
            { id: 'a', text: 'produto_nome, produto_categoria e produto_preco deveriam estar na tabela produtos, referenciada por produto_id' },
            { id: 'b', text: 'quantidade deveria ser NUMERIC em vez de INTEGER' },
            { id: 'c', text: 'Falta PRIMARY KEY' },
            { id: 'd', text: 'id deveria se chamar ID em maiúsculo' },
          ],
          correctOptionId: 'a',
          hint: 'Quantos assuntos diferentes essa tabela está tentando guardar ao mesmo tempo?',
          explanation:
            'Dados inteiros de produto (nome, categoria, preço) repetidos dentro de itens_venda é exatamente o sintoma de uma tabela que devia ser duas: itens_venda só com produto_id, e produtos com os detalhes.',
        },
        {
          id: 'u21l2e2',
          type: 'fill_blank',
          template: 'Uma tabela bem normalizada guarda informação sobre ___ assunto por tabela.',
          correctAnswers: ['um', '1', 'apenas um'],
          hint: 'É a regra prática mencionada na introdução desta lição.',
          explanation: 'Cada tabela deveria representar um assunto só — produtos fala de produtos, clientes fala de clientes, pedidos fala de pedidos.',
        },
      ],
    },
    {
      id: 'u21l3',
      title: 'Quando desnormalizar de propósito',
      intro:
        'Normalizar demais tem um custo: cada consulta que junta informação espalhada em várias tabelas precisa de mais JOINs, o que deixa a consulta mais lenta e mais difícil de escrever. Em relatórios e painéis que são lidos com muita frequência, é comum desnormalizar DE PROPÓSITO — aceitar repetir um dado pra evitar JOINs demais. Não é erro, é uma troca consciente.',
      example: {
        sql: "SELECT c.nome, pr.nome AS produto, pe.quantidade FROM pedidos pe INNER JOIN clientes c ON pe.cliente_id = c.id INNER JOIN produtos pr ON pe.produto_id = pr.id;",
        caption: 'Essa consulta já precisa de 2 JOINs só pra responder uma pergunta simples — imagine com 5 ou 6 tabelas normalizadas.',
      },
      exercises: [
        {
          id: 'u21l3e1',
          type: 'find_error',
          buggyQuery:
            '// Decisão de projeto, não SQL:\n"Vamos sempre normalizar tudo ao máximo, sem exceção, mesmo em tabelas de relatório lidas 10 mil vezes por minuto."',
          options: [
            { id: 'a', text: 'Em tabelas de relatório muito lidas, desnormalizar de propósito pode ser a escolha certa' },
            { id: 'b', text: 'Normalizar tudo sempre é a única forma correta, sem exceção nenhuma' },
            { id: 'c', text: 'Relatórios não deveriam usar banco de dados relacional' },
            { id: 'd', text: 'Tabelas lidas muitas vezes deveriam ser apagadas' },
          ],
          correctOptionId: 'a',
          hint: 'Pense no custo de JOIN repetido numa consulta rodada milhares de vezes.',
          explanation:
            'Normalização é uma ferramenta, não uma lei absoluta — em cenários de leitura intensa (relatórios, dashboards), aceitar alguma redundância pra evitar JOINs caros é uma decisão de engenharia válida.',
        },
        {
          id: 'u21l3e2',
          type: 'fill_blank',
          template: 'Desnormalizar de propósito troca um pouco de repetição por menos ___ nas consultas.',
          correctAnswers: ['JOIN', 'JOINs', 'joins'],
          hint: 'É o que normalização exige nas consultas, e desnormalização reduz.',
          explanation: 'Menos tabelas separadas significa menos JOINs necessários pra responder a mesma pergunta — esse é o ganho que justifica a troca.',
        },
      ],
    },
  ],
};
