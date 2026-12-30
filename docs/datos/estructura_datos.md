# Estructura de datos: préstamo de herramientas del pañol

## persona
- id: identificador
- nombre: texto, obligatorio (2 a 80 caracteres)
- rol: obligatorio, lista cerrada: operario, encargado
- created_at: fecha de creación

## herramienta
- id: identificador
- codigo: texto, obligatorio y único
- nombre: texto, obligatorio
- estado: obligatorio, lista cerrada: disponible, prestada, en_reparacion
- created_at: fecha de creación

## prestamo
- id: identificador
- herramienta_id: obligatorio, referencia a herramienta
- persona_id: obligatorio, referencia a persona
- fecha_retiro: obligatorio, por defecto ahora
- devolucion_prevista: fecha, obligatorio
- devuelto_en: fecha y hora, opcional
- estado: obligatorio, lista cerrada: activo, devuelto, anulado
- created_at: fecha de creación
