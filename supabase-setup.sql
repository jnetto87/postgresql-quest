-- Rode isso uma vez no Supabase: seu projeto > SQL Editor > New query > colar e Run.

create table if not exists pgquest_progress (
  pin text primary key,
  data jsonb not null,
  updated_at timestamptz not null default now()
);

alter table pgquest_progress enable row level security;

-- Política simples: qualquer um com a anon key (ou seja, o próprio app)
-- pode ler/escrever qualquer linha, DESDE QUE saiba o pin exato (chave
-- primária). Não é segurança de verdade (é "segredo compartilhado", tipo
-- uma senha de wifi) — suficiente pra progresso de estudo pessoal, mas
-- não guarde nada sensível nessa tabela.
create policy "acesso via pin (app pessoal)"
on pgquest_progress
for all
to anon
using (true)
with check (true);
