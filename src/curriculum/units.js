// Currículo da v1: Unidades 1 a 4 (fundamentos até ORDER BY / LIMIT / DISTINCT).
// Cada lição tem: introdução, exemplo resolvido e exercícios.
// Tipos de exercício: 'write_sql' | 'fill_blank' | 'find_error'

export const UNITS = [
  {
    id: 'u1',
    number: 1,
    title: 'Fundamentos do Banco de Dados',
    description: 'O que é um banco de dados, o que é o PostgreSQL e como tabelas, linhas e colunas se encaixam.',
    lessons: [
      {
        id: 'u1l1',
        title: 'Banco de dados e PostgreSQL',
        intro:
          'Um banco de dados é um sistema organizado para guardar informações de forma estruturada, para que seja fácil buscar, filtrar e atualizar depois. O PostgreSQL é um SGBD (Sistema Gerenciador de Banco de Dados): o programa que guarda seus dados em tabelas e entende os comandos SQL que você escreve para conversar com ele. Pense numa tabela como uma planilha: cada linha é um registro, cada coluna é uma informação sobre esse registro.',
        example: {
          sql: 'SELECT * FROM clientes;',
          caption: 'O asterisco (*) significa "todas as colunas". FROM indica de qual tabela os dados vêm.',
        },
        exercises: [
          {
            id: 'u1l1e1',
            type: 'write_sql',
            prompt: 'Escreva uma consulta que mostre todos os dados (todas as colunas) da tabela produtos.',
            referenceSql: 'SELECT * FROM produtos;',
            hint: 'Use SELECT * FROM seguido do nome da tabela.',
            explanation:
              'SELECT * FROM produtos; pede ao PostgreSQL todas as colunas (*) de todas as linhas da tabela produtos. É a consulta mais básica possível — útil para explorar uma tabela que você ainda não conhece.',
          },
          {
            id: 'u1l1e2',
            type: 'fill_blank',
            template: 'SELECT * ___ clientes;',
            correctAnswers: ['FROM'],
            hint: 'É a palavra que indica de qual tabela os dados estão vindo.',
            explanation:
              'FROM é obrigatório em praticamente toda consulta: ele diz ao PostgreSQL em qual tabela procurar os dados pedidos no SELECT.',
          },
        ],
      },
      {
        id: 'u1l2',
        title: 'Linhas, colunas, registros e campos',
        intro:
          'Numa tabela, cada linha é chamada de registro (um cliente, um produto). Cada coluna é chamada de campo (nome, preço, idade). Quando você escreve SELECT nome, preco, está pedindo apenas os campos que importam para sua pergunta, em vez de trazer a tabela inteira — isso deixa a consulta mais rápida e o resultado mais fácil de ler.',
        example: {
          sql: 'SELECT nome, preco FROM produtos;',
          caption: 'Listar colunas separadas por vírgula traz só os campos pedidos, na ordem em que você escreveu.',
        },
        exercises: [
          {
            id: 'u1l2e1',
            type: 'write_sql',
            prompt: 'Mostre apenas as colunas nome e cidade da tabela clientes.',
            referenceSql: 'SELECT nome, cidade FROM clientes;',
            hint: 'Separe os nomes das colunas por vírgula depois do SELECT.',
            explanation:
              'Cada coluna pedida entra separada por vírgula: SELECT nome, cidade FROM clientes; traz só esses dois campos de cada cliente, na ordem pedida.',
          },
          {
            id: 'u1l2e2',
            type: 'find_error',
            buggyQuery: 'SELECT nome preco FROM produtos;',
            options: [
              { id: 'a', text: 'Falta uma vírgula entre nome e preco' },
              { id: 'b', text: 'O nome da tabela está errado' },
              { id: 'c', text: 'Falta a palavra FROM' },
              { id: 'd', text: 'SELECT está escrito errado' },
            ],
            correctOptionId: 'a',
            hint: 'Compare com o exemplo da lição: como as colunas são separadas?',
            explanation:
              'Sem a vírgula, o PostgreSQL entende "preco" como um apelido estranho para a coluna "nome", em vez de uma segunda coluna. A forma correta é SELECT nome, preco FROM produtos;',
          },
        ],
      },
      {
        id: 'u1l3',
        title: 'Introdução ao SQL',
        intro:
          'SQL (Structured Query Language) é a linguagem usada para conversar com bancos de dados relacionais como o PostgreSQL. Com poucos comandos — SELECT, FROM, WHERE, ORDER BY — você consegue fazer praticamente qualquer pergunta sobre os dados guardados. A partir daqui você vai combinar esses blocos básicos para escrever consultas cada vez mais específicas.',
        example: {
          sql: 'SELECT id, nome FROM clientes;',
          caption: 'Mesmo exemplo simples, mas já mostra o padrão que você vai repetir em toda consulta: SELECT + colunas + FROM + tabela.',
        },
        exercises: [
          {
            id: 'u1l3e1',
            type: 'write_sql',
            prompt: 'Mostre as colunas id e nome de todos os produtos.',
            referenceSql: 'SELECT id, nome FROM produtos;',
            hint: 'Mesmo padrão do exemplo, trocando a tabela.',
            explanation:
              'SELECT id, nome FROM produtos; segue exatamente a estrutura SELECT colunas FROM tabela — a base de toda consulta SQL que você vai escrever daqui pra frente.',
          },
          {
            id: 'u1l3e2',
            type: 'fill_blank',
            template: '___ nome, email FROM clientes;',
            correctAnswers: ['SELECT'],
            hint: 'É o comando que inicia toda consulta de leitura de dados.',
            explanation:
              'Toda consulta que busca dados começa com SELECT, seguido das colunas desejadas.',
          },
        ],
      },
    ],
  },

  {
    id: 'u2',
    number: 2,
    title: 'Primeiros Comandos',
    description: 'Selecionando colunas específicas e dando apelidos com AS.',
    lessons: [
      {
        id: 'u2l1',
        title: 'Selecionando colunas específicas',
        intro:
          'Trazer todas as colunas com * é prático para explorar, mas no dia a dia você quase sempre quer só os campos relevantes para a pergunta que está respondendo. Pedir só o necessário também é mais eficiente para o banco de dados, especialmente em tabelas grandes.',
        example: {
          sql: 'SELECT nome, categoria FROM produtos;',
          caption: 'Aqui pedimos só duas colunas, ignorando preço e estoque.',
        },
        exercises: [
          {
            id: 'u2l1e1',
            type: 'write_sql',
            prompt: 'Mostre o nome e o preço de todos os produtos.',
            referenceSql: 'SELECT nome, preco FROM produtos;',
            hint: 'Duas colunas, separadas por vírgula.',
            explanation: 'SELECT nome, preco FROM produtos; traz exatamente os dois campos pedidos, para todas as linhas da tabela.',
          },
          {
            id: 'u2l1e2',
            type: 'find_error',
            buggyQuery: "SELECT nome, email cidade FROM clientes;",
            options: [
              { id: 'a', text: 'Falta uma vírgula entre email e cidade' },
              { id: 'b', text: 'A tabela clientes não existe' },
              { id: 'c', text: 'Faltam aspas em cidade' },
              { id: 'd', text: 'O SELECT está no lugar errado' },
            ],
            correctOptionId: 'a',
            hint: 'Conte quantas colunas foram pedidas e quantas vírgulas existem.',
            explanation:
              'Três colunas exigem duas vírgulas. Sem a vírgula entre email e cidade, o PostgreSQL tenta interpretar "cidade" como apelido de "email".',
          },
        ],
      },
      {
        id: 'u2l2',
        title: 'Apelidos com AS',
        intro:
          'AS renomeia uma coluna só no resultado exibido, sem alterar o nome real da coluna na tabela. É útil para deixar relatórios mais legíveis ou para dar nome a colunas calculadas que você vai aprender mais adiante.',
        example: {
          sql: 'SELECT nome AS cliente FROM clientes;',
          caption: 'A coluna continua se chamando "nome" na tabela — só o cabeçalho do resultado muda para "cliente".',
        },
        exercises: [
          {
            id: 'u2l2e1',
            type: 'write_sql',
            prompt: 'Mostre a coluna nome da tabela produtos com o apelido produto.',
            referenceSql: 'SELECT nome AS produto FROM produtos;',
            hint: 'coluna AS apelido',
            explanation: 'SELECT nome AS produto FROM produtos; renomeia a coluna "nome" para "produto" apenas no resultado.',
          },
          {
            id: 'u2l2e2',
            type: 'fill_blank',
            template: 'SELECT preco ___ valor FROM produtos;',
            correctAnswers: ['AS'],
            hint: 'Palavra que cria um apelido para a coluna.',
            explanation: 'AS é a palavra-chave que cria um apelido (alias) para a coluna no resultado exibido.',
          },
        ],
      },
      {
        id: 'u2l3',
        title: 'Praticando SELECT e FROM',
        intro:
          'Antes de avançar para filtros, vale consolidar o básico: escolher colunas certas, da tabela certa, sem erros de digitação. Esses dois comandos (SELECT e FROM) vão aparecer em literalmente toda consulta que você escrever daqui em diante.',
        example: {
          sql: 'SELECT nome, cidade FROM clientes;',
          caption: 'Combinação simples que você já domina: colunas específicas de uma tabela específica.',
        },
        exercises: [
          {
            id: 'u2l3e1',
            type: 'write_sql',
            prompt: 'Mostre nome, email e cidade de todos os clientes.',
            referenceSql: 'SELECT nome, email, cidade FROM clientes;',
            hint: 'Três colunas separadas por vírgula.',
            explanation: 'SELECT nome, email, cidade FROM clientes; traz os três campos pedidos, de todas as linhas.',
          },
          {
            id: 'u2l3e2',
            type: 'find_error',
            buggyQuery: 'SELECT nome FROM produto;',
            options: [
              { id: 'a', text: 'O nome da tabela está errado (é "produtos", não "produto")' },
              { id: 'b', text: 'Falta uma vírgula' },
              { id: 'c', text: 'SELECT deveria ser minúsculo' },
              { id: 'd', text: 'Falta a palavra WHERE' },
            ],
            correctOptionId: 'a',
            hint: 'Compare o nome da tabela com o schema mostrado nas lições anteriores.',
            explanation:
              'A tabela se chama "produtos" (no plural). Usar "produto" gera um erro de "tabela não existe", porque o PostgreSQL é exato quanto a nomes.',
          },
        ],
      },
    ],
  },

  {
    id: 'u3',
    number: 3,
    title: 'Filtrando Dados',
    description: 'WHERE, operadores de comparação, AND, OR, NOT, IN, BETWEEN, LIKE e ILIKE.',
    lessons: [
      {
        id: 'u3l1',
        title: 'WHERE e operadores de comparação',
        intro:
          'WHERE filtra quais linhas aparecem no resultado, com base em uma condição. Os operadores de comparação (=, >, <, >=, <=, <>) definem essa condição. Sem WHERE, toda consulta traz a tabela inteira — com WHERE, você traz só o que interessa.',
        example: {
          sql: 'SELECT * FROM clientes WHERE idade > 30;',
          caption: 'Só os clientes com idade maior que 30 aparecem no resultado.',
        },
        exercises: [
          {
            id: 'u3l1e1',
            type: 'write_sql',
            prompt: 'Mostre todos os produtos com preço maior que 200.',
            referenceSql: 'SELECT * FROM produtos WHERE preco > 200;',
            hint: 'WHERE coluna > valor',
            explanation: 'WHERE preco > 200 filtra apenas as linhas em que o valor da coluna preco é maior que 200.',
          },
          {
            id: 'u3l1e2',
            type: 'fill_blank',
            template: 'SELECT * FROM clientes ___ idade > 20;',
            correctAnswers: ['WHERE'],
            hint: 'Palavra que introduz uma condição de filtro.',
            explanation: 'WHERE é a cláusula que filtra linhas com base em uma condição — aqui, idade maior que 20.',
          },
        ],
      },
      {
        id: 'u3l2',
        title: 'Combinando condições: AND, OR, NOT',
        intro:
          'AND exige que todas as condições sejam verdadeiras ao mesmo tempo. OR exige que pelo menos uma seja verdadeira. NOT inverte uma condição. Combinar esses operadores permite filtros bem mais específicos do que uma única condição.',
        example: {
          sql: "SELECT * FROM clientes WHERE cidade = 'Manaus' AND idade > 30;",
          caption: 'Só aparecem clientes que moram em Manaus E têm mais de 30 anos — as duas condições precisam ser verdadeiras.',
        },
        exercises: [
          {
            id: 'u3l2e1',
            type: 'write_sql',
            prompt: "Mostre os produtos da categoria 'Eletronicos' com estoque maior que 10.",
            referenceSql: "SELECT * FROM produtos WHERE categoria = 'Eletronicos' AND estoque > 10;",
            hint: 'Duas condições, ligadas por AND, texto entre aspas simples.',
            explanation:
              "AND exige as duas condições ao mesmo tempo: categoria = 'Eletronicos' AND estoque > 10 só retorna produtos que satisfazem ambas.",
          },
          {
            id: 'u3l2e2',
            type: 'find_error',
            buggyQuery: 'SELECT * FROM clientes WHERE cidade = Manaus;',
            options: [
              { id: 'a', text: "Faltam aspas simples em torno de Manaus: deveria ser 'Manaus'" },
              { id: 'b', text: 'Falta a palavra AND' },
              { id: 'c', text: 'O operador = deveria ser ==' },
              { id: 'd', text: 'WHERE está no lugar errado' },
            ],
            correctOptionId: 'a',
            hint: 'Como o SQL diferencia texto de um nome de coluna?',
            explanation:
              "Valores de texto precisam de aspas simples: 'Manaus'. Sem elas, o PostgreSQL tenta interpretar Manaus como se fosse uma coluna ou palavra-chave, e dá erro.",
          },
        ],
      },
      {
        id: 'u3l3',
        title: 'IN, BETWEEN, LIKE e ILIKE',
        intro:
          'IN verifica se um valor está dentro de uma lista. BETWEEN verifica se está dentro de um intervalo (incluindo os limites). LIKE busca um padrão de texto (% significa "qualquer sequência de caracteres"), e ILIKE faz a mesma busca ignorando maiúsculas/minúsculas.',
        example: {
          sql: "SELECT * FROM clientes WHERE cidade IN ('Manaus', 'Belem');",
          caption: 'IN substitui vários "OR cidade = ..." por uma lista só.',
        },
        exercises: [
          {
            id: 'u3l3e1',
            type: 'write_sql',
            prompt: 'Mostre os clientes com idade entre 20 e 30 (incluindo os limites).',
            referenceSql: 'SELECT * FROM clientes WHERE idade BETWEEN 20 AND 30;',
            hint: 'BETWEEN valor1 AND valor2',
            explanation: 'BETWEEN 20 AND 30 inclui as próprias idades 20 e 30 no resultado, além de tudo que está entre elas.',
          },
          {
            id: 'u3l3e2',
            type: 'fill_blank',
            template: "SELECT * FROM clientes WHERE nome ___ 'A%';",
            correctAnswers: ['LIKE', 'ILIKE'],
            hint: 'Palavra usada para buscar um padrão de texto.',
            explanation:
              "LIKE 'A%' busca nomes que começam com a letra A. O símbolo % representa qualquer sequência de caracteres depois do A.",
          },
        ],
      },
    ],
  },

  {
    id: 'u4',
    number: 4,
    title: 'Organizando Resultados',
    description: 'ORDER BY, ASC, DESC, LIMIT, OFFSET e DISTINCT.',
    lessons: [
      {
        id: 'u4l1',
        title: 'ORDER BY: ordenando resultados',
        intro:
          'Por padrão, o PostgreSQL não garante nenhuma ordem específica para as linhas. ORDER BY define explicitamente por qual coluna ordenar, e ASC (crescente, padrão) ou DESC (decrescente) definem a direção.',
        example: {
          sql: 'SELECT nome, preco FROM produtos ORDER BY preco DESC;',
          caption: 'Os produtos mais caros aparecem primeiro.',
        },
        exercises: [
          {
            id: 'u4l1e1',
            type: 'write_sql',
            prompt: 'Mostre todos os clientes ordenados por idade, do mais novo para o mais velho.',
            referenceSql: 'SELECT * FROM clientes ORDER BY idade ASC;',
            hint: 'ASC é a ordem crescente (do menor para o maior).',
            explanation: 'ORDER BY idade ASC ordena do menor valor de idade para o maior — ou seja, do mais novo para o mais velho.',
          },
          {
            id: 'u4l1e2',
            type: 'fill_blank',
            template: 'SELECT * FROM produtos ORDER BY preco ___;',
            correctAnswers: ['DESC'],
            hint: 'Para os mais caros aparecerem primeiro, a ordem precisa ser decrescente.',
            explanation: 'DESC ordena do maior para o menor valor — os produtos mais caros ficam no topo do resultado.',
          },
        ],
      },
      {
        id: 'u4l2',
        title: 'LIMIT e OFFSET',
        intro:
          'LIMIT corta o resultado para um número máximo de linhas — essencial quando você só quer "os 5 primeiros" de algo. OFFSET pula um número de linhas antes de começar a retornar resultados, útil para paginação.',
        example: {
          sql: 'SELECT * FROM produtos ORDER BY preco DESC LIMIT 3;',
          caption: 'Os 3 produtos mais caros, graças à combinação de ORDER BY com LIMIT.',
        },
        exercises: [
          {
            id: 'u4l2e1',
            type: 'write_sql',
            prompt: 'Mostre os 3 clientes mais velhos.',
            referenceSql: 'SELECT * FROM clientes ORDER BY idade DESC LIMIT 3;',
            hint: 'Ordene por idade decrescente, depois limite a 3 linhas.',
            explanation:
              'Primeiro ORDER BY idade DESC coloca os mais velhos no topo, depois LIMIT 3 corta o resultado para só as 3 primeiras linhas.',
          },
          {
            id: 'u4l2e2',
            type: 'find_error',
            buggyQuery: 'SELECT * FROM produtos LIMIT 3 ORDER BY preco DESC;',
            options: [
              { id: 'a', text: 'ORDER BY precisa vir antes de LIMIT' },
              { id: 'b', text: 'LIMIT não aceita o número 3' },
              { id: 'c', text: 'Falta a palavra WHERE' },
              { id: 'd', text: 'DESC deveria ser DESCENDING' },
            ],
            correctOptionId: 'a',
            hint: 'Pense na ordem lógica: primeiro você ordena, depois corta?',
            explanation:
              'A ordem correta das cláusulas é SELECT ... FROM ... WHERE ... ORDER BY ... LIMIT. Colocar LIMIT antes de ORDER BY gera erro de sintaxe.',
          },
        ],
      },
      {
        id: 'u4l3',
        title: 'DISTINCT: eliminando duplicados',
        intro:
          'Quando várias linhas têm o mesmo valor numa coluna, DISTINCT remove as repetições do resultado, mostrando cada valor só uma vez. É útil para responder perguntas como "quais cidades diferentes meus clientes moram?".',
        example: {
          sql: 'SELECT DISTINCT cidade FROM clientes;',
          caption: 'Cada cidade aparece uma única vez, mesmo que vários clientes morem nela.',
        },
        exercises: [
          {
            id: 'u4l3e1',
            type: 'write_sql',
            prompt: 'Mostre as categorias de produtos existentes, sem repetição.',
            referenceSql: 'SELECT DISTINCT categoria FROM produtos;',
            hint: 'DISTINCT antes do nome da coluna.',
            explanation: 'DISTINCT categoria remove duplicatas, mostrando cada categoria de produto apenas uma vez.',
          },
          {
            id: 'u4l3e2',
            type: 'fill_blank',
            template: 'SELECT ___ cidade FROM clientes;',
            correctAnswers: ['DISTINCT'],
            hint: 'Palavra que remove valores repetidos do resultado.',
            explanation: 'DISTINCT elimina linhas duplicadas do resultado, considerando as colunas selecionadas.',
          },
        ],
      },
    ],
  },

  {
    id: 'u5',
    number: 5,
    title: 'Manipulando Dados',
    description: 'INSERT INTO, VALUES, UPDATE, SET e DELETE — e os cuidados ao alterar e excluir dados.',
    lessons: [
      {
        id: 'u5l1',
        title: 'INSERT INTO: adicionando registros',
        intro:
          'INSERT INTO tabela (colunas) VALUES (valores); cria uma linha nova. Cada valor em VALUES corresponde, na mesma ordem, à coluna listada antes dele — a primeira coluna recebe o primeiro valor, e assim por diante.',
        example: {
          setupSql:
            "INSERT INTO produtos (id, nome, categoria, preco, estoque) VALUES (9, 'Fone Bluetooth', 'Eletronicos', 129.90, 20);",
          sql: 'SELECT * FROM produtos WHERE id = 9;',
          caption: 'Depois do INSERT, uma consulta SELECT confirma que a linha nova está lá.',
        },
        exercises: [
          {
            id: 'u5l1e1',
            type: 'write_sql',
            mutates: true,
            prompt:
              "Insira um novo cliente: id 9, nome 'Igor Prado', email 'igor.prado@email.com', cidade 'Manaus', idade 29, data_cadastro '2024-07-01'.",
            referenceSql:
              "INSERT INTO clientes (id, nome, email, cidade, idade, data_cadastro) VALUES (9, 'Igor Prado', 'igor.prado@email.com', 'Manaus', 29, '2024-07-01');",
            verifyQuery: 'SELECT id, nome, email, cidade, idade, data_cadastro FROM clientes WHERE id = 9;',
            hint: 'Liste as colunas entre parênteses na mesma ordem dos valores em VALUES, com textos entre aspas simples.',
            explanation:
              'INSERT INTO clientes (colunas) VALUES (valores) cria uma linha nova na tabela clientes. A ordem dos valores precisa bater exatamente com a ordem das colunas declaradas.',
          },
          {
            id: 'u5l1e2',
            type: 'fill_blank',
            template: "INSERT INTO produtos (id, nome, preco) ___ (10, 'Suporte de Celular', 39.90);",
            correctAnswers: ['VALUES'],
            hint: 'Palavra que introduz a lista de valores a inserir.',
            explanation:
              'VALUES introduz os valores que serão inseridos, na mesma ordem das colunas listadas logo antes.',
          },
        ],
      },
      {
        id: 'u5l2',
        title: 'UPDATE e SET: alterando registros',
        intro:
          'UPDATE tabela SET coluna = valor WHERE condicao; altera dados já existentes. O WHERE aqui é crítico: sem ele, TODAS as linhas da tabela são alteradas, não só a que você queria. Sempre confira o WHERE antes de rodar um UPDATE.',
        example: {
          setupSql: 'UPDATE produtos SET estoque = 0 WHERE id = 3;',
          sql: 'SELECT id, nome, estoque FROM produtos WHERE id = 3;',
          caption: 'SET define o novo valor da coluna; WHERE garante que só a linha certa seja alterada.',
        },
        exercises: [
          {
            id: 'u5l2e1',
            type: 'write_sql',
            mutates: true,
            prompt: 'Atualize o preço do produto com id 2 para 79.90.',
            referenceSql: 'UPDATE produtos SET preco = 79.90 WHERE id = 2;',
            verifyQuery: 'SELECT id, nome, preco FROM produtos WHERE id = 2;',
            hint: 'UPDATE tabela SET coluna = valor WHERE condicao;',
            explanation:
              'UPDATE produtos SET preco = 79.90 WHERE id = 2; altera só a linha com id 2 — o WHERE é o que impede que todas as outras linhas também mudem.',
          },
          {
            id: 'u5l2e2',
            type: 'find_error',
            buggyQuery: "UPDATE clientes SET cidade = 'Fortaleza';",
            options: [
              { id: 'a', text: 'Falta o WHERE — sem ele, TODOS os clientes terão a cidade alterada' },
              { id: 'b', text: 'SET deveria ser WHERE' },
              { id: 'c', text: 'Falta a palavra INTO depois de UPDATE' },
              { id: 'd', text: "'Fortaleza' deveria estar sem aspas" },
            ],
            correctOptionId: 'a',
            hint: 'Pense no que acontece quando nenhuma condição é dada.',
            explanation:
              'Um UPDATE sem WHERE afeta TODAS as linhas da tabela — um dos erros mais perigosos e mais comuns em SQL. Sempre revise o WHERE antes de confirmar um UPDATE.',
          },
        ],
      },
      {
        id: 'u5l3',
        title: 'DELETE: removendo registros',
        intro:
          'DELETE FROM tabela WHERE condicao; remove linhas. O mesmo cuidado do UPDATE se aplica aqui: sem WHERE, a tabela inteira fica vazia.',
        example: {
          setupSql: 'DELETE FROM pedidos WHERE id = 10;',
          sql: 'SELECT id FROM pedidos ORDER BY id;',
          caption: 'O pedido com id 10 não aparece mais na lista depois do DELETE.',
        },
        exercises: [
          {
            id: 'u5l3e1',
            type: 'write_sql',
            mutates: true,
            prompt: 'Remova o pedido com id 5.',
            referenceSql: 'DELETE FROM pedidos WHERE id = 5;',
            verifyQuery: 'SELECT id FROM pedidos ORDER BY id;',
            hint: 'DELETE FROM tabela WHERE condicao;',
            explanation:
              'DELETE FROM pedidos WHERE id = 5; remove apenas a linha com id 5. Sem o WHERE, todos os pedidos seriam apagados.',
          },
          {
            id: 'u5l3e2',
            type: 'fill_blank',
            template: 'DELETE ___ pedidos WHERE id = 7;',
            correctAnswers: ['FROM'],
            hint: 'Mesma palavra usada no SELECT para indicar a tabela.',
            explanation: 'FROM indica de qual tabela a linha será removida — aqui, o efeito é apagar dados em vez de apenas lê-los.',
          },
        ],
      },
    ],
  },

  {
    id: 'u6',
    number: 6,
    title: 'Criando Tabelas',
    description: 'CREATE TABLE, tipos de dados básicos, PRIMARY KEY, NOT NULL e UNIQUE.',
    lessons: [
      {
        id: 'u6l1',
        title: 'CREATE TABLE e tipos de dados básicos',
        intro:
          'CREATE TABLE nome (coluna1 tipo1, coluna2 tipo2, ...); cria uma tabela nova. Tipos comuns: INTEGER (números inteiros), VARCHAR(n) (texto com limite de n caracteres), TEXT (texto sem limite), BOOLEAN (verdadeiro/falso) e DATE (datas).',
        example: {
          setupSql: 'CREATE TABLE fornecedores (id INTEGER, nome VARCHAR(100), ativo BOOLEAN);',
          sql: "SELECT column_name, data_type FROM information_schema.columns WHERE table_name = 'fornecedores' ORDER BY ordinal_position;",
          caption: 'information_schema.columns é uma tabela do próprio PostgreSQL que mostra a estrutura que acabamos de criar.',
        },
        exercises: [
          {
            id: 'u6l1e1',
            type: 'write_sql',
            mutates: true,
            prompt: 'Crie uma tabela chamada funcionarios com as colunas: id (INTEGER), nome (VARCHAR(100)), ativo (BOOLEAN).',
            referenceSql: 'CREATE TABLE funcionarios (id INTEGER, nome VARCHAR(100), ativo BOOLEAN);',
            verifyQuery:
              "SELECT column_name, data_type FROM information_schema.columns WHERE table_name = 'funcionarios' ORDER BY ordinal_position;",
            hint: 'CREATE TABLE nome (coluna1 tipo1, coluna2 tipo2, coluna3 tipo3);',
            explanation:
              'CREATE TABLE define o nome da tabela e, entre parênteses, cada coluna seguida do seu tipo de dado, separadas por vírgula.',
          },
          {
            id: 'u6l1e2',
            type: 'fill_blank',
            template: '___ TABLE categorias (id INTEGER, nome VARCHAR(50));',
            correctAnswers: ['CREATE'],
            hint: 'Palavra que cria algo novo no banco de dados.',
            explanation: 'CREATE TABLE é o comando que cria uma tabela nova no banco de dados.',
          },
        ],
      },
      {
        id: 'u6l2',
        title: 'PRIMARY KEY e NOT NULL',
        intro:
          'PRIMARY KEY marca a coluna que identifica cada linha de forma única — não pode repetir e não pode ser nula. NOT NULL, usado sozinho em outra coluna, só exige que ela sempre tenha algum valor preenchido.',
        example: {
          setupSql: 'CREATE TABLE marcas (id INTEGER PRIMARY KEY, nome VARCHAR(100) NOT NULL);',
          sql: "SELECT column_name, is_nullable FROM information_schema.columns WHERE table_name = 'marcas' ORDER BY ordinal_position;",
          caption: 'is_nullable mostra NO para a coluna nome, porque ela tem NOT NULL.',
        },
        exercises: [
          {
            id: 'u6l2e1',
            type: 'write_sql',
            mutates: true,
            prompt:
              'Crie uma tabela chamada categorias_produto com: id (INTEGER, chave primária) e nome (VARCHAR(50), que não pode ficar vazio).',
            referenceSql: 'CREATE TABLE categorias_produto (id INTEGER PRIMARY KEY, nome VARCHAR(50) NOT NULL);',
            verifyQuery:
              "SELECT column_name, is_nullable FROM information_schema.columns WHERE table_name = 'categorias_produto' ORDER BY ordinal_position;",
            hint: 'PRIMARY KEY logo depois do tipo da coluna id; NOT NULL logo depois do tipo da coluna nome.',
            explanation:
              'PRIMARY KEY identifica cada linha de forma única (e por isso já não aceita NULL). NOT NULL, à parte, exige que a coluna sempre tenha um valor preenchido.',
          },
          {
            id: 'u6l2e2',
            type: 'find_error',
            buggyQuery: 'CREATE TABLE marcas (id INTEGER PRIMARY, nome VARCHAR(100));',
            options: [
              { id: 'a', text: 'PRIMARY está incompleto — o correto é PRIMARY KEY' },
              { id: 'b', text: 'Falta o NOT NULL' },
              { id: 'c', text: 'VARCHAR deveria ser TEXT' },
              { id: 'd', text: 'Falta a palavra CREATE' },
            ],
            correctOptionId: 'a',
            hint: 'A restrição de chave primária se escreve com duas palavras.',
            explanation: 'A restrição de chave primária sempre se escreve com as duas palavras juntas: PRIMARY KEY.',
          },
        ],
      },
      {
        id: 'u6l3',
        title: 'UNIQUE e revisão de CREATE TABLE',
        intro:
          'UNIQUE garante que não existam dois valores iguais naquela coluna entre as linhas da tabela. É diferente de PRIMARY KEY: uma tabela só pode ter uma PRIMARY KEY, mas pode ter várias colunas UNIQUE.',
        example: {
          setupSql: 'CREATE TABLE cupons (id INTEGER PRIMARY KEY, codigo VARCHAR(20) UNIQUE, desconto NUMERIC(5,2));',
          sql: "SELECT column_name, data_type FROM information_schema.columns WHERE table_name = 'cupons' ORDER BY ordinal_position;",
          caption: 'A restrição UNIQUE já está ativa: tentar inserir dois cupons com o mesmo código daria erro.',
        },
        exercises: [
          {
            id: 'u6l3e1',
            type: 'write_sql',
            mutates: true,
            prompt:
              'Crie uma tabela chamada avaliacoes com: id (INTEGER, chave primária), email_cliente (VARCHAR(100), que não pode se repetir) e nota (INTEGER).',
            referenceSql: 'CREATE TABLE avaliacoes (id INTEGER PRIMARY KEY, email_cliente VARCHAR(100) UNIQUE, nota INTEGER);',
            verifyQuery:
              "SELECT column_name, data_type FROM information_schema.columns WHERE table_name = 'avaliacoes' ORDER BY ordinal_position;",
            hint: 'UNIQUE vai logo depois do tipo da coluna email_cliente.',
            explanation:
              'UNIQUE impede que dois registros tenham o mesmo valor naquela coluna — diferente de PRIMARY KEY, uma tabela pode ter várias colunas UNIQUE ao mesmo tempo.',
          },
          {
            id: 'u6l3e2',
            type: 'fill_blank',
            template: 'CREATE TABLE produtos_teste (id INTEGER PRIMARY KEY, codigo VARCHAR(20) ___);',
            correctAnswers: ['UNIQUE'],
            hint: 'Palavra que impede valores repetidos numa coluna.',
            explanation: 'UNIQUE garante que não existam dois valores iguais nessa coluna entre as linhas da tabela.',
          },
        ],
      },
    ],
  },

  {
    id: 'u7',
    number: 7,
    title: 'Avaliação Final',
    description: 'Revisão geral combinando filtros, ordenação, manipulação e criação de tabelas.',
    lessons: [
      {
        id: 'u7l1',
        title: 'Revisão: filtros e ordenação',
        intro:
          'Antes do desafio final, vamos combinar o que você aprendeu nas Unidades 3 e 4: filtrar com WHERE e múltiplas condições, e organizar o resultado com ORDER BY.',
        example: {
          sql: "SELECT nome, preco FROM produtos WHERE categoria = 'Eletronicos' ORDER BY preco DESC;",
          caption: 'WHERE filtra, ORDER BY organiza — os dois trabalhando juntos.',
        },
        exercises: [
          {
            id: 'u7l1e1',
            type: 'write_sql',
            prompt: 'Mostre nome e idade dos clientes de Manaus, ordenados por idade do mais novo para o mais velho.',
            referenceSql: "SELECT nome, idade FROM clientes WHERE cidade = 'Manaus' ORDER BY idade ASC;",
            hint: 'WHERE cidade = ... combinado com ORDER BY idade ASC.',
            explanation:
              "SELECT nome, idade FROM clientes WHERE cidade = 'Manaus' ORDER BY idade ASC; filtra só os clientes de Manaus e depois ordena pelo campo idade, do menor para o maior.",
          },
          {
            id: 'u7l1e2',
            type: 'find_error',
            buggyQuery: 'SELECT nome FROM clientes WHERE idade BETWEEN 20 30;',
            options: [
              { id: 'a', text: 'Falta a palavra AND entre 20 e 30' },
              { id: 'b', text: 'BETWEEN não existe em SQL' },
              { id: 'c', text: 'Falta ORDER BY' },
              { id: 'd', text: 'idade deveria estar entre aspas' },
            ],
            correctOptionId: 'a',
            hint: 'Reveja a sintaxe de BETWEEN da Unidade 3.',
            explanation: 'A sintaxe correta é BETWEEN valor1 AND valor2 — os dois limites são ligados pela palavra AND.',
          },
        ],
      },
      {
        id: 'u7l2',
        title: 'Revisão: manipulação e criação',
        intro: 'Agora revisamos INSERT, UPDATE e CREATE TABLE das Unidades 5 e 6, já misturados num cenário só.',
        example: {
          sql: 'SELECT * FROM produtos WHERE estoque = 0;',
          caption: 'Produtos zerados no estoque — útil pra decidir o que repor.',
        },
        exercises: [
          {
            id: 'u7l2e1',
            type: 'write_sql',
            mutates: true,
            prompt:
              "Insira um novo produto: id 11, nome 'Capa para Notebook', categoria 'Acessorios', preco 69.90, estoque 15.",
            referenceSql:
              "INSERT INTO produtos (id, nome, categoria, preco, estoque) VALUES (11, 'Capa para Notebook', 'Acessorios', 69.90, 15);",
            verifyQuery: 'SELECT id, nome, categoria, preco, estoque FROM produtos WHERE id = 11;',
            hint: 'INSERT INTO produtos (colunas) VALUES (valores);',
            explanation: 'Mesmo padrão da Unidade 5: colunas entre parênteses, valores em VALUES, na mesma ordem.',
          },
          {
            id: 'u7l2e2',
            type: 'fill_blank',
            template: 'UPDATE produtos ___ estoque = estoque + 5 WHERE id = 1;',
            correctAnswers: ['SET'],
            hint: 'Palavra que introduz a mudança de valor no UPDATE.',
            explanation:
              'SET define o novo valor da coluna. Aqui, estoque = estoque + 5 soma 5 ao valor que já existia — um jeito comum de repor estoque.',
          },
        ],
      },
      {
        id: 'u7l3',
        title: 'Desafio final combinando tudo',
        intro:
          'Último passo da trilha iniciante: combine filtro, ordenação e limite numa consulta só, do jeito que você faria numa situação real.',
        example: {
          sql: 'SELECT DISTINCT cidade FROM clientes ORDER BY cidade;',
          caption: 'DISTINCT, ORDER BY e tudo que você aprendeu, trabalhando junto.',
        },
        exercises: [
          {
            id: 'u7l3e1',
            type: 'write_sql',
            prompt:
              'Mostre nome e preço dos produtos com preço entre 50 e 300, ordenados do mais barato para o mais caro, trazendo só os 3 primeiros.',
            referenceSql: 'SELECT nome, preco FROM produtos WHERE preco BETWEEN 50 AND 300 ORDER BY preco ASC LIMIT 3;',
            hint: 'WHERE preco BETWEEN ... AND ... + ORDER BY preco ASC + LIMIT 3.',
            explanation:
              'A consulta combina BETWEEN pro filtro de faixa de preço, ORDER BY ASC pra ordem crescente e LIMIT 3 pra cortar o resultado nos 3 primeiros.',
          },
          {
            id: 'u7l3e2',
            type: 'write_sql',
            prompt: 'Mostre as cidades distintas dos clientes com mais de 25 anos.',
            referenceSql: 'SELECT DISTINCT cidade FROM clientes WHERE idade > 25;',
            hint: 'DISTINCT cidade + WHERE idade > 25.',
            explanation: 'DISTINCT remove cidades repetidas, e o WHERE já filtra só os clientes com mais de 25 anos antes disso.',
          },
        ],
      },
    ],
  },
];

export function getAllLessonsFlat() {
  const flat = [];
  UNITS.forEach((unit) => {
    unit.lessons.forEach((lesson, idx) => {
      flat.push({ unitId: unit.id, unitNumber: unit.number, lesson, lessonIndex: idx });
    });
  });
  return flat;
}

export function getLessonById(lessonId) {
  for (const unit of UNITS) {
    const lesson = unit.lessons.find((l) => l.id === lessonId);
    if (lesson) return { unit, lesson };
  }
  return null;
}
