-- Pode ser executado mais de uma vez: só cria o que ainda não existe.
create table if not exists users (
  id bigint generated always as identity primary key,
  name text not null,
  email text not null unique,
  password_hash text not null,
  city text not null default '',
  bio text not null default '',
  interests text[] not null default '{}',
  is_admin boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists sessions (
  token_hash text primary key,
  user_id bigint not null references users (id) on delete cascade,
  expires_at timestamptz not null
);
create index if not exists sessions_user_id on sessions (user_id);

create table if not exists participations (
  user_id bigint not null references users (id) on delete cascade,
  activity_id text not null,
  created_at timestamptz not null default now(),
  primary key (user_id, activity_id)
);

create table if not exists companies (
  id bigint generated always as identity primary key,
  name text not null,
  cnpj text not null unique,
  contact_name text not null,
  email text not null,
  phone text not null,
  city text not null,
  message text not null default '',
  created_at timestamptz not null default now()
);

create table if not exists rate_limits (
  key text primary key,
  count integer not null,
  reset_at timestamptz not null
);
