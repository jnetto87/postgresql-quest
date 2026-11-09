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
