// Unidade 2: Primeiros Comandos
// Gerado a partir do currículo original — conteúdo intacto, só reorganizado em arquivo próprio.

export default {
  "id": "u2",
  "number": 2,
  "title": "Primeiros Comandos",
  "description": "Selecionando colunas específicas e dando apelidos com AS.",
  "lessons": [
    {
      "id": "u2l1",
      "title": "Selecionando colunas específicas",
      "intro": "Trazer todas as colunas com * é prático para explorar, mas no dia a dia você quase sempre quer só os campos relevantes para a pergunta que está respondendo. Pedir só o necessário também é mais eficiente para o banco de dados, especialmente em tabelas grandes.",
      "example": {
        "sql": "SELECT nome, categoria FROM produtos;",
        "caption": "Aqui pedimos só duas colunas, ignorando preço e estoque."
      },
      "exercises": [
        {
          "id": "u2l1e1",
          "type": "write_sql",
          "prompt": "Mostre o nome e o preço de todos os produtos.",
          "referenceSql": "SELECT nome, preco FROM produtos;",
          "hint": "Duas colunas, separadas por vírgula.",
          "explanation": "SELECT nome, preco FROM produtos; traz exatamente os dois campos pedidos, para todas as linhas da tabela."
        },
        {
          "id": "u2l1e2",
          "type": "find_error",
          "buggyQuery": "SELECT nome, email cidade FROM clientes;",
          "options": [
            {
              "id": "a",
              "text": "Falta uma vírgula entre email e cidade"
            },
            {
              "id": "b",
              "text": "A tabela clientes não existe"
            },
            {
              "id": "c",
              "text": "Faltam aspas em cidade"
            },
            {
              "id": "d",
              "text": "O SELECT está no lugar errado"
            }
          ],
          "correctOptionId": "a",
          "hint": "Conte quantas colunas foram pedidas e quantas vírgulas existem.",
          "explanation": "Três colunas exigem duas vírgulas. Sem a vírgula entre email e cidade, o PostgreSQL tenta interpretar \"cidade\" como apelido de \"email\"."
        }
      ]
    },
    {
      "id": "u2l2",
      "title": "Apelidos com AS",
      "intro": "AS renomeia uma coluna só no resultado exibido, sem alterar o nome real da coluna na tabela. É útil para deixar relatórios mais legíveis ou para dar nome a colunas calculadas que você vai aprender mais adiante.",
      "example": {
        "sql": "SELECT nome AS cliente FROM clientes;",
        "caption": "A coluna continua se chamando \"nome\" na tabela — só o cabeçalho do resultado muda para \"cliente\"."
      },
      "exercises": [
        {
          "id": "u2l2e1",
          "type": "write_sql",
          "prompt": "Mostre a coluna nome da tabela produtos com o apelido produto.",
          "referenceSql": "SELECT nome AS produto FROM produtos;",
          "hint": "coluna AS apelido",
          "explanation": "SELECT nome AS produto FROM produtos; renomeia a coluna \"nome\" para \"produto\" apenas no resultado."
        },
        {
          "id": "u2l2e2",
          "type": "fill_blank",
          "template": "SELECT preco ___ valor FROM produtos;",
          "correctAnswers": [
            "AS"
          ],
          "hint": "Palavra que cria um apelido para a coluna.",
          "explanation": "AS é a palavra-chave que cria um apelido (alias) para a coluna no resultado exibido."
        }
      ]
    },
    {
      "id": "u2l3",
      "title": "Praticando SELECT e FROM",
      "intro": "Antes de avançar para filtros, vale consolidar o básico: escolher colunas certas, da tabela certa, sem erros de digitação. Esses dois comandos (SELECT e FROM) vão aparecer em literalmente toda consulta que você escrever daqui em diante.",
      "example": {
        "sql": "SELECT nome, cidade FROM clientes;",
        "caption": "Combinação simples que você já domina: colunas específicas de uma tabela específica."
      },
      "exercises": [
        {
          "id": "u2l3e1",
          "type": "write_sql",
          "prompt": "Mostre nome, email e cidade de todos os clientes.",
          "referenceSql": "SELECT nome, email, cidade FROM clientes;",
          "hint": "Três colunas separadas por vírgula.",
          "explanation": "SELECT nome, email, cidade FROM clientes; traz os três campos pedidos, de todas as linhas."
        },
        {
          "id": "u2l3e2",
          "type": "find_error",
          "buggyQuery": "SELECT nome FROM produto;",
          "options": [
            {
              "id": "a",
              "text": "O nome da tabela está errado (é \"produtos\", não \"produto\")"
            },
            {
              "id": "b",
              "text": "Falta uma vírgula"
            },
            {
              "id": "c",
              "text": "SELECT deveria ser minúsculo"
            },
            {
              "id": "d",
              "text": "Falta a palavra WHERE"
            }
          ],
          "correctOptionId": "a",
          "hint": "Compare o nome da tabela com o schema mostrado nas lições anteriores.",
          "explanation": "A tabela se chama \"produtos\" (no plural). Usar \"produto\" gera um erro de \"tabela não existe\", porque o PostgreSQL é exato quanto a nomes."
        }
      ]
    }
  ]
};
