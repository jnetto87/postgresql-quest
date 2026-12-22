// Unidade 5: Manipulando Dados
// Gerado a partir do currículo original — conteúdo intacto, só reorganizado em arquivo próprio.

export default {
  "id": "u5",
  "number": 5,
  "title": "Manipulando Dados",
  "description": "INSERT INTO, VALUES, UPDATE, SET, DELETE, RETURNING e UPSERT — e os cuidados ao alterar e excluir dados.",
  "lessons": [
    {
      "id": "u5l1",
      "title": "INSERT INTO: adicionando registros",
      "intro": "INSERT INTO tabela (colunas) VALUES (valores); cria uma linha nova. Cada valor em VALUES corresponde, na mesma ordem, à coluna listada antes dele — a primeira coluna recebe o primeiro valor, e assim por diante.",
      "example": {
        "setupSql": "INSERT INTO produtos (id, nome, categoria, preco, estoque) VALUES (9, 'Fone Bluetooth', 'Eletrônicos', 129.90, 20);",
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
    },
    {
      "id": "u5l4",
      "title": "RETURNING: vendo o resultado sem precisar de um SELECT separado",
      "intro": "RETURNING, no final de um INSERT, UPDATE ou DELETE, devolve as colunas que você pedir da linha afetada — sem precisar rodar um SELECT depois pra conferir o que aconteceu. É especialmente útil quando o próprio banco gera algum valor (como um id automático), porque é o único jeito de saber esse valor na hora, sem outra consulta.",
      "example": {
        "sql": "INSERT INTO produtos (id, nome, categoria, preco, estoque) VALUES (91, 'Suporte de Monitor', 'Eletrônicos', 79.90, 15) RETURNING id, nome;",
        "caption": "RETURNING id, nome devolve exatamente essas duas colunas da linha que acabou de ser inserida, no mesmo comando."
      },
      "exercises": [
        {
          "id": "u5l4e1",
          "type": "find_error",
          "buggyQuery": "INSERT INTO produtos (id, nome, preco) VALUES (93, 'Mouse Pad', 29.90) RETURN id;",
          "options": [
            { "id": "a", "text": "A palavra certa é RETURNING, não RETURN" },
            { "id": "b", "text": "Falta a palavra TABLE antes de produtos" },
            { "id": "c", "text": "id não pode ser devolvido, só colunas de texto" },
            { "id": "d", "text": "RETURN deveria vir antes do INSERT, não depois" }
          ],
          "correctOptionId": "a",
          "hint": "É quase a palavra certa, mas falta um pedaço dela.",
          "explanation": "A palavra-chave é RETURNING (com -ING no final) — RETURN sozinho não existe nesse contexto e dá erro de sintaxe."
        },
        {
          "id": "u5l4e2",
          "type": "fill_blank",
          "template": "INSERT INTO produtos (id, nome, preco) VALUES (93, 'Mouse Pad', 29.90) ___ id, nome;",
          "correctAnswers": ["RETURNING"],
          "hint": "Palavra que devolve colunas da linha afetada, no final do comando.",
          "explanation": "RETURNING, no final do INSERT, devolve as colunas pedidas da linha que acabou de ser inserida."
        }
      ]
    },
    {
      "id": "u5l5",
      "title": "UPSERT: inserir ou atualizar, dependendo do caso",
      "intro": "INSERT ... ON CONFLICT (coluna) DO UPDATE é o chamado UPSERT — tenta inserir uma linha nova, mas se já existir uma linha com o mesmo valor numa coluna protegida (geralmente a chave primária), atualiza essa linha existente em vez de dar erro de duplicata. EXCLUDED representa a linha que você tentou inserir, usada dentro do SET pra pegar os valores novos.",
      "example": {
        "sql": "INSERT INTO produtos (id, nome, categoria, preco, estoque) VALUES (1, 'Teclado Mecânico', 'Eletrônicos', 299.90, 20) ON CONFLICT (id) DO UPDATE SET preco = EXCLUDED.preco, estoque = EXCLUDED.estoque;",
        "caption": "Como já existe um produto com id 1, em vez de dar erro de chave duplicada, o preço e o estoque dele são atualizados pros novos valores."
      },
      "exercises": [
        {
          "id": "u5l5e1",
          "type": "write_sql",
          "mutates": true,
          "prompt": "Tente inserir um produto com id 3 (que já existe), nome 'Monitor Ultrawide', categoria 'Eletrônicos', preco 999.00 e estoque 10 — mas em vez de dar erro, faça o comando ATUALIZAR o preco e o estoque do produto existente para esses novos valores.",
          "referenceSql": "INSERT INTO produtos (id, nome, categoria, preco, estoque) VALUES (3, 'Monitor Ultrawide', 'Eletrônicos', 999.00, 10) ON CONFLICT (id) DO UPDATE SET preco = EXCLUDED.preco, estoque = EXCLUDED.estoque;",
          "verifyQuery": "SELECT id, preco, estoque FROM produtos WHERE id = 3;",
          "hint": "ON CONFLICT (id) DO UPDATE SET coluna = EXCLUDED.coluna;",
          "explanation": "ON CONFLICT (id) detecta que já existe uma linha com id 3, e DO UPDATE SET ... = EXCLUDED.... atualiza os valores dela em vez de recusar a inserção."
        },
        {
          "id": "u5l5e2",
          "type": "fill_blank",
          "template": "INSERT INTO produtos (id, nome, preco) VALUES (3, 'Monitor Ultrawide', 999.00) ON CONFLICT (id) DO ___ SET preco = EXCLUDED.preco;",
          "correctAnswers": ["UPDATE"],
          "hint": "O que fazer com a linha existente, em vez de recusar o INSERT.",
          "explanation": "DO UPDATE SET é o que transforma o conflito de chave duplicada numa atualização, em vez de um erro."
        }
      ]
    }
  ]
};
