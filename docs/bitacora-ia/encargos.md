# Bitácora de encargos a la IA

## Encargo 1: SQL y diagrama

CONTEXTO: Trabajamos en un MVP de préstamo de herramientas del pañol de un taller. Usamos
Supabase (PostgreSQL). Nuestra estructura de datos está en docs/datos/estructura_datos.md.

INTENCIÓN: Genera el SQL para crear estas tablas en el SQL Editor de Supabase y un diagrama
entidad-relación en Mermaid para docs/datos/diagrama.md.

RESTRICCIONES: nombres en minúsculas y sin tildes; id como clave primaria; claves foráneas
declaradas; campos obligatorios como not null y listas cerradas como check; activar RLS en
todas las tablas; incluir los grant necesarios para la Data API (anon, authenticated,
service_role) con el mínimo permiso; tres filas de ejemplo ficticias por tabla; no crear
tablas que no estén en la estructura.

VERIFICACIÓN: al final, lista cada tabla con sus campos obligatorios para compararla con
nuestra estructura, y explica cada restricción en una línea.

## Encargo 2: conectar la acción

CONTEXTO: MVP del pañol. Supabase tiene las tablas de docs/datos/esquema.sql y las variables
están en .env.local. Trabajamos en la rama dev.

INTENCIÓN: que la pantalla «Retirar herramienta» guarde un registro en la tabla prestamo y
muestre el número del préstamo.

RESTRICCIONES: validar en el formulario y en el servidor (operario, herramienta y fecha
obligatorios); no usar la clave secreta en el navegador ni escribir claves en el código; no
agregar librerías ni pantallas que no pedimos.

VERIFICACIÓN: dime qué archivos cambiaste y cómo probar en la vista previa de Vercel el caso
exitoso y el de error (formulario vacío).
