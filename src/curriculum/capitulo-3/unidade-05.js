// Seção 3, Unidade 5: Views e Funções

const SETUP_ESTOQUE = `
DROP VIEW IF EXISTS produtos_em_falta;
DROP TABLE IF EXISTS estoque_loja;
CREATE TABLE estoque_loja (
  id INTEGER PRIMARY KEY,
  nome VARCHAR(100) NOT NULL,
  categoria VARCHAR(50),
  preco NUMERIC(10,2),
  estoque INTEGER
);
INSERT INTO estoque_loja (id, nome, categoria, preco, estoque) VALUES
  (1, 'Teclado Mecânico', 'Eletrônicos', 349.90, 12),
  (2, 'Mouse Sem Fio', 'Eletrônicos', 89.90, 0),
  (3, 'Cadeira Gamer', 'Móveis', 1299.00, 3),
  (4, 'Luminária de Mesa', 'Móveis', 59.90, 0);
`;

export default {
  id: 'u25',
  number: 5,
  title: 'Views e Funções',
  description: 'Salvar consultas com nome usando CREATE VIEW, consultar a view como tabela, e criar funções SQL reutilizáveis com CREATE FUNCTION.',
  lessons: [
    {
      id: 'u25l1',
      title: 'CREATE VIEW: uma consulta salva com nome',
      intro:
        'Uma view é um SELECT salvo com nome dentro do banco. Ela não guarda cópia dos dados: toda vez que você consulta a view, o SELECT dela roda de novo sobre as tabelas de verdade. É o jeito de não repetir o mesmo filtro em todo lugar.',
      example: {
        setupSql: SETUP_ESTOQUE + 'CREATE VIEW produtos_em_falta AS SELECT nome, categoria FROM estoque_loja WHERE estoque = 0;',
        sql: 'SELECT * FROM produtos_em_falta;',
        caption: 'A view produtos_em_falta foi criada no preparo da lição — consultar ela é igual a consultar uma tabela.',
      },
      exercises: [
        {
          id: 'u25l1e1',
          type: 'write_sql',
          mutates: true,
          setupSql: SETUP_ESTOQUE,
          prompt: 'Crie uma view chamada produtos_em_falta mostrando nome e categoria dos produtos da tabela estoque_loja com estoque igual a 0.',
          referenceSql: 'CREATE VIEW produtos_em_falta AS SELECT nome, categoria FROM estoque_loja WHERE estoque = 0;',
          verifyQuery: 'SELECT nome, categoria FROM produtos_em_falta ORDER BY nome;',
          hint: 'CREATE VIEW produtos_em_falta AS SELECT ... WHERE estoque = 0;',
          explanation: 'A view guarda a consulta, não os dados — se o estoque mudar, a view mostra o resultado novo na próxima consulta.',
        },
        {
          id: 'u25l1e2',
          type: 'fill_blank',
          template: 'CREATE ___ produtos_caros AS SELECT nome, preco FROM estoque_loja WHERE preco > 500;',
          correctAnswers: ['VIEW'],
          hint: 'Palavra que cria uma consulta salva com nome.',
          explanation: 'CREATE VIEW nome AS SELECT ... salva a consulta; depois é só SELECT FROM nome.',
        },
      ],
    },
    {
      id: 'u25l2',
      title: 'Consultando e atualizando views',
      intro:
        'View se consulta como tabela: dá pra filtrar, ordenar e até juntar com outras tabelas. E pra mudar a definição sem apagar e recriar, CREATE OR REPLACE VIEW substitui a consulta mantendo o mesmo nome.',
      example: {
        setupSql: SETUP_ESTOQUE + 'CREATE VIEW produtos_em_falta AS SELECT nome, categoria FROM estoque_loja WHERE estoque = 0;',
        sql: "SELECT nome FROM produtos_em_falta WHERE categoria = 'Eletrônicos';",
        caption: 'O WHERE de fora filtra o resultado da view — por baixo, o Postgres junta tudo numa consulta só.',
      },
      exercises: [
        {
          id: 'u25l2e1',
          type: 'write_sql',
          setupSql: SETUP_ESTOQUE + 'CREATE VIEW produtos_em_falta AS SELECT nome, categoria FROM estoque_loja WHERE estoque = 0;',
          prompt: "A view produtos_em_falta já existe. Mostre só o nome dos produtos em falta da categoria 'Móveis', consultando a view.",
          referenceSql: "SELECT nome FROM produtos_em_falta WHERE categoria = 'Móveis';",
          hint: "SELECT nome FROM produtos_em_falta WHERE categoria = 'Móveis';",
          explanation: 'Consultar view é igual a consultar tabela — o filtro extra entra no WHERE normalmente.',
        },
        {
          id: 'u25l2e2',
          type: 'write_sql',
          mutates: true,
          setupSql: SETUP_ESTOQUE + 'CREATE VIEW produtos_em_falta AS SELECT nome, categoria FROM estoque_loja WHERE estoque = 0;',
          prompt: 'Atualize a view produtos_em_falta para mostrar também o preco (nome, categoria e preco), sem apagar a view: use CREATE OR REPLACE VIEW.',
          referenceSql: 'CREATE OR REPLACE VIEW produtos_em_falta AS SELECT nome, categoria, preco FROM estoque_loja WHERE estoque = 0;',
          verifyQuery: 'SELECT nome, categoria, preco FROM produtos_em_falta ORDER BY nome;',
          hint: 'CREATE OR REPLACE VIEW produtos_em_falta AS SELECT nome, categoria, preco ...',
          explanation: 'CREATE OR REPLACE VIEW troca a definição mantendo o nome — quem já consulta a view continua funcionando.',
        },
      ],
    },
    {
      id: 'u25l3',
      title: 'CREATE FUNCTION: lógica reutilizável no banco',
      intro:
        'Uma função SQL recebe parâmetros e devolve um valor (ou uma tabela), e pode ser chamada dentro de qualquer SELECT. É o lugar de guardar uma regra que se repete — como calcular preço com desconto — uma vez só.',
      example: {
        setupSql: "CREATE OR REPLACE FUNCTION preco_com_desconto(preco NUMERIC, desconto NUMERIC) RETURNS NUMERIC AS $$ SELECT preco - (preco * desconto / 100); $$ LANGUAGE SQL;",
        sql: 'SELECT nome, preco, preco_com_desconto(preco, 10) AS preco_final FROM produtos;',
        caption: 'A função preco_com_desconto foi criada no preparo e é chamada linha a linha, como uma função pronta do Postgres.',
      },
      exercises: [
        {
          id: 'u25l3e1',
          type: 'write_sql',
          mutates: true,
          prompt: 'Crie uma função chamada dobro que recebe um número inteiro (INTEGER) e retorna o dobro dele. Use CREATE OR REPLACE FUNCTION com LANGUAGE SQL.',
          referenceSql: 'CREATE OR REPLACE FUNCTION dobro(numero INTEGER) RETURNS INTEGER AS $$ SELECT numero * 2; $$ LANGUAGE SQL;',
          verifyQuery: 'SELECT dobro(21) AS resultado;',
          hint: 'CREATE OR REPLACE FUNCTION dobro(numero INTEGER) RETURNS INTEGER AS $$ SELECT numero * 2; $$ LANGUAGE SQL;',
          explanation: 'A função guarda a regra uma vez; depois qualquer consulta pode chamar dobro(valor) em vez de repetir a conta.',
        },
        {
          id: 'u25l3e2',
          type: 'find_error',
          buggyQuery: 'CREATE FUNCTION desconto(preco NUMERIC) RETURNS NUMERIC AS $$ SELECT preco * 0.9; $$ LANGUAGE SQL; SELECT desconto FROM produtos;',
          options: [
            { id: 'a', text: 'Função não pode retornar NUMERIC' },
            { id: 'b', text: 'Pra chamar a função é desconto(preco), com parênteses e o argumento — não só o nome' },
            { id: 'c', text: 'LANGUAGE SQL não existe, só plpgsql' },
            { id: 'd', text: 'Falta um WHERE na consulta' },
          ],
          correctOptionId: 'b',
          hint: 'Função se chama igual às prontas do Postgres, tipo UPPER(nome).',
          explanation: 'Sem parênteses e argumento, o Postgres procura uma coluna chamada desconto. O certo é SELECT desconto(preco) FROM produtos.',
        },
      ],
    },
  ],
};
