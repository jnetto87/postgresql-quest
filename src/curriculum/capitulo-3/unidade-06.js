// Seção 3, Unidade 6: Triggers e Auditoria

const SETUP_ITENS = `
DROP TABLE IF EXISTS auditoria_itens;
DROP TABLE IF EXISTS itens_loja;
CREATE TABLE itens_loja (
  id INTEGER PRIMARY KEY,
  nome VARCHAR(100) NOT NULL,
  preco NUMERIC(10,2)
);
CREATE TABLE auditoria_itens (
  id SERIAL PRIMARY KEY,
  acao VARCHAR(20) NOT NULL,
  item_id INTEGER,
  preco_antigo NUMERIC(10,2),
  preco_novo NUMERIC(10,2)
);
INSERT INTO itens_loja (id, nome, preco) VALUES
  (1, 'Teclado Mecânico', 349.90),
  (2, 'Mouse Sem Fio', 89.90);
`;

const FUNCAO_AUDITORIA = `
CREATE OR REPLACE FUNCTION registrar_auditoria() RETURNS trigger AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    INSERT INTO auditoria_itens (acao, item_id, preco_antigo, preco_novo)
    VALUES ('INSERT', NEW.id, NULL, NEW.preco);
  ELSIF TG_OP = 'UPDATE' THEN
    INSERT INTO auditoria_itens (acao, item_id, preco_antigo, preco_novo)
    VALUES ('UPDATE', NEW.id, OLD.preco, NEW.preco);
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;
`;

