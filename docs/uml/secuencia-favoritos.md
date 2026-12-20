# Diagrama UML de secuencia: Mi cajita

## Agregar un favorito

```mermaid
sequenceDiagram
    actor Usuario
    participant UI as Interfaz web
    participant API as API Next.js
    participant Auth as Control de sesión
    participant Prisma as Prisma
    participant DB as PostgreSQL

    Usuario->>UI: Selecciona agregar favorito
    UI->>API: POST /favoritos
    API->>Auth: Obtener usuario de la sesión
    alt Sesión inválida
        Auth-->>API: No autenticado
        API-->>UI: Respuesta 401
        UI-->>Usuario: Solicitar inicio de sesión
    else Sesión válida
        Auth-->>API: Usuario autenticado
        API->>Prisma: Verificar producto activo
        Prisma->>DB: SELECT producto activo
        DB-->>Prisma: Resultado
        alt Producto disponible
            API->>Prisma: Crear favorito
            Prisma->>DB: INSERT usuario y producto
            DB-->>Prisma: Favorito creado
            API-->>UI: Favorito agregado
            UI-->>Usuario: Actualizar colección
        else Producto no disponible
            API-->>UI: Producto no disponible
            UI-->>Usuario: Mostrar error
        end
    end
```

## Quitar un favorito

```mermaid
sequenceDiagram
    actor Usuario
    participant UI as Interfaz web
    participant API as API Next.js
    participant Auth as Control de sesión
    participant Prisma as Prisma
    participant DB as PostgreSQL

    Usuario->>UI: Selecciona quitar favorito
    UI->>API: DELETE /favoritos/:productoId
    API->>Auth: Verificar sesión
    alt Sesión inválida
        Auth-->>API: No autenticado
        API-->>UI: Respuesta 401
    else Sesión válida
        Auth-->>API: Usuario autenticado
        API->>Prisma: Eliminar favorito del usuario
        Prisma->>DB: DELETE por usuario y producto
        DB-->>Prisma: Resultado
        API-->>UI: Operación completada
        UI-->>Usuario: Actualizar Mi cajita
    end
```

## Consultar Mi cajita

```mermaid
sequenceDiagram
    actor Usuario
    participant UI as Interfaz web
    participant API as API Next.js
    participant Auth as Control de sesión
    participant Prisma as Prisma
    participant DB as PostgreSQL

    Usuario->>UI: Abre Mi cajita
    UI->>API: GET /favoritos
    API->>Auth: Obtener usuario
    Auth-->>API: Usuario autenticado
    API->>Prisma: Buscar favoritos
    Prisma->>DB: SELECT favoritos con productos
    DB-->>Prisma: Productos favoritos
    API-->>UI: Colección
    alt Hay favoritos
        UI-->>Usuario: Mostrar productos
    else Colección vacía
        UI-->>Usuario: Mostrar estado vacío
    end
```

## Reglas

- La combinación usuario-producto debe ser única.
- Un usuario no puede modificar favoritos ajenos.
- Las operaciones verifican autenticación en el backend.
- El producto debe existir y estar activo.
