// Unidade 7: Avaliação Final
// Gerado a partir do currículo original — conteúdo intacto, só reorganizado em arquivo próprio.

export default {
  "id": "u10",
  "number": 10,
  "title": "Avaliação Final do Capítulo 1",
  "description": "Revisão geral combinando filtros, ordenação, manipulação e criação de tabelas.",
  "lessons": [
    {
      "id": "u10l1",
      "title": "Revisão: filtros e ordenação",
      "intro": "Antes do desafio final, vamos combinar o que você aprendeu nas Unidades 3 e 4: filtrar com WHERE e múltiplas condições, e organizar o resultado com ORDER BY.",
      "example": {
        "sql": "SELECT nome, preco FROM produtos WHERE categoria = 'Eletronicos' ORDER BY preco DESC;",
        "caption": "WHERE filtra, ORDER BY organiza — os dois trabalhando juntos."
      },
      "exercises": [
        {
          "id": "u10l1e1",
          "type": "write_sql",
          "prompt": "Mostre nome e idade dos clientes de Manaus, ordenados por idade do mais novo para o mais velho.",
          "referenceSql": "SELECT nome, idade FROM clientes WHERE cidade = 'Manaus' ORDER BY idade ASC;",
          "hint": "WHERE cidade = ... combinado com ORDER BY idade ASC.",
          "explanation": "SELECT nome, idade FROM clientes WHERE cidade = 'Manaus' ORDER BY idade ASC; filtra só os clientes de Manaus e depois ordena pelo campo idade, do menor para o maior."
        },
        {
          "id": "u10l1e2",
          "type": "find_error",
          "buggyQuery": "SELECT nome FROM clientes WHERE idade BETWEEN 20 30;",
          "options": [
            {
              "id": "a",
              "text": "Falta a palavra AND entre 20 e 30"
            },
            {
              "id": "b",
              "text": "BETWEEN não existe em SQL"
            },
            {
              "id": "c",
              "text": "Falta ORDER BY"
            },
            {
              "id": "d",
              "text": "idade deveria estar entre aspas"
            }
          ],
          "correctOptionId": "a",
          "hint": "Reveja a sintaxe de BETWEEN da Unidade 3.",
          "explanation": "A sintaxe correta é BETWEEN valor1 AND valor2 — os dois limites são ligados pela palavra AND."
        }
      ]
    },
    {
      "id": "u10l2",
      "title": "Revisão: manipulação e criação",
      "intro": "Agora revisamos INSERT, UPDATE e CREATE TABLE das Unidades 5 e 6, já misturados num cenário só.",
      "example": {
        "sql": "SELECT * FROM produtos WHERE estoque = 0;",
        "caption": "Produtos zerados no estoque — útil pra decidir o que repor."
      },
      "exercises": [
        {
          "id": "u10l2e1",
          "type": "write_sql",
          "mutates": true,
          "prompt": "Insira um novo produto: id 11, nome 'Capa para Notebook', categoria 'Acessorios', preco 69.90, estoque 15.",
          "referenceSql": "INSERT INTO produtos (id, nome, categoria, preco, estoque) VALUES (11, 'Capa para Notebook', 'Acessorios', 69.90, 15);",
          "verifyQuery": "SELECT id, nome, categoria, preco, estoque FROM produtos WHERE id = 11;",
          "hint": "INSERT INTO produtos (colunas) VALUES (valores);",
          "explanation": "Mesmo padrão da Unidade 5: colunas entre parênteses, valores em VALUES, na mesma ordem."
        },
        {
          "id": "u10l2e2",
          "type": "fill_blank",
          "template": "UPDATE produtos ___ estoque = estoque + 5 WHERE id = 1;",
          "correctAnswers": [
            "SET"
          ],
          "hint": "Palavra que introduz a mudança de valor no UPDATE.",
          "explanation": "SET define o novo valor da coluna. Aqui, estoque = estoque + 5 soma 5 ao valor que já existia — um jeito comum de repor estoque."
        }
      ]
    },
    {
      "id": "u10l3",
      "title": "Desafio final combinando tudo",
      "intro": "Último passo da trilha iniciante: combine filtro, ordenação e limite numa consulta só, do jeito que você faria numa situação real.",
      "example": {
        "sql": "SELECT DISTINCT cidade FROM clientes ORDER BY cidade;",
        "caption": "DISTINCT, ORDER BY e tudo que você aprendeu, trabalhando junto."
      },
      "exercises": [
        {
          "id": "u10l3e1",
          "type": "write_sql",
          "prompt": "Mostre nome e preço dos produtos com preço entre 50 e 300, ordenados do mais barato para o mais caro, trazendo só os 3 primeiros.",
          "referenceSql": "SELECT nome, preco FROM produtos WHERE preco BETWEEN 50 AND 300 ORDER BY preco ASC LIMIT 3;",
          "hint": "WHERE preco BETWEEN ... AND ... + ORDER BY preco ASC + LIMIT 3.",
          "explanation": "A consulta combina BETWEEN pro filtro de faixa de preço, ORDER BY ASC pra ordem crescente e LIMIT 3 pra cortar o resultado nos 3 primeiros."
        },
        {
          "id": "u10l3e2",
          "type": "write_sql",
          "prompt": "Mostre as cidades distintas dos clientes com mais de 25 anos.",
          "referenceSql": "SELECT DISTINCT cidade FROM clientes WHERE idade > 25;",
          "hint": "DISTINCT cidade + WHERE idade > 25.",
          "explanation": "DISTINCT remove cidades repetidas, e o WHERE já filtra só os clientes com mais de 25 anos antes disso."
        }
      ]
    },
    {
      "id": "u10l4",
      "title": "Revisão: nulos, agregação e combinação de tabelas",
      "intro": "Fechando o capítulo de verdade: combine o que você aprendeu nas Unidades 7, 8 e 9 — NULL, funções de agregação com GROUP BY, e JOIN ligando as três tabelas.",
      "example": {
        "sql": "SELECT c.cidade, COUNT(*) AS total_pedidos FROM pedidos pe INNER JOIN clientes c ON pe.cliente_id = c.id GROUP BY c.cidade;",
        "caption": "JOIN junta as tabelas, GROUP BY agrupa por cidade, e COUNT(*) soma quantos pedidos cada grupo tem."
      },
      "exercises": [
        {
          "id": "u10l4e1",
          "type": "write_sql",
          "prompt": "Mostre quantos produtos existem em cada categoria, ignorando produtos sem categoria definida, com o apelido total.",
          "referenceSql": "SELECT categoria, COUNT(*) AS total FROM produtos WHERE categoria IS NOT NULL GROUP BY categoria;",
          "hint": "WHERE categoria IS NOT NULL + GROUP BY categoria + COUNT(*) AS total.",
          "explanation": "O WHERE tira os produtos sem categoria antes de agrupar, e COUNT(*) conta quantos produtos sobraram em cada grupo de categoria."
        },
        {
          "id": "u10l4e2",
          "type": "write_sql",
          "prompt": "Mostre o nome do cliente e o nome do produto de todos os pedidos, ordenado pelo nome do cliente.",
          "referenceSql": "SELECT c.nome, pr.nome AS produto FROM pedidos pe INNER JOIN clientes c ON pe.cliente_id = c.id INNER JOIN produtos pr ON pe.produto_id = pr.id ORDER BY c.nome;",
          "hint": "Dois INNER JOIN (um com clientes, outro com produtos) + ORDER BY c.nome.",
          "explanation": "Cada INNER JOIN liga uma tabela a mais usando o id certo — pedidos no meio, conectando clientes de um lado e produtos do outro."
        }
      ]
    }
  ]
};
