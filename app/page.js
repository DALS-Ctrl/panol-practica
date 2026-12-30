import { getSupabase } from '../lib/supabase';
import FormularioRetiro from './formulario';

// Se consulta la base en cada visita, no al publicar.
export const dynamic = 'force-dynamic';

export default async function Page() {
  const supabase = getSupabase();
  if (!supabase) {
    return <p>Faltan las variables de Supabase. Revisa .env.local (computador) o Environment Variables (Vercel).</p>;
  }

  const [herramientas, personas] = await Promise.all([
    supabase.from('herramienta').select('id, codigo, nombre').eq('estado', 'disponible').order('codigo'),
    supabase.from('persona').select('id, nombre').eq('rol', 'operario').order('nombre'),
  ]);

  const error = herramientas.error || personas.error;

  return (
    <main>
      <h1>Retirar herramienta</h1>
      {error && <p role="alert">Error de Supabase {error.code}: {error.message}</p>}
      {!error && herramientas.data.length === 0 && (
        <p>No llegan herramientas. Si la tabla tiene filas, falta la regla de lectura (RLS).</p>
      )}
      <FormularioRetiro herramientas={herramientas.data ?? []} personas={personas.data ?? []} />
    </main>
  );
}
