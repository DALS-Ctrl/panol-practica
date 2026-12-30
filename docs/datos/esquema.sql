-- Préstamo de herramientas del pañol. Pegar en Supabase > SQL Editor y apretar Run.

create table persona (
  id bigint generated always as identity primary key,
  nombre text not null check (char_length(nombre) between 2 and 80),
  rol text not null check (rol in ('operario', 'encargado')),
  created_at timestamptz not null default now()
);

create table herramienta (
  id bigint generated always as identity primary key,
  codigo text not null unique,
  nombre text not null,
  estado text not null default 'disponible'
    check (estado in ('disponible', 'prestada', 'en_reparacion')),
  created_at timestamptz not null default now()
);

create table prestamo (
  id bigint generated always as identity primary key,
  herramienta_id bigint not null references herramienta (id),
  persona_id bigint not null references persona (id),
  fecha_retiro timestamptz not null default now(),
  devolucion_prevista date not null,
  devuelto_en timestamptz,
  estado text not null default 'activo' check (estado in ('activo', 'devuelto', 'anulado')),
  created_at timestamptz not null default now()
);

alter table persona enable row level security;
alter table herramienta enable row level security;
alter table prestamo enable row level security;

-- Permisos para que la API vea las tablas. Sin esto: error 42501 "permission denied".
-- Quién ve o escribe cada FILA lo siguen decidiendo las reglas RLS.
grant select on persona, herramienta, prestamo to anon, authenticated;
grant insert on prestamo to anon, authenticated;
grant select, insert, update, delete on persona, herramienta, prestamo to service_role;

insert into persona (nombre, rol) values
  ('Operario de prueba 1', 'operario'),
  ('Operario de prueba 2', 'operario'),
  ('Encargado de prueba', 'encargado');

insert into herramienta (codigo, nombre, estado) values
  ('T-001', 'Taladro percutor', 'disponible'),
  ('T-002', 'Llave de torque', 'disponible'),
  ('T-003', 'Esmeril angular', 'prestada');

insert into prestamo (herramienta_id, persona_id, fecha_retiro, devolucion_prevista, devuelto_en, estado) values
  (1, 1, '2026-12-14 09:00-03', '2026-12-15', '2026-12-15 17:00-03', 'devuelto'),
  (2, 2, '2026-12-21 10:30-03', '2026-12-22', '2026-12-22 16:00-03', 'devuelto'),
  (3, 1, '2026-12-28 08:45-03', '2027-01-04', null, 'activo');
