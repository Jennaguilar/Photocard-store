# Diagrama UML de secuencia: autenticación

## Registro

```mermaid
sequenceDiagram
    actor Visitante
    participant UI as Interfaz web
    participant API as API Next.js
    participant Validador as Validación Zod
    participant Prisma as Prisma
    participant DB as PostgreSQL

    Visitante->>UI: Completa datos de registro
    UI->>API: POST /registro
    API->>Validador: Validar datos
    alt Datos inválidos
        Validador-->>API: Error de validación
        API-->>UI: Respuesta 400
        UI-->>Visitante: Mostrar errores
    else Datos válidos
        API->>Prisma: Buscar usuario existente
        Prisma->>DB: SELECT por email
        DB-->>Prisma: Resultado
        alt Usuario existente
            API-->>UI: Cuenta duplicada
            UI-->>Visitante: Mostrar error
        else Usuario nuevo
            API->>API: Generar hash seguro
            API->>Prisma: Crear usuario
            Prisma->>DB: INSERT usuario
            DB-->>Prisma: Usuario creado
            API-->>UI: Registro exitoso
            UI-->>Visitante: Mostrar confirmación
        end
    end
```

## Inicio de sesión

```mermaid
sequenceDiagram
    actor Usuario
    participant UI as Interfaz web
    participant API as API Next.js
    participant Auth as Sistema de autenticación
    participant Prisma as Prisma
    participant DB as PostgreSQL

    Usuario->>UI: Envía credenciales
    UI->>API: POST /inicio-sesion
    API->>Auth: Validar credenciales
    Auth->>Prisma: Buscar usuario
    Prisma->>DB: SELECT usuario
    DB-->>Prisma: Usuario o resultado vacío
    alt Credenciales válidas
        Auth-->>API: Usuario autenticado
        API-->>UI: Sesión válida
        UI-->>Usuario: Habilitar funciones del rol
    else Credenciales inválidas
        Auth-->>API: Error de autenticación
        API-->>UI: Respuesta 401
        UI-->>Usuario: Mostrar error genérico
    end
```

## Reglas

- Las contraseñas no se almacenan en texto plano.
- Las respuestas no exponen información técnica sensible.
- Las rutas privadas verifican autenticación.
- Las rutas administrativas verifican el rol.
