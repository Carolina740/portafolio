# Portafolio de Carolina Gutiérrez

Portafolio personal de Carolina Gutiérrez, estudiante de Ingeniería de Sistemas en
cuarto semestre. Presenta su práctica con React, Next.js e interfaces para sistemas
de escritorio. Las vistas de la sección de desarrollo son demostraciones visuales,
no proyectos publicados o trabajos para clientes.

## Desarrollo local

Requiere Node.js 20.9 o posterior.

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

Para comprobar la versión de producción antes de publicarla:

```bash
npm run lint
npm run build
```

## Publicar en Vercel

1. Sube este proyecto a un repositorio de GitHub.
2. Inicia sesión en [vercel.com](https://vercel.com/) y selecciona **Add New → Project**.
3. Importa el repositorio de GitHub. Vercel detectará Next.js automáticamente.
4. Conserva los ajustes detectados y pulsa **Deploy**.
5. Al terminar, Vercel mostrará la URL pública. Los siguientes cambios que subas a la rama principal se publicarán automáticamente.

También puedes desplegar desde la terminal con `npx vercel` y completar el inicio de sesión cuando te lo solicite.

## Personalización

- Contenido, navegación y secciones: `src/app/page.tsx`.
- Colores, tipografía y diseño responsive: `src/app/globals.css`.
- Título y descripción para buscadores: `src/app/layout.tsx`.
- Retrato: `public/carolina-portrait.jpg`.
