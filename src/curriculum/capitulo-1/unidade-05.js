// Unidade 5: Manipulando Dados
// Gerado a partir do currículo original — conteúdo intacto, só reorganizado em arquivo próprio.

export default {
  "id": "u5",
  "number": 5,
  "title": "Manipulando Dados",
  "description": "INSERT INTO, VALUES, UPDATE, SET e DELETE — e os cuidados ao alterar e excluir dados.",
  "lessons": [
    {
      "id": "u5l1",
      "title": "INSERT INTO: adicionando registros",
      "intro": "INSERT INTO tabela (colunas) VALUES (valores); cria uma linha nova. Cada valor em VALUES corresponde, na mesma ordem, à coluna listada antes dele — a primeira coluna recebe o primeiro valor, e assim por diante.",
      "example": {
        "setupSql": "INSERT INTO produtos (id, nome, categoria, preco, estoque) VALUES (9, 'Fone Bluetooth', 'Eletronicos', 129.90, 20);",
        "sql": "SELECT * FROM produtos WHERE id = 9;",
        "caption": "Depois do INSERT, uma consulta SELECT confirma que a linha nova está lá."
      },
      "exercises": [
        {
          "id": "u5l1e1",
          "type": "write_sql",
          "mutates": true,
          "prompt": "Insira um novo cliente: id 9, nome 'Igor Prado', email 'igor.prado@email.com', cidade 'Manaus', idade 29, data_cadastro '2024-07-01'.",
          "referenceSql": "INSERT INTO clientes (id, nome, email, cidade, idade, data_cadastro) VALUES (9, 'Igor Prado', 'igor.prado@email.com', 'Manaus', 29, '2024-07-01');",
          "verifyQuery": "SELECT id, nome, email, cidade, idade, data_cadastro FROM clientes WHERE id = 9;",
          "hint": "Liste as colunas entre parênteses na mesma ordem dos valores em VALUES, com textos entre aspas simples.",
          "explanation": "INSERT INTO clientes (colunas) VALUES (valores) cria uma linha nova na tabela clientes. A ordem dos valores precisa bater exatamente com a ordem das colunas declaradas."
        },
        {
          "id": "u5l1e2",
          "type": "fill_blank",
          "template": "INSERT INTO produtos (id, nome, preco) ___ (10, 'Suporte de Celular', 39.90);",
          "correctAnswers": [
            "VALUES"
          ],
          "hint": "Palavra que introduz a lista de valores a inserir.",
          "explanation": "VALUES introduz os valores que serão inseridos, na mesma ordem das colunas listadas logo antes."
        }
      ]
    },
    {
      "id": "u5l2",
      "title": "UPDATE e SET: alterando registros",
      "intro": "UPDATE tabela SET coluna = valor WHERE condicao; altera dados já existentes. O WHERE aqui é crítico: sem ele, TODAS as linhas da tabela são alteradas, não só a que você queria. Sempre confira o WHERE antes de rodar um UPDATE.",
      "example": {
        "setupSql": "UPDATE produtos SET estoque = 0 WHERE id = 3;",
        "sql": "SELECT id, nome, estoque FROM produtos WHERE id = 3;",
        "caption": "SET define o novo valor da coluna; WHERE garante que só a linha certa seja alterada."
      },
      "exercises": [
        {
          "id": "u5l2e1",
          "type": "write_sql",
          "mutates": true,
          "prompt": "Atualize o preço do produto com id 2 para 79.90.",
          "referenceSql": "UPDATE produtos SET preco = 79.90 WHERE id = 2;",
          "verifyQuery": "SELECT id, nome, preco FROM produtos WHERE id = 2;",
          "hint": "UPDATE tabela SET coluna = valor WHERE condicao;",
          "explanation": "UPDATE produtos SET preco = 79.90 WHERE id = 2; altera só a linha com id 2 — o WHERE é o que impede que todas as outras linhas também mudem."
        },
        {
          "id": "u5l2e2",
          "type": "find_error",
          "buggyQuery": "UPDATE clientes SET cidade = 'Fortaleza';",
          "options": [
            {
              "id": "a",
              "text": "Falta o WHERE — sem ele, TODOS os clientes terão a cidade alterada"
            },
            {
              "id": "b",
              "text": "SET deveria ser WHERE"
            },
            {
              "id": "c",
              "text": "Falta a palavra INTO depois de UPDATE"
            },
            {
              "id": "d",
              "text": "'Fortaleza' deveria estar sem aspas"
            }
          ],
          "correctOptionId": "a",
          "hint": "Pense no que acontece quando nenhuma condição é dada.",
          "explanation": "Um UPDATE sem WHERE afeta TODAS as linhas da tabela — um dos erros mais perigosos e mais comuns em SQL. Sempre revise o WHERE antes de confirmar um UPDATE."
        }
      ]
    },
    {
      "id": "u5l3",
      "title": "DELETE: removendo registros",
      "intro": "DELETE FROM tabela WHERE condicao; remove linhas. O mesmo cuidado do UPDATE se aplica aqui: sem WHERE, a tabela inteira fica vazia.",
      "example": {
        "setupSql": "DELETE FROM pedidos WHERE id = 10;",
        "sql": "SELECT id FROM pedidos ORDER BY id;",
        "caption": "O pedido com id 10 não aparece mais na lista depois do DELETE."
      },
      "exercises": [
        {
          "id": "u5l3e1",
          "type": "write_sql",
          "mutates": true,
          "prompt": "Remova o pedido com id 5.",
          "referenceSql": "DELETE FROM pedidos WHERE id = 5;",
          "verifyQuery": "SELECT id FROM pedidos ORDER BY id;",
          "hint": "DELETE FROM tabela WHERE condicao;",
          "explanation": "DELETE FROM pedidos WHERE id = 5; remove apenas a linha com id 5. Sem o WHERE, todos os pedidos seriam apagados."
        },
        {
          "id": "u5l3e2",
          "type": "fill_blank",
          "template": "DELETE ___ pedidos WHERE id = 7;",
          "correctAnswers": [
            "FROM"
          ],
          "hint": "Mesma palavra usada no SELECT para indicar a tabela.",
          "explanation": "FROM indica de qual tabela a linha será removida — aqui, o efeito é apagar dados em vez de apenas lê-los."
        }
      ]
    }
  ]
};
