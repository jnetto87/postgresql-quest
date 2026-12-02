// Unidade 6: Criando Tabelas
// Gerado a partir do currículo original — conteúdo intacto, só reorganizado em arquivo próprio.

export default {
  "id": "u6",
  "number": 6,
  "title": "Criando Tabelas",
  "description": "CREATE TABLE, tipos de dados básicos, PRIMARY KEY, NOT NULL, UNIQUE e GENERATED ALWAYS AS IDENTITY.",
  "lessons": [
    {
      "id": "u6l1",
      "title": "CREATE TABLE e tipos de dados básicos",
      "intro": "CREATE TABLE nome (coluna1 tipo1, coluna2 tipo2, ...); cria uma tabela nova. Tipos comuns: INTEGER (números inteiros), VARCHAR(n) (texto com limite de n caracteres), TEXT (texto sem limite), BOOLEAN (verdadeiro/falso) e DATE (datas).",
      "example": {
        "setupSql": "CREATE TABLE fornecedores (id INTEGER, nome VARCHAR(100), ativo BOOLEAN);",
        "sql": "SELECT column_name, data_type FROM information_schema.columns WHERE table_name = 'fornecedores' ORDER BY ordinal_position;",
        "caption": "information_schema.columns é uma tabela do próprio PostgreSQL que mostra a estrutura que acabamos de criar."
      },
      "exercises": [
        {
          "id": "u6l1e1",
          "type": "write_sql",
          "mutates": true,
          "prompt": "Crie uma tabela chamada funcionarios com as colunas: id (INTEGER), nome (VARCHAR(100)), ativo (BOOLEAN).",
          "referenceSql": "CREATE TABLE funcionarios (id INTEGER, nome VARCHAR(100), ativo BOOLEAN);",
          "verifyQuery": "SELECT column_name, data_type FROM information_schema.columns WHERE table_name = 'funcionarios' ORDER BY ordinal_position;",
          "hint": "CREATE TABLE nome (coluna1 tipo1, coluna2 tipo2, coluna3 tipo3);",
          "explanation": "CREATE TABLE define o nome da tabela e, entre parênteses, cada coluna seguida do seu tipo de dado, separadas por vírgula."
        },
        {
          "id": "u6l1e2",
          "type": "fill_blank",
          "template": "___ TABLE categorias (id INTEGER, nome VARCHAR(50));",
          "correctAnswers": [
            "CREATE"
          ],
          "hint": "Palavra que cria algo novo no banco de dados.",
          "explanation": "CREATE TABLE é o comando que cria uma tabela nova no banco de dados."
        }
      ]
    },
    {
      "id": "u6l2",
      "title": "PRIMARY KEY e NOT NULL",
      "intro": "PRIMARY KEY marca a coluna que identifica cada linha de forma única — não pode repetir e não pode ser nula. NOT NULL, usado sozinho em outra coluna, só exige que ela sempre tenha algum valor preenchido.",
      "example": {
        "setupSql": "CREATE TABLE marcas (id INTEGER PRIMARY KEY, nome VARCHAR(100) NOT NULL);",
        "sql": "SELECT column_name, is_nullable FROM information_schema.columns WHERE table_name = 'marcas' ORDER BY ordinal_position;",
        "caption": "is_nullable mostra NO para a coluna nome, porque ela tem NOT NULL."
      },
      "exercises": [
        {
          "id": "u6l2e1",
          "type": "write_sql",
          "mutates": true,
          "prompt": "Crie uma tabela chamada categorias_produto com: id (INTEGER, chave primária) e nome (VARCHAR(50), que não pode ficar vazio).",
          "referenceSql": "CREATE TABLE categorias_produto (id INTEGER PRIMARY KEY, nome VARCHAR(50) NOT NULL);",
          "verifyQuery": "SELECT column_name, is_nullable FROM information_schema.columns WHERE table_name = 'categorias_produto' ORDER BY ordinal_position;",
          "hint": "PRIMARY KEY logo depois do tipo da coluna id; NOT NULL logo depois do tipo da coluna nome.",
          "explanation": "PRIMARY KEY identifica cada linha de forma única (e por isso já não aceita NULL). NOT NULL, à parte, exige que a coluna sempre tenha um valor preenchido."
        },
        {
          "id": "u6l2e2",
          "type": "find_error",
          "buggyQuery": "CREATE TABLE marcas (id INTEGER PRIMARY, nome VARCHAR(100));",
          "options": [
            {
              "id": "a",
              "text": "PRIMARY está incompleto — o correto é PRIMARY KEY"
            },
            {
              "id": "b",
              "text": "Falta o NOT NULL"
            },
            {
              "id": "c",
              "text": "VARCHAR deveria ser TEXT"
            },
            {
              "id": "d",
              "text": "Falta a palavra CREATE"
            }
          ],
          "correctOptionId": "a",
          "hint": "A restrição de chave primária se escreve com duas palavras.",
          "explanation": "A restrição de chave primária sempre se escreve com as duas palavras juntas: PRIMARY KEY."
        }
      ]
    },
    {
      "id": "u6l3",
      "title": "UNIQUE e revisão de CREATE TABLE",
      "intro": "UNIQUE garante que não existam dois valores iguais naquela coluna entre as linhas da tabela. É diferente de PRIMARY KEY: uma tabela só pode ter uma PRIMARY KEY, mas pode ter várias colunas UNIQUE.",
      "example": {
        "setupSql": "CREATE TABLE cupons (id INTEGER PRIMARY KEY, codigo VARCHAR(20) UNIQUE, desconto NUMERIC(5,2));",
        "sql": "SELECT column_name, data_type FROM information_schema.columns WHERE table_name = 'cupons' ORDER BY ordinal_position;",
        "caption": "A restrição UNIQUE já está ativa: tentar inserir dois cupons com o mesmo código daria erro."
      },
      "exercises": [
        {
          "id": "u6l3e1",
          "type": "write_sql",
          "mutates": true,
          "prompt": "Crie uma tabela chamada avaliacoes com: id (INTEGER, chave primária), email_cliente (VARCHAR(100), que não pode se repetir) e nota (INTEGER).",
          "referenceSql": "CREATE TABLE avaliacoes (id INTEGER PRIMARY KEY, email_cliente VARCHAR(100) UNIQUE, nota INTEGER);",
          "verifyQuery": "SELECT column_name, data_type FROM information_schema.columns WHERE table_name = 'avaliacoes' ORDER BY ordinal_position;",
          "hint": "UNIQUE vai logo depois do tipo da coluna email_cliente.",
          "explanation": "UNIQUE impede que dois registros tenham o mesmo valor naquela coluna — diferente de PRIMARY KEY, uma tabela pode ter várias colunas UNIQUE ao mesmo tempo."
        },
        {
          "id": "u6l3e2",
          "type": "fill_blank",
          "template": "CREATE TABLE produtos_teste (id INTEGER PRIMARY KEY, codigo VARCHAR(20) ___);",
          "correctAnswers": [
            "UNIQUE"
          ],
          "hint": "Palavra que impede valores repetidos numa coluna.",
          "explanation": "UNIQUE garante que não existam dois valores iguais nessa coluna entre as linhas da tabela."
        }
      ]
    },
    {
      "id": "u6l4",
      "title": "Gerando IDs automaticamente (o jeito moderno)",
      "intro": "Até agora você criou tabelas escolhendo cada id à mão nos INSERTs. GENERATED ALWAYS AS IDENTITY é a forma moderna (e parte do padrão SQL) de deixar o próprio Postgres gerar o id sozinho — por baixo, ele cria uma sequence, um contador independente que nunca volta atrás, nem com ROLLBACK (por isso ids podem ter \"buracos\", e isso é normal). É a sucessora do antigo SERIAL, que ainda funciona mas não é mais a recomendação atual. Aproveitando: você também vai notar exemplos usando TEXT no lugar de VARCHAR(100) daqui pra frente — hoje TEXT é a preferência mais comum pra texto sem tamanho fixo, já que não existe vantagem real de performance em ter um limite artificial; os dois continuam válidos, é só convenção.",
      "example": {
        "setupSql": "CREATE TABLE categorias_v2 (id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY, nome text NOT NULL);",
        "sql": "SELECT column_name, data_type, is_identity FROM information_schema.columns WHERE table_name = 'categorias_v2' ORDER BY ordinal_position;",
        "caption": "is_identity mostra YES pra coluna id — ela não precisa (e nem deveria) ser informada nos INSERTs."
      },
      "exercises": [
        {
          "id": "u6l4e1",
          "type": "write_sql",
          "mutates": true,
          "prompt": "Crie uma tabela chamada marcas_produto com: id (chave primária com geração automática, no estilo moderno) e nome (TEXT, obrigatório).",
          "referenceSql": "CREATE TABLE marcas_produto (id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY, nome text NOT NULL);",
          "verifyQuery": "SELECT column_name, data_type, is_identity FROM information_schema.columns WHERE table_name = 'marcas_produto' ORDER BY ordinal_position;",
          "hint": "id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY",
          "explanation": "GENERATED ALWAYS AS IDENTITY faz o Postgres gerar o id sozinho a cada INSERT — você nunca mais precisa informar esse valor na mão."
        },
        {
          "id": "u6l4e2",
          "type": "fill_blank",
          "template": "CREATE TABLE fornecedores_v2 (id bigint ___ ALWAYS AS IDENTITY PRIMARY KEY, nome text);",
          "correctAnswers": ["GENERATED"],
          "hint": "Palavra que inicia a sintaxe de identidade automática.",
          "explanation": "GENERATED ALWAYS AS IDENTITY é a sintaxe completa — GENERATED sozinho não funciona sem o resto."
        }
      ]
    }
  ]
};
