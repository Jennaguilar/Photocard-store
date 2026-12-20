# Diagrama UML de casos de uso

## Propósito

Representa las interacciones entre los actores del sistema y las funciones principales de Photocard Store.

## Actores

- **Visitante:** consulta el catálogo y solicita información.
- **Usuario:** además de consultar, administra sus favoritos.
- **Administrador:** administra productos, categorías e inventario.

## Diagrama

```mermaid
flowchart LR
    Visitante[Visitante]
    Usuario[Usuario]
    Administrador[Administrador]

    Consultar[Consultar catálogo]
    Buscar[Buscar y filtrar]
    Detalle[Consultar detalle]
    Registro[Registrarse]
    Sesion[Iniciar sesión]
    Favoritos[Administrar favoritos]
    WhatsApp[Consultar por WhatsApp]
    Productos[Gestionar productos]
    Categorias[Gestionar categorías]
    Inventario[Gestionar inventario]
    Panel[Panel administrativo]

    Visitante --> Consultar
    Visitante --> Buscar
    Visitante --> Detalle
    Visitante --> Registro
    Visitante --> WhatsApp
    Usuario --> Sesion
    Usuario --> Favoritos
    Usuario -->|hereda| Visitante
    Administrador --> Productos
    Administrador --> Categorias
    Administrador --> Inventario
    Administrador --> Panel
    Administrador -->|hereda| Usuario
    Productos -.-> Panel
    Categorias -.-> Panel
    Inventario -.-> Panel
```

## Casos representados

| Caso de uso | Actor principal | Requerimientos |
|---|---|---|
| Consultar catálogo | Visitante | RF-01 |
| Buscar y filtrar | Visitante | RF-02, RF-03 |
| Consultar detalle | Visitante | RF-04 |
| Registrarse | Visitante | RF-05 |
| Iniciar sesión | Usuario | RF-06, RF-07 |
| Administrar favoritos | Usuario | RF-08, RF-09, RF-10 |
| Gestionar productos | Administrador | RF-11, RF-12, RF-13 |
| Gestionar categorías | Administrador | RF-14 |
| Gestionar inventario | Administrador | RF-15, RF-16 |
| Consultar por WhatsApp | Visitante | RF-17 |

## Relaciones

- Usuario hereda las funciones de Visitante.
- Administrador hereda las funciones de Usuario.
- Las operaciones administrativas dependen del acceso al panel.
