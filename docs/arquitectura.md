# Arquitectura inicial

## Problema

Los photobooks y las photocards de coleccionistas suelen administrarse mediante métodos informales. Esto dificulta mantener actualizado el inventario, compartir un catálogo organizado y responder consultas de forma rápida.

## Justificación

Photocard Store busca centralizar la gestión de productos, el catálogo público y las consultas de los clientes en una única plataforma.

## Objetivo general

Desarrollar una aplicación web que permita gestionar el inventario y mostrar el catálogo de productos.

## Objetivos específicos

- Administrar productos y categorías.
- Controlar el stock disponible.
- Mostrar un catálogo responsive.
- Permitir búsquedas y filtros.
- Implementar un sistema de usuarios y roles.
- Permitir guardar productos favoritos.
- Documentar la instalación, arquitectura y pruebas.

## Alcance inicial

La primera versión incluirá:

- Catálogo público.
- Gestión administrativa de productos.
- Control de inventario.
- Registro e inicio de sesión.
- Roles de administrador y usuario.
- Productos favoritos.
- Integración mediante enlaces a WhatsApp.

## Limitaciones iniciales

- La aplicación móvil no se desarrollará en la primera versión.
- El proyecto utilizará una infraestructura económica o gratuita.
- Los pagos en línea no forman parte del MVP.
- El envío y seguimiento no se implementarán inicialmente.

## Entregables

- Aplicación web funcional.
- Código publicado en GitHub.
- Documentación técnica.
- Pruebas funcionales y de seguridad.
- Evidencias del proceso de desarrollo.

## Arquitectura general

Photocard Store utilizará una arquitectura de aplicación web de tipo monolítico modular. El frontend y el backend compartirán el proyecto Next.js, mientras que Prisma será la capa de acceso a datos y PostgreSQL almacenará la información persistente.

```mermaid
flowchart LR
    Visitante[Visitante]
    Usuario[Usuario autenticado]
    Admin[Administrador]

    subgraph Cliente
        Navegador[React y Next.js]
        Estado[Estado de interfaz]
    end

    subgraph Servidor["Servidor Next.js"]
        Rutas[Páginas y rutas]
        API[API y validación Zod]
        Auth[Autenticación y permisos]
        Casos[Servicios y reglas de negocio]
    end

    subgraph Datos
        Prisma[Prisma ORM]
        DB[(PostgreSQL)]
    end

    Visitante --> Navegador
    Usuario --> Navegador
    Admin --> Navegador
    Navegador --> Estado
    Navegador -->|HTTP| Rutas
    Rutas --> API
    API --> Auth
    API --> Casos
    Auth --> Prisma
    Casos --> Prisma
    Prisma --> DB
```

## Componentes principales

### Frontend

El frontend usa Next.js, React y TypeScript. Renderiza el catálogo, los detalles de producto, el inicio de sesión, Mi cajita y el panel administrativo.

Responsabilidades:

- Mostrar interfaces responsive.
- Validar formato básico antes de enviar datos.
- Presentar estados de carga, error y resultado vacío.
- Consumir las rutas del servidor.
- Mostrar únicamente acciones permitidas por el estado de autenticación.

### Backend

Las rutas de Next.js contienen o delegan la lógica de servidor. Zod valida las entradas y los servicios aplican las reglas del dominio.

Responsabilidades:

- Validar datos y permisos.
- Gestionar usuarios y autenticación.
- Crear y modificar productos.
- Controlar categorías e inventario.
- Registrar favoritos.
- Responder con formatos consistentes.

### Persistencia

Prisma sirve como ORM entre la aplicación y PostgreSQL.

Responsabilidades:

- Consultar y modificar entidades.
- Ejecutar relaciones entre usuarios, productos y favoritos.
- Mantener integridad mediante claves y restricciones.
- Controlar migraciones del modelo.

PostgreSQL almacena usuarios, roles, categorías, productos, inventario y favoritos.

### Autenticación y autorización

La autenticación diferencia visitantes, usuarios y administradores.

- Un visitante puede consultar el catálogo.
- Un usuario autenticado puede administrar sus favoritos.
- Un administrador puede gestionar productos, categorías e inventario.
- Las rutas administrativas deben verificar permisos también en el backend.
- Las contraseñas se almacenan como hash seguro.

