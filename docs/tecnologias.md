# Tecnologías seleccionadas

## Frontend web

- **Next.js:** framework de React para construir una aplicación web con rutas, renderizado híbrido y organización por módulos.
- **React:** biblioteca para construir interfaces componentizadas y reutilizables.
- **TypeScript:** incorpora tipado estático y ayuda a detectar errores durante el desarrollo.
- **Tailwind CSS:** framework de estilos utilitario que permite construir una interfaz responsive sin mantener hojas de estilos extensas.

## Backend

- **Next.js:** centralizará las rutas de servidor y la lógica de aplicación.
- **TypeScript:** mantendrá tipos consistentes entre partes del proyecto.
- **Prisma:** ORM que facilitará consultas, migraciones y tipado de datos de PostgreSQL.
- **Zod:** validación de datos recibidos por formularios y endpoints.
- **NextAuth.js o Auth.js:** autenticación del MVP, sujeto a elección definitiva durante la Issue de autenticación.

## Base de datos

- **PostgreSQL:** motor relacional apropiado para usuarios, roles, productos, categorías, inventario y favoritos.

## Gestión de archivos

- **Cloudinary o almacenamiento compatible:** opción futura para imágenes de productos.
- En la primera versión no se guardarán imágenes dentro del repositorio.

## Control de versiones y organización

- **Git:** historial local de cambios y trabajo por ramas.
- **GitHub:** repositorio público, revisión mediante Pull Requests e Issues.
- **GitHub Desktop:** herramienta visual para aprender y ejecutar Git inicialmente.
- **GitHub Projects:** tablero Kanban vinculado al repositorio.
- **Visual Studio Code:** edición y ejecución del proyecto.

## Pruebas

- **Vitest o Jest:** pruebas unitarias e integración de lógica.
- **React Testing Library:** pruebas de componentes del frontend.
- **Playwright:** pruebas funcionales end-to-end.

Estas herramientas se confirmarán e instalarán al comenzar las etapas correspondientes.

## Despliegue

- **Vercel:** opción principal para una aplicación Next.js.
- **Neon o Supabase:** opciones para PostgreSQL gestionado.
- **Cloudinary:** opción para almacenamiento gratuito o de bajo costo de imágenes.

Las plataformas definitivas se seleccionarán según disponibilidad, límites gratuitos y requisitos de seguridad al llegar a la etapa de despliegue.

## Aplicación móvil futura

- **React Native con Expo:** permitirá desarrollar una aplicación móvil usando JavaScript y TypeScript.
- La API del proyecto será reutilizada por el sitio web y la aplicación móvil.
- PostgreSQL, Prisma y las reglas de autenticación se mantendrán centralizados en el backend.
- La aplicación móvil no forma parte del MVP web.

## Justificación

Next.js permite desarrollar frontend y backend con una misma base tecnológica, lo que reduce la complejidad inicial y facilita el aprendizaje. TypeScript mejora la detección de errores y la mantenibilidad. PostgreSQL ofrece integridad relacional para las entidades principales.

Prisma simplifica el acceso a datos y ayuda a mantener tipos consistentes. Zod permite validar entradas antes de procesarlas. Tailwind acelera el desarrollo de una interfaz responsive.

React Native permite compartir conocimientos y lenguaje con el frontend web. Aunque no comparte componentes de interfaz directamente con Next.js, puede reutilizar la API, los modelos conceptuales y las reglas del proyecto.

## Alternativas consideradas

| Alternativa | Razón de descarte o aplazamiento |
|---|---|
| Firebase | Menor alineación inicial con una base de datos relacional y documentación académica SQL. |
| Express con frontend separado | Requiere configurar y mantener dos proyectos antes de confirmar el alcance. |
| Laravel | Es una opción válida, pero no comparte lenguaje y ecosistema con React Native como Next.js y TypeScript. |
| MongoDB | Los photobooks, categorías, usuarios y favoritos tienen relaciones claras que convienen a PostgreSQL. |
| Desarrollo móvil nativo | Se aplaza por completar primero una aplicación web funcional y optimizar el tiempo académico. |

## Arquitectura propuesta

```text
Navegador o aplicación móvil
            |
            v
Next.js: páginas, componentes y API
            |
            v
Prisma
            |
            v
PostgreSQL
```

El almacenamiento de imágenes quedará fuera de PostgreSQL. Las credenciales se conservarán en variables de entorno y nunca se incluirán en el repositorio.

## Seguridad inicial

- Validación de entradas en servidor.
- Contraseñas almacenadas mediante una función criptográfica segura.
- Sesiones o tokens mediante el sistema de autenticación seleccionado.
- Autorización administrativa aplicada en backend.
- Variables sensibles excluidas por `.gitignore`.
- Uso obligatorio de `.env.example` sin valores reales.

## Criterios de aceptación de la Issue #2

- El stack web está seleccionado y documentado.
- La base de datos está definida.
- Se justifica la elección de cada tecnología.
- Se identifican herramientas gratuitas o de bajo costo.
- Se define una estrategia inicial para la aplicación móvil.
- Se describen alternativas consideradas.
- No se incorporan credenciales ni configuraciones reales.