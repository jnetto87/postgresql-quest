// Minicurso Segurança, Unidade 2: SQL Injection — reconhecendo e corrigindo

export default {
  id: 'ms2',
  number: 2,
  title: 'SQL Injection: reconhecendo e corrigindo',
  description: 'A defesa de verdade contra SQL Injection — parâmetros preparados, e por que "escapar o texto na mão" não é suficiente.',
  lessons: [
    {
      id: 'ms2l1',
      title: 'A defesa real: parâmetros preparados',
      intro:
        'A correção de SQL Injection não é "filtrar palavras perigosas" — é nunca colar o valor digitado dentro do texto do comando. Parâmetros preparados (prepared statements) separam o comando SQL do valor: o comando é enviado com um espaço reservado (tipo $1 ou %s), e o valor vai separado, nunca interpretado como parte do SQL.',
      example: {
        sql: "SELECT 'SELECT * FROM clientes WHERE email = $1' AS comando_preparado, 'ana@email.com'' OR ''1''=''1' AS valor_enviado_separado;",
        caption: 'O comando e o valor viajam separados — mesmo que o valor contenha aspas ou OR, ele nunca vira parte da estrutura do SQL.',
      },
      exercises: [
        {
          id: 'ms2l1e1',
          type: 'find_error',
          buggyQuery:
            '// Duas versões do mesmo código — qual tem o problema?\nVERSÃO A: query = "SELECT * FROM clientes WHERE email = \'" + email + "\'";\nVERSÃO B: query = "SELECT * FROM clientes WHERE email = $1"; executar(query, [email]);',
          options: [
            { id: 'a', text: 'A versão A é vulnerável — cola o valor direto no texto do comando' },
            { id: 'b', text: 'A versão B é vulnerável — usa um símbolo estranho ($1)' },
            { id: 'c', text: 'As duas são igualmente seguras' },
            { id: 'd', text: 'As duas são igualmente vulneráveis' },
          ],
          correctOptionId: 'a',
          hint: 'Qual das duas separa o comando do valor, e qual cola os dois juntos como texto?',
          explanation:
            'A versão B usa um parâmetro preparado — $1 é só um espaço reservado, e o valor de email é enviado separado, nunca interpretado como parte do comando SQL. A versão A concatena tudo como texto, abrindo a porta pra injection.',
        },
        {
          id: 'ms2l1e2',
          type: 'fill_blank',
          template: 'Parâmetros preparados separam o ___ do valor enviado pelo usuário.',
          correctAnswers: ['comando', 'sql', 'comando sql'],
          hint: 'É exatamente essa separação que impede o valor de virar parte da estrutura da consulta.',
          explanation: 'O comando SQL (a estrutura) e o valor (o dado) trafegam separados — é essa separação que elimina a injection, não um filtro de palavras.',
        },
      ],
    },
    {
      id: 'ms2l2',
      title: 'Nem tudo pode ser parametrizado',
      intro:
        'Parâmetros preparados funcionam pra VALORES (o que vai depois de WHERE coluna = ...). Mas nomes de coluna, nomes de tabela e a direção de um ORDER BY não podem ser parametrizados do jeito normal — se esses vierem de input do usuário, a defesa precisa ser outra: uma lista de valores permitidos (allowlist), nunca aceitar qualquer texto.',
      example: {
        sql: "SELECT 'SELECT * FROM produtos ORDER BY ' || 'preco; DROP TABLE produtos; --' AS exemplo_perigoso;",
        caption: 'Se o nome da coluna de ordenação vem direto de um input sem checagem, um texto malicioso no lugar do nome da coluna pode incluir comandos extras.',
      },
      exercises: [
        {
          id: 'ms2l2e1',
          type: 'find_error',
          buggyQuery:
            '// App que ordena por uma coluna escolhida pelo usuário:\ncoluna = pegar_da_url("ordenar_por");\nquery = "SELECT * FROM produtos ORDER BY " + coluna;',
          options: [
            { id: 'a', text: 'coluna vem direto do usuário sem checar contra uma lista de colunas permitidas' },
            { id: 'b', text: 'ORDER BY não aceita nome de coluna, só número' },
            { id: 'c', text: 'Falta ASC ou DESC no final' },
            { id: 'd', text: 'produtos deveria estar entre aspas' },
          ],
          correctOptionId: 'a',
          hint: 'Nome de coluna não dá pra parametrizar como um valor normal — qual é a defesa certa aqui?',
          explanation:
            'Como ORDER BY não aceita parâmetro preparado pro nome da coluna, a defesa é verificar se coluna está numa lista fixa de nomes permitidos (ex: apenas "nome", "preco" ou "estoque") antes de montar a consulta.',
        },
        {
          id: 'ms2l2e2',
          type: 'fill_blank',
          template: 'Quando um dado não pode ser parametrizado (como nome de coluna), a defesa é comparar contra uma ___ de valores permitidos.',
          correctAnswers: ['lista', 'allowlist'],
          hint: 'O oposto de tentar bloquear valores perigosos é só permitir os valores conhecidos como seguros.',
          explanation: 'Uma allowlist (lista de permitidos) é mais segura que tentar bloquear valores perigosos — você só aceita o que já sabe que é seguro, rejeitando tudo mais.',
        },
      ],
    },
    {
      id: 'ms2l3',
      title: 'Por que "escapar aspas na mão" não basta',
      intro:
        'Uma defesa ingênua é tentar escapar manualmente caracteres perigosos (tipo trocar uma aspa simples por duas). O problema é que isso depende de pensar em TODOS os casos possíveis — e formatos de dado diferentes (unicode, encoding, comentários SQL como -- ou /* */) continuam escapando por brechas que uma defesa manual não previu. Parâmetro preparado nunca interpreta o valor como SQL, não importa o que tenha dentro — não existe "brecha" possível.',
      example: {
        sql: "SELECT 'SELECT * FROM clientes WHERE nome = ''ana'' --'' OR 1=1' AS exemplo_com_comentario_sql;",
        caption: "-- inicia um comentário em SQL — tudo depois dele na mesma linha é ignorado, o que pode ser usado pra 'apagar' o resto de uma consulta que o escaping manual não previu.",
      },
      exercises: [
        {
          id: 'ms2l3e1',
          type: 'find_error',
          buggyQuery:
            '// Defesa manual tentando bloquear aspas:\nfunction escapar(texto) {\n  return texto.replace("\'", "\'\'");\n}\nquery = "SELECT * FROM clientes WHERE nome = \'" + escapar(nome) + "\'";',
          options: [
            { id: 'a', text: 'Escapar manualmente é frágil — fica sempre tentando prever todos os casos, em vez de eliminar o problema na raiz' },
            { id: 'b', text: 'replace() não existe em JavaScript' },
            { id: 'c', text: 'Aspas duplas nunca precisam ser escapadas' },
            { id: 'd', text: 'Essa defesa é tão segura quanto parâmetro preparado' },
          ],
          correctOptionId: 'a',
          hint: 'Pense em comentários SQL (--), encoding alternativo, ou outros caracteres que essa função não trata.',
          explanation:
            'Escaping manual é uma lista de casos tratados — qualquer caso que a pessoa não pensou (comentários SQL, encoding, caracteres de controle) continua sendo uma brecha. Parâmetro preparado elimina a categoria inteira do problema.',
        },
        {
          id: 'ms2l3e2',
          type: 'fill_blank',
          template: 'Escaping manual tenta ___ casos perigosos; parâmetro preparado elimina a categoria toda do problema.',
          correctAnswers: ['prever', 'listar', 'bloquear'],
          hint: 'É o verbo que descreve tentar cobrir caso por caso, em vez de resolver a causa.',
          explanation: 'Escaping manual é reativo (tenta prever cada caso perigoso); parâmetro preparado é estrutural (o valor nunca é interpretado como SQL, não importa o que contenha).',
        },
      ],
    },
  ],
};
