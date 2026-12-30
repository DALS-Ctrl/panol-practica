'use server';

import { getSupabase } from '../lib/supabase';

// Validación en el servidor: no se confía en lo que valida el navegador.
export async function retirarHerramienta(_anterior, formData) {
  const persona_id = Number(formData.get('persona_id'));
  const herramienta_id = Number(formData.get('herramienta_id'));
  const devolucion_prevista = String(formData.get('devolucion_prevista') || '');

  if (!persona_id || !herramienta_id || !devolucion_prevista) {
    return { error: 'Elige operario, herramienta y fecha de devolución.' };
  }

  const supabase = getSupabase();
  if (!supabase) return { error: 'Faltan las variables de Supabase.' };

  const { data, error } = await supabase
    .from('prestamo')
    .insert({ persona_id, herramienta_id, devolucion_prevista })
    .select('id')
    .single();

  if (error) return { error: `No se guardó (${error.code}): ${error.message}` };
  return { id: data.id };
}
