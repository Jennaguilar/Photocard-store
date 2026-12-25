# Arquitectura Spring Boot y React PWA

## Objetivo general

Definir la estructura técnica de Photocard Store mediante una aplicación React PWA que se
comunicará con una API REST desarrollada en Spring Boot.

El proyecto estará organizado como un monorepo:

```text
Photocard-store/
├── backend/
│   ├── src/main/java/
│   └── src/main/resources/
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
└── docs/
```

## Tecnologías

### Frontend

- React.
- JavaScript.
- PWA.
- HTML.
- CSS.

El frontend estará diseñado para funcionar en computadoras, tablets y teléfonos.

### Backend

- Java.
- Spring Boot.
- Spring Web.
- Spring Data JPA.
- Spring Security.
- Maven o Maven Wrapper.

### Base de datos

- PostgreSQL.

## Arquitectura general

```mermaid
flowchart LR
    Usuario["Usuario"]
    PWA["React PWA"]
    API["API REST Spring Boot"]
    Seguridad["Spring Security"]
    Servicios["Servicios de la aplicación"]
    JPA["Spring Data JPA"]
    BD[("PostgreSQL")]

    Usuario --> PWA
    PWA -->|Solicitudes HTTP y JSON| API
    API --> Seguridad
    Seguridad --> Servicios
    Servicios --> JPA
    JPA --> BD
```

## Responsabilidades

### React PWA

- Mostrar el catálogo de productos.
- Permitir filtros y búsquedas.
- Gestionar Mi cajita.
- Mostrar formularios de administración.
- Validar datos antes de enviarlos.
- Mostrar estados de carga, error y resultado vacío.
- Poder instalarse desde el navegador.

### Spring Boot

- Exponer una API REST.
- Validar datos recibidos.
- Ejecutar las reglas del negocio.
- Gestionar autenticación y permisos.
- Comunicarse con PostgreSQL mediante JPA.
- Devolver respuestas HTTP y errores consistentes.

### PostgreSQL

- Guardar usuarios y roles.
- Guardar productos y categorías.
- Guardar inventario.
- Guardar Mi cajita.
- Mantener integridad mediante relaciones y restricciones.

## Flujo de una operación

```mermaid
sequenceDiagram
    actor Usuario
    participant PWA as React PWA
    participant API as Spring Boot
    participant Servicio as Servicio
    participant JPA as Spring Data JPA
    participant BD as PostgreSQL

    Usuario->>PWA: Realiza una acción
    PWA->>PWA: Valida datos básicos
    PWA->>API: Envía solicitud HTTP y JSON
    API->>API: Valida la solicitud
    API->>Servicio: Ejecuta la operación
    Servicio->>JPA: Solicita persistencia
    JPA->>BD: Ejecuta operación SQL
    BD-->>JPA: Devuelve el resultado
    JPA-->>Servicio: Devuelve entidad
    Servicio-->>API: Devuelve resultado
    API-->>PWA: Responde con JSON
    PWA-->>Usuario: Muestra el resultado
```

## API REST

Los recursos iniciales serán:

- Usuarios.
- Sesiones.
- Roles.
- Categorías.
- Productos.
- Inventario.
- Favoritos o Mi cajita.

## Formato de respuestas

Las respuestas exitosas tendrán una estructura similar:

```json
{
  "exito": true,
  "datos": {}
}
```

Las respuestas de error tendrán una estructura similar:

```json
{
  "exito": false,
  "error": {
    "codigo": "RECURSO_NO_ENCONTRADO",
    "mensaje": "El producto solicitado no existe."
  }
}
```

Los mensajes deben ser comprensibles para el usuario y no deben mostrar
credenciales, consultas SQL ni información técnica sensible.

## Seguridad inicial

- Contraseñas mediante hash seguro.
- Validación de datos en frontend y backend.
- Autorización aplicada en el backend.
- Variables sensibles fuera del repositorio.
- CORS configurado específicamente para la PWA.
- HTTPS en producción.
- Respuestas sin detalles internos.

## PWA

La PWA permitirá:

- Abrirse desde el navegador.
- Instalarse en escritorio y teléfonos compatibles.
- Adaptarse a diferentes tamaños de pantalla.
- Mostrar estados offline básicos.
- Instalarse sin Play Store o App Store.

React Native no forma parte del MVP inicial.

## Restricciones iniciales

- PostgreSQL es obligatorio para el MVP.
- El backend no comparte datos mediante archivos locales.
- El frontend no accede directamente a PostgreSQL.
- Los secretos no se incorporan al repositorio.
- El backend es la fuente de validación y permisos.
- Los códigos y documentos estarán escritos en español.

## Criterios de aceptación

- Se representa la separación frontend/backend.
- Se define PostgreSQL como persistencia.
- Se describe la comunicación mediante API REST.
- Se documenta autenticación y autorización.
- Se identifican los módulos principales.
- Se incluye un diagrama de arquitectura.
- Se describe el funcionamiento PWA.
- Las decisiones tienen una justificación técnica.
