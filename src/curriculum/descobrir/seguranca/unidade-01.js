// Minicurso Segurança, Unidade 1: SQL Injection — o que é e como acontece

export default {
  id: 'ms1',
  number: 1,
  title: 'SQL Injection: o que é e como acontece',
  description: 'A vulnerabilidade mais clássica de aplicações com banco de dados — entender como ela nasce antes de aprender a evitar.',
  lessons: [
    {
      id: 'ms1l1',
      title: 'Como um app monta uma consulta SQL',
      intro:
        'Quando um app precisa buscar um cliente pelo email digitado por alguém, ele monta uma consulta SQL colando esse texto dentro do comando. Se o app faz isso por concatenação simples de string (juntar pedaços de texto), em vez de separar "o comando" do "dado digitado", ele vira uma porta aberta: o que a pessoa digita deixa de ser só um valor e passa a poder mudar o comando inteiro.',
      example: {
        sql: "SELECT 'SELECT * FROM clientes WHERE email = ''' || 'ana@email.com' || ''';' AS consulta_montada;",
        caption: 'Isso é o tipo de concatenação que um app vulnerável faz por trás — aqui simulada só como texto, pra você ver a consulta final que seria montada.',
      },
      exercises: [
        {
          id: 'ms1l1e1',
          type: 'find_error',
          buggyQuery:
            "// Código do app (pseudocódigo), NÃO é SQL: \nquery = \"SELECT * FROM clientes WHERE email = '\" + email_digitado + \"'\";",
          options: [
            { id: 'a', text: 'O valor digitado pela pessoa é colado direto no comando, sem nenhuma separação' },
            { id: 'b', text: 'Falta um ponto e vírgula no final' },
            { id: 'c', text: 'SELECT deveria vir em minúsculo' },
            { id: 'd', text: 'A tabela clientes está com nome errado' },
          ],
          correctOptionId: 'a',
          hint: 'Pense no que acontece se email_digitado não for um email normal, mas sim um texto pensado pra mudar o comando.',
          explanation:
            'Colar o valor digitado direto dentro do texto do comando é exatamente o que permite SQL Injection — o valor deixa de ser só um dado e passa a poder alterar a estrutura da consulta.',
        },
        {
          id: 'ms1l1e2',
          type: 'fill_blank',
          template: "query = \"SELECT * FROM clientes WHERE email = '\" + ___ + \"'\";",
          correctAnswers: ['email_digitado', 'entrada_do_usuario', 'input'],
          hint: 'O que é colado ali é exatamente o que vem de fora, sem filtro nenhum.',
          explanation:
            'Qualquer texto vindo direto de quem usa o app (um formulário, uma URL) que seja colado sem tratamento vira o ponto de entrada do ataque.',
        },
      ],
    },
    {
      id: 'ms1l2',
      title: 'O clássico ataque OR \'1\'=\'1\'',
      intro:
        'O payload mais famoso de SQL Injection é digitar algo como\u00A0',
      example: {
        sql: "SELECT 'SELECT * FROM clientes WHERE email = '''' OR ''1''=''1' || ';' AS consulta_que_o_atacante_cria;",
        caption: 'Em vez de um email, o atacante digita algo que fecha as aspas e adiciona uma condição sempre verdadeira — a consulta final nem parece mais um filtro de verdade.',
      },
      exercises: [
        {
          id: 'ms1l2e1',
          type: 'find_error',
          buggyQuery: "SELECT * FROM clientes WHERE email = '' OR '1'='1';",
          options: [
            { id: 'a', text: "OR '1'='1' é sempre verdadeiro, então a condição do WHERE deixa de filtrar qualquer coisa" },
            { id: 'b', text: "O email vazio '' é inválido em SQL" },
            { id: 'c', text: "Falta um AND no lugar do OR" },
            { id: 'd', text: "'1'='1' deveria ser 1=1 sem aspas" },
          ],
          correctOptionId: 'a',
          hint: "'1'='1' é sempre verdade — o que isso faz com um WHERE que só tinha uma condição ligada por OR a essa?",
          explanation:
            "Como '1'='1' é sempre verdadeiro e está ligado por OR, a cláusula WHERE inteira vira sempre verdadeira — a consulta passa a retornar TODAS as linhas da tabela, não só a de um email específico.",
        },
        {
          id: 'ms1l2e2',
          type: 'fill_blank',
          template: "-- Pra uma condição OR sempre ser verdadeira, um dos dois lados precisa ser sempre ___.",
          correctAnswers: ['verdadeiro', 'true', 'verdade'],
          hint: 'Pense na tabela-verdade do OR: quando ele é verdadeiro mesmo com um lado falso?',
          explanation: 'Num OR, basta UM dos lados ser verdadeiro pra condição inteira ser verdadeira — por isso um lado sempre-verdadeiro quebra o filtro inteiro.',
        },
      ],
    },
    {
      id: 'ms1l3',
      title: 'Por que isso é tão perigoso',
      intro:
        'Vazar todos os clientes de uma tabela já seria grave — mas o mesmo princípio de "meu texto virou parte do comando" pode ser usado pra ler dados de OUTRAS tabelas (com UNION SELECT), apagar dados (se o app rodar DELETE/DROP sem proteção nenhuma), ou até descobrir a estrutura do banco inteiro, um pedaço de cada vez.',
      example: {
        sql: "SELECT 'SELECT nome FROM produtos WHERE id = -1 UNION SELECT senha FROM usuarios' AS exemplo_de_ataque_mais_avancado;",
        caption: 'O mesmo princípio de concatenação sem proteção, usado pra tentar ler uma tabela completamente diferente da que o app pretendia mostrar.',
      },
      exercises: [
        {
          id: 'ms1l3e1',
          type: 'find_error',
          buggyQuery:
            '// App que busca produto por id, direto de um parâmetro da URL:\nquery = "SELECT nome, preco FROM produtos WHERE id = " + id_da_url;',
          options: [
            { id: 'a', text: 'Um id digitado como "1 OR 1=1" faria a consulta retornar todos os produtos, não só um' },
            { id: 'b', text: 'Faltam aspas em volta de id_da_url' },
            { id: 'c', text: 'preco deveria vir antes de nome' },
            { id: 'd', text: 'Isso só seria um problema se fosse texto, não número' },
          ],
          correctOptionId: 'a',
          hint: 'Mesmo sendo um número esperado, nada impede a pessoa de digitar outra coisa no lugar.',
          explanation:
            'Mesmo campos "numéricos" sofrem SQL Injection quando concatenados direto — nada no código impede que o valor enviado seja um texto como "1 OR 1=1" em vez de um número de verdade.',
        },
        {
          id: 'ms1l3e2',
          type: 'fill_blank',
          template: 'Mesmo um campo que o app "espera" ser número ainda pode sofrer injection, porque o problema real é a ___, não o tipo esperado do dado.',
          correctAnswers: ['concatenação', 'concatenacao'],
          hint: 'O problema nunca foi o tipo do dado — é como ele chega até o comando.',
          explanation: 'O risco não está no tipo de dado esperado, está em colar texto não confiável direto dentro do comando SQL.',
        },
      ],
    },
  ],
};
