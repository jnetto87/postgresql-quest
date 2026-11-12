// Unidade 1: Fundamentos do Banco de Dados
// Gerado a partir do currículo original — conteúdo intacto, só reorganizado em arquivo próprio.

export default {
  "id": "u1",
  "number": 1,
  "title": "Fundamentos do Banco de Dados",
  "description": "O que é um banco de dados, o que é o PostgreSQL e como tabelas, linhas e colunas se encaixam.",
  "lessons": [
    {
      "id": "u1l1",
      "title": "Banco de dados e PostgreSQL",
      "intro": "Um banco de dados é um sistema organizado para guardar informações de forma estruturada, para que seja fácil buscar, filtrar e atualizar depois. O PostgreSQL é um SGBD (Sistema Gerenciador de Banco de Dados): o programa que guarda seus dados em tabelas e entende os comandos SQL que você escreve para conversar com ele. Pense numa tabela como uma planilha: cada linha é um registro, cada coluna é uma informação sobre esse registro.",
      "example": {
        "sql": "SELECT * FROM clientes;",
        "caption": "O asterisco (*) significa \"todas as colunas\". FROM indica de qual tabela os dados vêm."
      },
      "exercises": [
        {
          "id": "u1l1e1",
          "type": "write_sql",
          "prompt": "Escreva uma consulta que mostre todos os dados (todas as colunas) da tabela produtos.",
          "referenceSql": "SELECT * FROM produtos;",
          "hint": "Use SELECT * FROM seguido do nome da tabela.",
          "explanation": "SELECT * FROM produtos; pede ao PostgreSQL todas as colunas (*) de todas as linhas da tabela produtos. É a consulta mais básica possível — útil para explorar uma tabela que você ainda não conhece."
        },
        {
          "id": "u1l1e2",
          "type": "fill_blank",
          "template": "SELECT * ___ clientes;",
          "correctAnswers": [
            "FROM"
          ],
          "hint": "É a palavra que indica de qual tabela os dados estão vindo.",
          "explanation": "FROM é obrigatório em praticamente toda consulta: ele diz ao PostgreSQL em qual tabela procurar os dados pedidos no SELECT."
        }
      ]
    },
    {
      "id": "u1l2",
      "title": "Linhas, colunas, registros e campos",
      "intro": "Numa tabela, cada linha é chamada de registro (um cliente, um produto). Cada coluna é chamada de campo (nome, preço, idade). Quando você escreve SELECT nome, preco, está pedindo apenas os campos que importam para sua pergunta, em vez de trazer a tabela inteira — isso deixa a consulta mais rápida e o resultado mais fácil de ler.",
      "example": {
        "sql": "SELECT nome, preco FROM produtos;",
        "caption": "Listar colunas separadas por vírgula traz só os campos pedidos, na ordem em que você escreveu."
      },
      "exercises": [
        {
          "id": "u1l2e1",
          "type": "write_sql",
          "prompt": "Mostre apenas as colunas nome e cidade da tabela clientes.",
          "referenceSql": "SELECT nome, cidade FROM clientes;",
          "hint": "Separe os nomes das colunas por vírgula depois do SELECT.",
          "explanation": "Cada coluna pedida entra separada por vírgula: SELECT nome, cidade FROM clientes; traz só esses dois campos de cada cliente, na ordem pedida."
        },
        {
          "id": "u1l2e2",
          "type": "find_error",
          "buggyQuery": "SELECT nome preco FROM produtos;",
          "options": [
            {
              "id": "a",
              "text": "Falta uma vírgula entre nome e preco"
            },
            {
              "id": "b",
              "text": "O nome da tabela está errado"
            },
            {
              "id": "c",
              "text": "Falta a palavra FROM"
            },
            {
              "id": "d",
              "text": "SELECT está escrito errado"
            }
          ],
          "correctOptionId": "a",
          "hint": "Compare com o exemplo da lição: como as colunas são separadas?",
          "explanation": "Sem a vírgula, o PostgreSQL entende \"preco\" como um apelido estranho para a coluna \"nome\", em vez de uma segunda coluna. A forma correta é SELECT nome, preco FROM produtos;"
        }
      ]
    },
    {
      "id": "u1l3",
      "title": "Introdução ao SQL",
      "intro": "SQL (Structured Query Language) é a linguagem usada para conversar com bancos de dados relacionais como o PostgreSQL. Com poucos comandos — SELECT, FROM, WHERE, ORDER BY — você consegue fazer praticamente qualquer pergunta sobre os dados guardados. A partir daqui você vai combinar esses blocos básicos para escrever consultas cada vez mais específicas.",
      "example": {
        "sql": "SELECT id, nome FROM clientes;",
        "caption": "Mesmo exemplo simples, mas já mostra o padrão que você vai repetir em toda consulta: SELECT + colunas + FROM + tabela."
      },
      "exercises": [
        {
          "id": "u1l3e1",
          "type": "write_sql",
          "prompt": "Mostre as colunas id e nome de todos os produtos.",
          "referenceSql": "SELECT id, nome FROM produtos;",
          "hint": "Mesmo padrão do exemplo, trocando a tabela.",
          "explanation": "SELECT id, nome FROM produtos; segue exatamente a estrutura SELECT colunas FROM tabela — a base de toda consulta SQL que você vai escrever daqui pra frente."
        },
        {
          "id": "u1l3e2",
          "type": "fill_blank",
          "template": "___ nome, email FROM clientes;",
          "correctAnswers": [
            "SELECT"
          ],
          "hint": "É o comando que inicia toda consulta de leitura de dados.",
          "explanation": "Toda consulta que busca dados começa com SELECT, seguido das colunas desejadas."
        }
      ]
    }
  ]
};
