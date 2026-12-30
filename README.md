# Ensayo del ejemplo: pañol (GitHub + Vercel + Supabase)

## En el computador
    npm install
    copiar .env.example como .env.local y completar los dos valores
    npm run dev        (abre http://localhost:3000)

## Subir a un repositorio nuevo (créalo vacío en GitHub primero)
    git init -b main
    git add .
    git commit -m "Ejemplo del pañol"
    git remote add origin URL_DE_TU_REPO
    git push -u origin main
    git switch -c dev
    git push -u origin dev

## En Supabase (SQL Editor)
1. Correr docs/datos/esquema.sql. La pantalla queda sin herramientas: es RLS sin reglas.
2. Para mostrar que guarda, correr docs/datos/politicas_ensayo.sql (solo datos ficticios).

HOLA