## Estructura modular propuesta

```text
src/
  app/                  Rutas y páginas
  components/           Componentes reutilizables
  features/
    catalog/
    favorites/
    authentication/
    inventory/
    administration/
  lib/
    auth/
    database/
    validation/
  services/             Reglas de negocio
  types/                Tipos compartidos
prisma/
  schema.prisma
docs/
  uml/
```

Esta estructura puede evolucionar según el tamaño del proyecto. Las carpetas por funcionalidad mantienen relacionadas las interfaces, validaciones y servicios de cada módulo.

## Flujos principales

### Consulta del catálogo

```mermaid
sequenceDiagram
    actor Visitante
    participant Web as Frontend
    participant API as API Next.js
    participant Prisma as Prisma
    participant DB as PostgreSQL

    Visitante->>Web: Busca o abre el catálogo
    Web->>API: Solicita productos y filtros
    API->>API: Valida parámetros
    API->>Prisma: Consulta productos activos
    Prisma->>DB: SELECT con relaciones
    DB-->>Prisma: Registros
    Prisma-->>API: Lista de productos
    API-->>Web: Respuesta estructurada
    Web-->>Visitante: Renderiza catálogo
```

### Inicio de sesión

```mermaid
sequenceDiagram
    actor Usuario
    participant Web as Frontend
    participant Auth as Autenticación
    participant Prisma as Prisma
    participant DB as PostgreSQL

    Usuario->>Web: Envía credenciales
    Web->>Auth: Solicita autenticación
    Auth->>Prisma: Busca usuario
    Prisma->>DB: SELECT usuario
    DB-->>Prisma: Usuario
    Prisma-->>Auth: Datos validados
    Auth-->>Web: Sesión o error
```

### Gestión administrativa

```mermaid
sequenceDiagram
    actor Administrador
    participant Web as Frontend
    participant API as API Next.js
    participant Auth as Autorización
    participant Prisma as Prisma
    participant DB as PostgreSQL

    Administrador->>Web: Envía operación administrativa
    Web->>API: Request protegido
    API->>Auth: Verificar rol
    alt Rol autorizado
        Auth-->>API: Permiso concedido
        API->>API: Validar datos
        API->>Prisma: Ejecutar operación
        Prisma->>DB: Actualizar datos
        DB-->>Prisma: Confirmación
        Prisma-->>API: Resultado
        API-->>Web: Operación exitosa
    else Rol no autorizado
        Auth-->>API: Acceso denegado
        API-->>Web: Error 403
    end
```

## Comunicación entre componentes

- El navegador comunica con Next.js mediante HTTP.
- Los componentes usan rutas protegidas o públicas según autenticación.
- Zod valida datos antes de ejecutar lógica sensible.
- Los servicios aplican reglas del dominio.
- Prisma traduce las operaciones a consultas SQL.
- PostgreSQL persiste los datos.
- Cloudinary puede almacenar imágenes fuera de la base de datos en una etapa posterior.

## Seguridad

- Validación de entradas en servidor.
- Autenticación obligatoria para operaciones privadas.
- Autorización por rol en el backend.
- Contraseñas almacenadas mediante hash seguro.
- Variables sensibles administradas por entorno.
- Archivos `.env` reales excluidos por Git.
- Consultas mediante Prisma o parámetros, evitando SQL construido manualmente.
- Respuestas sin stack traces ni credenciales.
- Uso de HTTPS en despliegue.

## Escalabilidad y mantenimiento

La arquitectura inicial no introduce microservicios. El monolito modular facilita el aprendizaje y reduce la complejidad.

Una evolución futura podría incluir:

- Servicios independientes para autenticación.
- Caché para el catálogo.
- Procesamiento de imágenes externo.
- API separada si se desarrolla una aplicación móvil compleja.
- Colas para tareas de integración o notificaciones.

## Decisiones pendientes

Las siguientes decisiones se cerrarán antes o durante su implementación:

- Librería definitiva de autenticación.
- Posible uso de App Router o Pages Router de Next.js.
- Servicio definitivo de imágenes.
- Estrategia completa de sesiones.
- Plataforma de despliegue y base PostgreSQL gestionada.