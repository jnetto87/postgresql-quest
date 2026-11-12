// Unidade 3: Filtrando Dados
// Gerado a partir do currículo original — conteúdo intacto, só reorganizado em arquivo próprio.

export default {
  "id": "u3",
  "number": 3,
  "title": "Filtrando Dados",
  "description": "WHERE, operadores de comparação, AND, OR, NOT, IN, BETWEEN, LIKE e ILIKE.",
  "lessons": [
    {
      "id": "u3l1",
      "title": "WHERE e operadores de comparação",
      "intro": "WHERE filtra quais linhas aparecem no resultado, com base em uma condição. Os operadores de comparação (=, >, <, >=, <=, <>) definem essa condição. Sem WHERE, toda consulta traz a tabela inteira — com WHERE, você traz só o que interessa.",
      "example": {
        "sql": "SELECT * FROM clientes WHERE idade > 30;",
        "caption": "Só os clientes com idade maior que 30 aparecem no resultado."
      },
      "exercises": [
        {
          "id": "u3l1e1",
          "type": "write_sql",
          "prompt": "Mostre todos os produtos com preço maior que 200.",
          "referenceSql": "SELECT * FROM produtos WHERE preco > 200;",
          "hint": "WHERE coluna > valor",
          "explanation": "WHERE preco > 200 filtra apenas as linhas em que o valor da coluna preco é maior que 200."
        },
        {
          "id": "u3l1e2",
          "type": "fill_blank",
          "template": "SELECT * FROM clientes ___ idade > 20;",
          "correctAnswers": [
            "WHERE"
          ],
          "hint": "Palavra que introduz uma condição de filtro.",
          "explanation": "WHERE é a cláusula que filtra linhas com base em uma condição — aqui, idade maior que 20."
        }
      ]
    },
    {
      "id": "u3l2",
      "title": "Combinando condições: AND, OR, NOT",
      "intro": "AND exige que todas as condições sejam verdadeiras ao mesmo tempo. OR exige que pelo menos uma seja verdadeira. NOT inverte uma condição. Combinar esses operadores permite filtros bem mais específicos do que uma única condição.",
      "example": {
        "sql": "SELECT * FROM clientes WHERE cidade = 'Manaus' AND idade > 30;",
        "caption": "Só aparecem clientes que moram em Manaus E têm mais de 30 anos — as duas condições precisam ser verdadeiras."
      },
      "exercises": [
        {
          "id": "u3l2e1",
          "type": "write_sql",
          "prompt": "Mostre os produtos da categoria 'Eletronicos' com estoque maior que 10.",
          "referenceSql": "SELECT * FROM produtos WHERE categoria = 'Eletronicos' AND estoque > 10;",
          "hint": "Duas condições, ligadas por AND, texto entre aspas simples.",
          "explanation": "AND exige as duas condições ao mesmo tempo: categoria = 'Eletronicos' AND estoque > 10 só retorna produtos que satisfazem ambas."
        },
        {
          "id": "u3l2e2",
          "type": "find_error",
          "buggyQuery": "SELECT * FROM clientes WHERE cidade = Manaus;",
          "options": [
            {
              "id": "a",
              "text": "Faltam aspas simples em torno de Manaus: deveria ser 'Manaus'"
            },
            {
              "id": "b",
              "text": "Falta a palavra AND"
            },
            {
              "id": "c",
              "text": "O operador = deveria ser =="
            },
            {
              "id": "d",
              "text": "WHERE está no lugar errado"
            }
          ],
          "correctOptionId": "a",
          "hint": "Como o SQL diferencia texto de um nome de coluna?",
          "explanation": "Valores de texto precisam de aspas simples: 'Manaus'. Sem elas, o PostgreSQL tenta interpretar Manaus como se fosse uma coluna ou palavra-chave, e dá erro."
        }
      ]
    },
    {
      "id": "u3l3",
      "title": "IN, BETWEEN, LIKE e ILIKE",
      "intro": "IN verifica se um valor está dentro de uma lista. BETWEEN verifica se está dentro de um intervalo (incluindo os limites). LIKE busca um padrão de texto (% significa \"qualquer sequência de caracteres\"), e ILIKE faz a mesma busca ignorando maiúsculas/minúsculas.",
      "example": {
        "sql": "SELECT * FROM clientes WHERE cidade IN ('Manaus', 'Belem');",
        "caption": "IN substitui vários \"OR cidade = ...\" por uma lista só."
      },
      "exercises": [
        {
          "id": "u3l3e1",
          "type": "write_sql",
          "prompt": "Mostre os clientes com idade entre 20 e 30 (incluindo os limites).",
          "referenceSql": "SELECT * FROM clientes WHERE idade BETWEEN 20 AND 30;",
          "hint": "BETWEEN valor1 AND valor2",
          "explanation": "BETWEEN 20 AND 30 inclui as próprias idades 20 e 30 no resultado, além de tudo que está entre elas."
        },
        {
          "id": "u3l3e2",
          "type": "fill_blank",
          "template": "SELECT * FROM clientes WHERE nome ___ 'A%';",
          "correctAnswers": [
            "LIKE",
            "ILIKE"
          ],
          "hint": "Palavra usada para buscar um padrão de texto.",
          "explanation": "LIKE 'A%' busca nomes que começam com a letra A. O símbolo % representa qualquer sequência de caracteres depois do A."
        }
      ]
    }
  ]
};
