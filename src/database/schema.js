// Schema e dados de demonstração usados em todos os exercícios.
// Três tabelas contextualizadas: clientes, produtos e pedidos.

export const SCHEMA_SQL = `
DROP TABLE IF EXISTS pedidos;
DROP TABLE IF EXISTS produtos;
DROP TABLE IF EXISTS clientes;

CREATE TABLE clientes (
  id INTEGER PRIMARY KEY,
  nome VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE,
  cidade VARCHAR(50),
  idade INTEGER,
  data_cadastro DATE
);

CREATE TABLE produtos (
  id INTEGER PRIMARY KEY,
  nome VARCHAR(100) NOT NULL,
  categoria VARCHAR(50),
  preco NUMERIC(10,2),
  estoque INTEGER
);

CREATE TABLE pedidos (
  id INTEGER PRIMARY KEY,
  cliente_id INTEGER,
  produto_id INTEGER,
  quantidade INTEGER,
  data_pedido DATE
);
`;

export const SEED_SQL = `
INSERT INTO clientes (id, nome, email, cidade, idade, data_cadastro) VALUES
  (1, 'Ana Souza', 'ana.souza@email.com', 'Manaus', 28, '2023-01-15'),
  (2, 'Bruno Lima', 'bruno.lima@email.com', 'Manaus', 34, '2022-11-02'),
  (3, 'Carla Dias', 'carla.dias@email.com', 'Belem', 22, '2024-03-10'),
  (4, 'Diego Alves', 'diego.alves@email.com', 'Manaus', 45, '2021-07-22'),
  (5, 'Elaine Rocha', 'elaine.rocha@email.com', 'Fortaleza', 19, '2024-06-01'),
  (6, 'Felipe Nunes', 'felipe.nunes@email.com', 'Belem', 31, '2023-09-18'),
  (7, 'Gabriela Reis', 'gabriela.reis@email.com', 'Manaus', 27, '2022-02-05'),
  (8, 'Heitor Castro', 'heitor.castro@email.com', 'Recife', 52, '2020-12-30');

INSERT INTO produtos (id, nome, categoria, preco, estoque) VALUES
  (1, 'Teclado Mecânico', 'Eletrônicos', 349.90, 12),
  (2, 'Mouse Sem Fio', 'Eletrônicos', 89.90, 30),
  (3, 'Monitor 24 polegadas', 'Eletrônicos', 899.00, 5),
  (4, 'Cadeira Gamer', 'Móveis', 1299.00, 3),
  (5, 'Mesa de Escritório', 'Móveis', 749.50, 0),
  (6, 'Headset Bluetooth', 'Eletrônicos', 199.90, 18),
  (7, 'Luminária de Mesa', 'Móveis', 59.90, 40),
  (8, 'Webcam Full HD', 'Eletrônicos', 159.00, 9),
  (90, 'Mochila para Notebook', NULL, 119.90, 25);

INSERT INTO pedidos (id, cliente_id, produto_id, quantidade, data_pedido) VALUES
  (1, 1, 1, 1, '2024-01-10'),
  (2, 1, 2, 2, '2024-01-10'),
  (3, 2, 3, 1, '2024-02-03'),
  (4, 3, 4, 1, '2024-02-20'),
  (5, 4, 6, 1, '2024-03-01'),
  (6, 2, 1, 1, '2024-03-15'),
  (7, 5, 2, 3, '2024-04-02'),
  (8, 6, 7, 2, '2024-04-10'),
  (9, 7, 3, 1, '2024-05-05'),
  (10, 1, 8, 1, '2024-05-20');
`;

// Limpa qualquer usuário/role criado por exercícios das unidades de
// permissão (Seção 2) — roles não resetam sozinhos como as tabelas
// (DROP+CREATE), então sem isso o segundo CREATE ROLE de um usuário
// com o mesmo nome falharia com "already exists". Seguro mesmo quando
// não existe nenhum role custom (vira um no-op).
export const ROLE_CLEANUP_SQL = `
DO $$
DECLARE r RECORD;
BEGIN
  FOR r IN SELECT rolname FROM pg_roles WHERE rolname NOT IN ('postgres') AND rolname NOT LIKE 'pg\\_%' LOOP
    EXECUTE format('DROP OWNED BY %I', r.rolname);
    EXECUTE format('DROP ROLE %I', r.rolname);
  END LOOP;
END $$;
`;
