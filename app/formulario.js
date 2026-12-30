'use client';

import { useActionState } from 'react';
import { retirarHerramienta } from './actions';

const campo = { display: 'block', width: '100%', padding: 8, marginTop: 4, marginBottom: 16 };

export default function FormularioRetiro({ herramientas, personas }) {
  const [estado, accion, enviando] = useActionState(retirarHerramienta, null);

  return (
    <form action={accion}>
      <label>
        Operario
        <select name="persona_id" required defaultValue="" style={campo}>
          <option value="" disabled>Elige una persona</option>
          {personas.map((p) => <option key={p.id} value={p.id}>{p.nombre}</option>)}
        </select>
      </label>
      <label>
        Herramienta
        <select name="herramienta_id" required defaultValue="" style={campo}>
          <option value="" disabled>Elige una herramienta</option>
          {herramientas.map((h) => <option key={h.id} value={h.id}>{h.codigo} · {h.nombre}</option>)}
        </select>
      </label>
      <label>
        Fecha de devolución prevista
        <input type="date" name="devolucion_prevista" required style={campo} />
      </label>
      <button type="submit" disabled={enviando} style={{ padding: '8px 16px' }}>
        {enviando ? 'Guardando…' : 'Retirar'}
      </button>
      {estado?.error && <p role="alert">{estado.error}</p>}
      {estado?.id && <p role="status">Préstamo registrado con el número {estado.id}.</p>}
    </form>
  );
}
