# Diseño de la base de datos

## Motor seleccionado

Se utilizará **PostgreSQL** como base de datos relacional y **Prisma** como ORM.

PostgreSQL resulta apropiado porque el proyecto contiene entidades relacionadas y necesita integridad referencial, restricciones y claves únicas.

## Diagrama entidad-relación

```mermaid
erDiagram
    USUARIO ||--o{ FAVORITO : registra
    USUARIO }o--|| ROL : posee
    CATEGORIA ||--o{ PRODUCTO : contiene
    PRODUCTO ||--|| INVENTARIO : tiene
    PRODUCTO ||--o{ FAVORITO : aparece_en

    ROL {
        uuid id PK
        varchar nombre UK
        json permisos
    }

    USUARIO {
        uuid id PK
        uuid rol_id FK
        varchar nombre
        varchar email UK
        varchar password_hash
        timestamp creado_en
        timestamp actualizado_en
    }

    CATEGORIA {
        uuid id PK
        varchar nombre UK
        boolean activa
        timestamp creado_en
        timestamp actualizado_en
    }

    PRODUCTO {
        uuid id PK
        uuid categoria_id FK
        varchar nombre
        text descripcion
        decimal precio
        varchar imagen_url
        boolean activo
        timestamp creado_en
        timestamp actualizado_en
    }

    INVENTARIO {
        uuid id PK
        uuid producto_id FK,UK
        integer cantidad
        integer reservado
        timestamp actualizado_en
    }

    FAVORITO {
        uuid id PK
        uuid usuario_id FK
        uuid producto_id FK
        timestamp creado_en
    }
```

## Entidades

### Rol

Almacena los perfiles con permisos del sistema.

| Campo | Tipo | Restricción |
|---|---|---|
| id | UUID | Clave primaria |
| nombre | VARCHAR(50) | Único y obligatorio |
| permisos | JSON | Permisos asociados al rol |

Roles iniciales:

- `visitante`
- `usuario`
- `administrador`

El visitante puede ser representado sin registro persistente. Los usuarios registrados tienen el rol `usuario` por defecto.

### Usuario

Representa una cuenta registrada.

| Campo | Tipo | Restricción |
|---|---|---|
| id | UUID | Clave primaria |
| rol_id | UUID | Clave externa obligatoria |
| nombre | VARCHAR(100) | Obligatorio |
| email | VARCHAR(255) | Único y obligatorio |
| password_hash | VARCHAR(255) | Obligatorio |
| creado_en | TIMESTAMP | Generado automáticamente |
| actualizado_en | TIMESTAMP | Actualizado automáticamente |

La contraseña real no se almacena. Se conserva únicamente el hash generado por el mecanismo criptográfico seguro.

### Categoría

Permite clasificar productos y generar filtros.

| Campo | Tipo | Restricción |
|---|---|---|
| id | UUID | Clave primaria |
| nombre | VARCHAR(100) | Único y obligatorio |
| activa | BOOLEAN | Obligatorio |
| creado_en | TIMESTAMP | Generado automáticamente |
| actualizado_en | TIMESTAMP | Actualizado automáticamente |

Una categoría puede desactivarse sin borrar sus productos asociados.

### Producto

Contiene la información pública y comercial.

| Campo | Tipo | Restricción |
|---|---|---|
| id | UUID | Clave primaria |
| categoria_id | UUID | Clave externa obligatoria |
| nombre | VARCHAR(150) | Obligatorio |
| descripcion | TEXT | Obligatoria o opcional según decisión final |
| precio | DECIMAL(12,2) | Mayor o igual que cero |
| imagen_url | VARCHAR(500) | Obligatorio al mostrar un producto |
| activo | BOOLEAN | Obligatorio |
| creado_en | TIMESTAMP | Generado automáticamente |
| actualizado_en | TIMESTAMP | Actualizado automáticamente |

Las imágenes se almacenarán en un servicio externo. La base de datos conservará únicamente la URL.

### Inventario

Separa la gestión de stock de los datos comerciales del producto.

| Campo | Tipo | Restricción |
|---|---|---|
| id | UUID | Clave primaria |
| producto_id | UUID | Clave externa única |
| cantidad | INTEGER | Mayor o igual que cero |
| reservado | INTEGER | Mayor o igual que cero |
| actualizado_en | TIMESTAMP | Actualizado automáticamente |

La relación entre Producto e Inventario es uno a uno.

### Favorito

Representa la relación entre un usuario y un producto.

| Campo | Tipo | Restricción |
|---|---|---|
| id | UUID | Clave primaria |
| usuario_id | UUID | Clave externa obligatoria |
| producto_id | UUID | Clave externa obligatoria |
| creado_en | TIMESTAMP | Generado automáticamente |

La combinación `(usuario_id, producto_id)` debe ser única.

## Relaciones y cardinalidades

| Relación | Cardinalidad | Comportamiento |
|---|---|---|
| Rol-Usuario | Uno a muchos | Un usuario tiene un rol |
| Categoría-Producto | Uno a muchos | Una categoría puede contener varios productos |
| Producto-Inventario | Uno a uno | Un producto tiene un registro de inventario |
| Usuario-Favorito | Uno a muchos | Un usuario puede guardar varios favoritos |
| Producto-Favorito | Uno a muchos | Un producto puede estar en varias colecciones |

## Reglas de integridad

- Las claves externas impiden referencias a registros inexistentes.
- Una categoría no debe eliminarse si existen productos asociados.
- Un producto no debe eliminarse si existen favoritos históricos.
- En fases posteriores se puede desactivar un producto en lugar de eliminarlo.
- `cantidad` y `reservado` no pueden ser negativos.
- `precio` no puede ser negativo.
- La combinación usuario-producto debe ser única en Favorito.
- `email` debe ser único.
- `nombre` de categoría debe ser único.

## Índices iniciales

| Índice | Objetivo |
|---|---|
| usuario.email | Buscar cuentas durante inicio de sesión |
| producto.categoria_id | Filtrar productos por categoría |
| producto.activo | Mostrar únicamente productos activos |
| producto.nombre | Optimizar búsquedas por nombre |
| favorito.usuario_id | Consultar Mi cajita |
| favorito.usuario_id + favorito.producto_id | Evitar favoritos duplicados |
| inventario.producto_id | Consultar disponibilidad por producto |

## Normalización

El modelo propuesto alcanza la tercera forma normal:

- Los atributos pertenecen a una entidad definida.
- No existen categorías repetidas dentro de Producto.
- El stock no se guarda duplicado dentro de Producto.
- Los favoritos se representan mediante una entidad relacional.
- Los roles se encuentran separados de los usuarios.

## Consideraciones pendientes

- Definir si se utilizará borrado físico o lógico.
- Definir campos obligatorios finales de Usuario y Producto.
- Incorporar transacciones al actualizar stock.
- Incorporar auditoría en cambios administrativos.
- Incorporar reservas al implementar compras.
