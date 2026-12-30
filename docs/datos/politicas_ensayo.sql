-- SOLO PARA EL ENSAYO con datos ficticios: abre lectura e inserción a cualquiera.
-- Los equipos escriben sus propias reglas a partir de su matriz de permisos (Avance 7).
create policy "ensayo leer personas" on persona for select to anon using (true);
create policy "ensayo leer herramientas" on herramienta for select to anon using (true);
create policy "ensayo leer prestamos" on prestamo for select to anon using (true);
create policy "ensayo crear prestamo" on prestamo for insert to anon
  with check (estado = 'activo' and devuelto_en is null);
