// Unidade 4: Organizando Resultados
// Gerado a partir do currículo original — conteúdo intacto, só reorganizado em arquivo próprio.

export default {
  "id": "u4",
  "number": 4,
  "title": "Organizando Resultados",
  "description": 'ORDER BY, ASC, DESC, LIMIT, OFFSET, DISTINCT e DISTINCT ON.',
  "lessons": [
    {
      "id": "u4l1",
      "title": "ORDER BY: ordenando resultados",
      "intro": "Por padrão, o PostgreSQL não garante nenhuma ordem específica para as linhas. ORDER BY define explicitamente por qual coluna ordenar, e ASC (crescente, padrão) ou DESC (decrescente) definem a direção.",
      "example": {
        "sql": "SELECT nome, preco FROM produtos ORDER BY preco DESC;",
        "caption": "Os produtos mais caros aparecem primeiro."
      },
      "exercises": [
        {
          "id": "u4l1e1",
          "type": "write_sql",
          "prompt": "Mostre todos os clientes ordenados por idade, do mais novo para o mais velho.",
          "referenceSql": "SELECT * FROM clientes ORDER BY idade ASC;",
          "hint": "ASC é a ordem crescente (do menor para o maior).",
          "explanation": "ORDER BY idade ASC ordena do menor valor de idade para o maior — ou seja, do mais novo para o mais velho."
        },
        {
          "id": "u4l1e2",
          "type": "fill_blank",
          "template": "SELECT * FROM produtos ORDER BY preco ___;",
          "correctAnswers": [
            "DESC"
          ],
          "hint": "Para os mais caros aparecerem primeiro, a ordem precisa ser decrescente.",
          "explanation": "DESC ordena do maior para o menor valor — os produtos mais caros ficam no topo do resultado."
        }
      ]
    },
    {
      "id": "u4l2",
      "title": "LIMIT e OFFSET",
      "intro": "LIMIT corta o resultado para um número máximo de linhas — essencial quando você só quer \"os 5 primeiros\" de algo. OFFSET pula um número de linhas antes de começar a retornar resultados, útil para paginação.",
      "example": {
        "sql": "SELECT * FROM produtos ORDER BY preco DESC LIMIT 3;",
        "caption": "Os 3 produtos mais caros, graças à combinação de ORDER BY com LIMIT."
      },
      "exercises": [
        {
          "id": "u4l2e1",
          "type": "write_sql",
          "prompt": "Mostre os 3 clientes mais velhos.",
          "referenceSql": "SELECT * FROM clientes ORDER BY idade DESC LIMIT 3;",
          "hint": "Ordene por idade decrescente, depois limite a 3 linhas.",
          "explanation": "Primeiro ORDER BY idade DESC coloca os mais velhos no topo, depois LIMIT 3 corta o resultado para só as 3 primeiras linhas."
        },
        {
          "id": "u4l2e2",
          "type": "find_error",
          "buggyQuery": "SELECT * FROM produtos LIMIT 3 ORDER BY preco DESC;",
          "options": [
            {
              "id": "a",
              "text": "ORDER BY precisa vir antes de LIMIT"
            },
            {
              "id": "b",
              "text": "LIMIT não aceita o número 3"
            },
            {
              "id": "c",
              "text": "Falta a palavra WHERE"
            },
            {
              "id": "d",
              "text": "DESC deveria ser DESCENDING"
            }
          ],
          "correctOptionId": "a",
          "hint": "Pense na ordem lógica: primeiro você ordena, depois corta?",
          "explanation": "A ordem correta das cláusulas é SELECT ... FROM ... WHERE ... ORDER BY ... LIMIT. Colocar LIMIT antes de ORDER BY gera erro de sintaxe."
        }
      ]
    },
    {
      "id": "u4l3",
      "title": "DISTINCT: eliminando duplicados",
      "intro": "Quando várias linhas têm o mesmo valor numa coluna, DISTINCT remove as repetições do resultado, mostrando cada valor só uma vez. É útil para responder perguntas como \"quais cidades diferentes meus clientes moram?\".",
      "example": {
        "sql": "SELECT DISTINCT cidade FROM clientes;",
        "caption": "Cada cidade aparece uma única vez, mesmo que vários clientes morem nela."
      },
      "exercises": [
        {
          "id": "u4l3e1",
          "type": "write_sql",
          "prompt": "Mostre as categorias de produtos existentes, sem repetição.",
          "referenceSql": "SELECT DISTINCT categoria FROM produtos;",
          "hint": "DISTINCT antes do nome da coluna.",
          "explanation": "DISTINCT categoria remove duplicatas, mostrando cada categoria de produto apenas uma vez."
        },
        {
          "id": "u4l3e2",
          "type": "fill_blank",
          "template": "SELECT ___ cidade FROM clientes;",
          "correctAnswers": [
            "DISTINCT"
          ],
          "hint": "Palavra que remove valores repetidos do resultado.",
          "explanation": "DISTINCT elimina linhas duplicadas do resultado, considerando as colunas selecionadas."
        }
      ]
    },
    {
      "id": "u4l4",
      "title": "DISTINCT ON: só a linha mais relevante de cada grupo",
      "intro": "DISTINCT ON (coluna) é um recurso exclusivo do PostgreSQL — não existe em SQL padrão. Ele mostra só UMA linha por valor distinto da coluna indicada, escolhendo qual linha usando o ORDER BY logo em seguida. É a ferramenta certa pra perguntas como \"qual foi o pedido mais recente de cada cliente?\" sem precisar de uma window function.",
      "example": {
        "sql": "SELECT DISTINCT ON (cliente_id) cliente_id, id, data_pedido FROM pedidos ORDER BY cliente_id, data_pedido DESC;",
        "caption": "Pra cada cliente_id diferente, só a linha com a data_pedido mais recente aparece — o ORDER BY decide qual linha \"vence\" dentro de cada grupo."
      },
      "exercises": [
        {
          "id": "u4l4e1",
          "type": "write_sql",
          "prompt": "Mostre o produto_id, o id do pedido e a quantidade do pedido mais recente de cada produto — ou seja, uma linha por produto_id, com a data_pedido mais recente.",
          "referenceSql": "SELECT DISTINCT ON (produto_id) produto_id, id, quantidade FROM pedidos ORDER BY produto_id, data_pedido DESC;",
          "hint": "DISTINCT ON (coluna) ... ORDER BY coluna, outra_coluna DESC",
          "explanation": "DISTINCT ON (produto_id) garante uma linha só por produto_id; o ORDER BY (primeiro por produto_id, depois por data_pedido DESC) decide que a linha mantida é sempre a mais recente de cada grupo."
        },
        {
          "id": "u4l4e2",
          "type": "fill_blank",
          "template": "SELECT ___ ON (cliente_id) * FROM pedidos ORDER BY cliente_id, data_pedido DESC;",
          "correctAnswers": ["DISTINCT"],
          "hint": "A mesma palavra do DISTINCT comum, só que seguida de ON (coluna).",
          "explanation": "DISTINCT ON (coluna) é a sintaxe — sem o ON, DISTINCT sozinho compararia a linha inteira, não um grupo por coluna."
        }
      ]
    }
  ]
};
