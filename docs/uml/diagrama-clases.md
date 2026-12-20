# Diagrama UML de clases

## Propósito

Describe las principales entidades del dominio, sus atributos y sus relaciones.

## Diagrama

```mermaid
classDiagram
    class Usuario {
        +UUID id
        +String nombre
        +String email
        +String passwordHash
        +UUID rolId
        +DateTime creadoEn
        +registrar()
        +iniciarSesion()
        +cerrarSesion()
    }

    class Rol {
        +UUID id
        +String nombre
        +List~String~ permisos
        +puedeAdministrar()
    }

    class Producto {
        +UUID id
        +String nombre
        +String descripcion
        +Decimal precio
        +String imagenUrl
        +Boolean activo
        +UUID categoriaId
        +crear()
        +modificar()
        +desactivar()
    }

    class Categoria {
        +UUID id
        +String nombre
        +Boolean activa
        +crear()
        +modificar()
        +desactivar()
    }

    class Inventario {
        +UUID id
        +UUID productoId
        +Integer cantidad
        +Integer reservado
        +actualizarCantidad()
        +consultarDisponibilidad()
    }

    class Favorito {
        +UUID id
        +UUID usuarioId
        +UUID productoId
        +DateTime creadoEn
    }

    Usuario "1" --> "1" Rol : posee
    Usuario "1" --> "0..*" Favorito : registra
    Producto "1" --> "0..*" Favorito : aparece en
    Categoria "1" --> "0..*" Producto : contiene
    Producto "1" --> "1" Inventario : tiene
```

## Entidades

- **Usuario:** representa visitantes registrados y administradores.
- **Rol:** diferencia permisos comunes y administrativos.
- **Producto:** contiene la información publicada en el catálogo.
- **Categoría:** permite clasificar productos y generar filtros.
- **Inventario:** mantiene la cantidad disponible separada del producto.
- **Favorito:** relaciona un usuario con un producto.

La contraseña se almacena mediante hash seguro. La combinación usuario-producto debe ser única.