export default {
  id: 'u26',
  number: 6,
  title: 'Triggers e Auditoria',
  description: 'Reagir automaticamente a INSERT e UPDATE com triggers — e usar isso pra manter uma tabela de auditoria com OLD e NEW.',
  lessons: [
    {
      id: 'u26l1',
      title: 'O que é um trigger: o banco reagindo sozinho',
      intro:
        'Um trigger é uma função que o próprio banco executa automaticamente quando algo acontece numa tabela — um INSERT, um UPDATE, um DELETE. Você não chama o trigger: ele dispara sozinho, linha a linha, toda vez que o evento acontece.',
      example: {
        setupSql: SETUP_ITENS + FUNCAO_AUDITORIA +
          'CREATE TRIGGER trg_auditoria AFTER INSERT ON itens_loja FOR EACH ROW EXECUTE FUNCTION registrar_auditoria();' +
          "INSERT INTO itens_loja (id, nome, preco) VALUES (3, 'Cadeira Gamer', 1299.00);",
        sql: 'SELECT acao, item_id, preco_novo FROM auditoria_itens;',
        caption: 'Ninguém inseriu na auditoria na mão: o INSERT em itens_loja disparou o trigger, que registrou a ação sozinho.',
      },
      exercises: [
        {
          id: 'u26l1e1',
          type: 'fill_blank',
          template: 'CREATE ___ trg_auditoria AFTER INSERT ON itens_loja FOR EACH ROW EXECUTE FUNCTION registrar_auditoria();',
          correctAnswers: ['TRIGGER'],
          hint: 'Palavra que cria o gatilho automático.',
          explanation: 'CREATE TRIGGER nome AFTER INSERT ON tabela FOR EACH ROW EXECUTE FUNCTION ... é a forma completa do comando.',
        },
        {
          id: 'u26l1e2',
          type: 'find_error',
          buggyQuery: 'CREATE TRIGGER trg_auditoria INSERT ON itens_loja EXECUTE FUNCTION registrar_auditoria();',
          options: [
            { id: 'a', text: 'Trigger só funciona com DELETE' },
            { id: 'b', text: 'Falta dizer o momento (BEFORE/AFTER) e o FOR EACH ROW' },
            { id: 'c', text: 'EXECUTE FUNCTION não existe, é EXECUTE PROCEDURE antigo' },
            { id: 'd', text: 'O nome do trigger não pode começar com trg_' },
          ],
          correctOptionId: 'b',
          hint: 'O Postgres precisa saber QUANDO disparar e se é por linha ou por comando.',
          explanation: 'A sintaxe exige o momento (BEFORE ou AFTER), o evento (INSERT/UPDATE/DELETE) e FOR EACH ROW pra disparar linha a linha.',
        },
      ],
    },
    {
      id: 'u26l2',
      title: 'Criando o trigger de auditoria de INSERT',
      intro:
        'A função do trigger já está pronta no preparo desta lição: ela insere na tabela auditoria_itens os dados da linha nova, acessível pela variável NEW. Falta ligar essa função à tabela com CREATE TRIGGER ... AFTER INSERT.',
      example: {
        setupSql: SETUP_ITENS + FUNCAO_AUDITORIA,
        sql: 'SELECT nome, preco FROM itens_loja ORDER BY id;',
        caption: 'A tabela itens_loja e a função registrar_auditoria() já existem — o que falta é o trigger ligando as duas.',
      },
      exercises: [
        {
          id: 'u26l2e1',
          type: 'write_sql',
          mutates: true,
          setupSql: SETUP_ITENS + FUNCAO_AUDITORIA,
          prompt: 'Crie o trigger trg_auditoria que, depois de cada INSERT em itens_loja (AFTER INSERT, FOR EACH ROW), execute a função registrar_auditoria().',
          referenceSql: 'CREATE TRIGGER trg_auditoria AFTER INSERT ON itens_loja FOR EACH ROW EXECUTE FUNCTION registrar_auditoria();',
          verifyQuery: "SELECT c.relname AS tabela, p.proname AS funcao FROM pg_trigger t JOIN pg_class c ON c.oid = t.tgrelid JOIN pg_proc p ON p.oid = t.tgfoid WHERE t.tgname = 'trg_auditoria' AND NOT t.tgisinternal;",
          hint: 'CREATE TRIGGER trg_auditoria AFTER INSERT ON itens_loja FOR EACH ROW EXECUTE FUNCTION registrar_auditoria();',
          explanation: 'Com o trigger criado, todo INSERT futuro em itens_loja gera um registro de auditoria automaticamente, sem ninguém precisar lembrar de gravar.',
        },
        {
          id: 'u26l2e2',
          type: 'fill_blank',
          template: 'CREATE TRIGGER trg_auditoria ___ INSERT ON itens_loja FOR EACH ROW EXECUTE FUNCTION registrar_auditoria();',
          correctAnswers: ['AFTER'],
          hint: 'Momento do disparo: depois que a linha já entrou na tabela.',
          explanation: 'AFTER dispara depois do INSERT — ideal pra auditoria, porque a linha nova já existe quando o registro é feito.',
        },
      ],
    },
    {
      id: 'u26l3',
      title: 'OLD e NEW: auditando mudanças de preço',
      intro:
        'Num trigger de UPDATE, você tem acesso às duas versões da linha: OLD é como ela estava, NEW é como ficou. É assim que a auditoria guarda preço antigo e preço novo — quem mudou, de quanto pra quanto.',
      example: {
        setupSql: SETUP_ITENS + FUNCAO_AUDITORIA +
          'CREATE TRIGGER trg_auditoria AFTER UPDATE ON itens_loja FOR EACH ROW EXECUTE FUNCTION registrar_auditoria();' +
          'UPDATE itens_loja SET preco = 299.90 WHERE id = 1;',
        sql: 'SELECT acao, item_id, preco_antigo, preco_novo FROM auditoria_itens;',
        caption: 'O UPDATE disparou o trigger, que gravou OLD.preco (349.90) e NEW.preco (299.90) na auditoria.',
      },
      exercises: [
        {
          id: 'u26l3e1',
          type: 'write_sql',
          mutates: true,
          setupSql: SETUP_ITENS + FUNCAO_AUDITORIA +
            'CREATE TRIGGER trg_auditoria AFTER UPDATE ON itens_loja FOR EACH ROW EXECUTE FUNCTION registrar_auditoria();',
          prompt: 'O trigger de auditoria de UPDATE já está ativo. Atualize o preço do item id 2 para 79.90 e deixe o trigger registrar a mudança.',
          referenceSql: 'UPDATE itens_loja SET preco = 79.90 WHERE id = 2;',
          verifyQuery: 'SELECT acao, item_id, preco_antigo, preco_novo FROM auditoria_itens ORDER BY id;',
          hint: 'UPDATE itens_loja SET preco = 79.90 WHERE id = 2;',
          explanation: 'Você só fez o UPDATE — quem gravou preço antigo (89.90) e novo (79.90) na auditoria foi o trigger, usando OLD e NEW.',
        },
        {
          id: 'u26l3e2',
          type: 'find_error',
          buggyQuery: 'CREATE OR REPLACE FUNCTION registrar() RETURNS trigger AS $$ BEGIN INSERT INTO auditoria_itens (acao, item_id) VALUES (TG_OP, NEW.id); RETURN OLD; END; $$ LANGUAGE plpgsql;',
          options: [
            { id: 'a', text: 'TG_OP não existe dentro de função de trigger' },
            { id: 'b', text: 'Num trigger AFTER, o retorno certo é RETURN NEW — retornar OLD pode cancelar a operação em triggers BEFORE' },
            { id: 'c', text: 'Função de trigger não pode fazer INSERT' },
            { id: 'd', text: 'RETURNS trigger deveria ser RETURNS VOID' },
          ],
          correctOptionId: 'b',
          hint: 'O retorno da função diz ao Postgres qual versão da linha vale.',
          explanation: 'RETURN NEW confirma a linha nova; retornar OLD (ou NULL) num trigger BEFORE desfaz a mudança. Auditoria sempre retorna NEW.',
        },
      ],
    },
  ],
};
