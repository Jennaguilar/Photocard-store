# Wireframes y flujos principales

## Alcance

Este documento describe las pantallas principales de Photocard Store y sus flujos de navegación.

Los wireframes priorizan estructura, contenido y comportamiento antes de decidir colores, tipografía o estilos finales.

## Convenciones

- `[Navegación]`: menú disponible en escritorio y móvil.
- `[Acción]`: elemento interactivo como botón o enlace.
- `[Estado]`: carga, error, vacío o éxito.
- Las pantallas contemplan móvil y escritorio.

## 1. Inicio y catálogo público

```text
+--------------------------------------------------------------+
| Logo                   Buscar                 Mi cajita       |
| [Categorías] [Todos] [Producto] [Contacto]                  |
+--------------------------------------------------------------+
|                         Banner principal                    |
|               Texto: descubrí tu próxima pieza             |
|                         [Ver catálogo]                     |
+--------------------------------------------------------------+
| Categorías: [Todas] [Pósters] [Photobooks] [Tarjetas]      |
| Buscar: [________________________] [Buscar]                |
+--------------------------------------------------------------+
| [Producto]  [Producto]  [Producto]  [Producto]             |
| Imagen      Imagen      Imagen      Imagen                 |
| Nombre      Nombre      Nombre      Nombre                 |
| $ precio    $ precio    $ precio    $ precio               |
| Disponible  Sin stock   Disponible  Disponible             |
+--------------------------------------------------------------+
|                            Pie de página                    |
+--------------------------------------------------------------+
```

### Componentes

- Encabezado responsive.
- Menú adaptado a un panel móvil.
- Buscador.
- Filtros por categoría y disponibilidad.
- Tarjetas de producto.
- Estados vacíos y de carga.

### Flujo

1. El visitante accede a inicio.
2. Selecciona explorar catálogo.
3. Consulta productos activos.
4. Puede filtrar o buscar.
5. Selecciona un producto para ver su detalle.

## 2. Detalle de producto

```text
+--------------------------------------------------------------+
| Logo                                   Buscar  Mi cajita   |
+--------------------------------------------------------------+
| [Volver al catálogo]                                         |
+--------------------------------------------------------------+
|                            |                                 |
|      Imagen principal      | Nombre del producto             |
|                            | Categoría                       |
| [miniatura] [miniatura]    | Precio                          |
|                            | Disponibilidad                  |
|                            | [Agregar a favoritos]           |
|                            | [Consultar por WhatsApp]        |
+--------------------------------------------------------------+
| Descripción                                              |
| Características y detalles                               |
+--------------------------------------------------------------+
```

### Estados

- Producto disponible.
- Producto sin stock.
- Producto desactivado o inexistente.
- Error de carga.

## 3. Registro

```text
+--------------------------------------------------------------+
|                         Logo                                 |
+--------------------------------------------------------------+
|                  Crear una cuenta                            |
|                                                              |
| Nombre:      [____________________________]                  |
| Email:       [____________________________]                  |
| Contraseña:  [____________________________]                  |
| Confirmar:   [____________________________]                  |
|                                                              |
|                [Crear cuenta]                                |
|                                                              |
| ¿Ya tenés cuenta? [Iniciar sesión]                          |
+--------------------------------------------------------------+
```

### Validaciones visibles

- Campos obligatorios.
- Formato válido de email.
- Contraseñas coincidentes.
- Email ya registrado.
- Error de operación.

## 4. Inicio de sesión

```text
+--------------------------------------------------------------+
|                         Logo                                 |
+--------------------------------------------------------------+
|                  Iniciar sesión                              |
|                                                              |
| Email:       [____________________________]                  |
| Contraseña:  [____________________________]                  |
|                                                              |
|                [Iniciar sesión]                              |
|                                                              |
| ¿No tenés cuenta? [Registrarse]                             |
+--------------------------------------------------------------+
```

## 5. Mi cajita

```text
+--------------------------------------------------------------+
| Logo                             Usuario      [Cerrar]      |
+--------------------------------------------------------------+
| Mi cajita                                                    |
+--------------------------------------------------------------+
| [Producto]  [Producto]  [Producto]                          |
| Imagen      Imagen      Imagen                              |
| Nombre      Nombre      Nombre                              |
| Precio      Precio      Precio                              |
| [Quitar]    [Quitar]    [Quitar]                           |
+--------------------------------------------------------------+
| Estado vacío: todavía no agregaste favoritos.               |
+--------------------------------------------------------------+
```

Solo los usuarios autenticados pueden acceder a esta pantalla.

## 6. Panel administrativo

```text
+--------------------------------------------------------------+
| Logo                  Administrador       [Cerrar sesión]   |
+--------------------------------------------------------------+
| [Productos] [Categorías] [Inventario] [Configuración]       |
+--------------------------------------------------------------+
| Resumen                                                      |
| Productos: 25 | Activos: 20 | Sin stock: 5                 |
+--------------------------------------------------------------+
| Lista de productos                         [+ Nuevo producto]|
| [Buscar...]                                                  |
| Nombre | Categoría | Stock | Estado | Acciones             |
| Producto X | Pósters | 8 | Activo | [Ver] [Editar]         |
+--------------------------------------------------------------+
```

Solo los administradores pueden acceder. Las acciones ocultas para usuarios comunes no deben confiarse únicamente en la interfaz.

## 7. Gestión de productos

```text
+--------------------------------------------------------------+
| [Volver al panel]                                            |
+--------------------------------------------------------------+
| Crear o editar producto                                      |
|                                                              |
| Nombre:        [____________________________]                |
| Categoría:     [Seleccionar categoría     v]                 |
| Precio:        [____________________________]                |
| Imagen:        [Seleccionar archivo]                         |
| Stock inicial: [____________________________]                |
| Estado:        ( ) Activo  ( ) Inactivo                     |
| Descripción:   [____________________________]                |
|                [____________________________]                |
|                                                              |
|                [Guardar]  [Cancelar]                         |
+--------------------------------------------------------------+
```

## 8. Gestión de categorías

```text
+--------------------------------------------------------------+
| Categorías                    [+ Nueva categoría]           |
+--------------------------------------------------------------+
| Nombre          Estado         Acciones                      |
| Pósters         Activa         [Editar] [Desactivar]         |
| Photobooks      Activa         [Editar] [Desactivar]         |
+--------------------------------------------------------------+
```

## 9. Gestión de inventario

```text
+--------------------------------------------------------------+
| Inventario                                                   |
+--------------------------------------------------------------+
| [Buscar producto...]                                         |
| Nombre | Stock disponible | Reservado | Actualizar         |
| Producto X | 8 | 0 | [-] [8] [+] [Guardar]                 |
+--------------------------------------------------------------+
```

Las cantidades negativas deben ser rechazadas por la interfaz y, obligatoriamente, por el backend.

## 10. Estados compartidos

### Carga

```text
[____________________]
[________] [__________]
Cargando productos...
```

### Resultado vacío

```text
No se encontraron resultados.
[Limpiar filtros]
```

### Error

```text
No pudimos completar la operación.
[Intentar nuevamente]
```

### Éxito

```text
La operación se completó correctamente.
[Cerrar]
```

## Flujo principal de navegación

```mermaid
flowchart TD
    Inicio[Inicio] --> Catalogo[Catálogo]
    Inicio --> Registro[Registro]
    Inicio --> Login[Inicio de sesión]
    Catalogo --> Detalle[Detalle de producto]
    Detalle --> Favoritos[Agregar favorito]
    Detalle --> WhatsApp[Consultar por WhatsApp]
    Login --> Usuario[Sesión de usuario]
    Usuario --> Cajita[Mi cajita]
    Usuario --> Catalogo
    Usuario --> Logout[Cerrar sesión]
    Login --> Admin{¿Rol administrador?}
    Admin -->|Sí| Panel[Panel administrativo]
    Admin -->|No| Usuario
    Panel --> Productos[Gestionar productos]
    Panel --> Categorias[Gestionar categorías]
    Panel --> Inventario[Gestionar inventario]
```

## Flujo móvil

En teléfonos:

- El menú principal se transforma en un menú desplegable.
- Las tarjetas de producto ocupan una o dos columnas según el ancho.
- Los botones principales se muestran con ancho completo.
- La navegación administrativa conserva la jerarquía con secciones apiladas.
- Los formularios ocupan el ancho disponible.

## Criterios de accesibilidad inicial

- Contraste suficiente.
- Etiquetas visibles en formularios.
- Navegación mediante teclado.
- Estados con texto, no solo color.
- Imágenes con texto alternativo.
- Mensajes de error asociados al campo correspondiente.

## Relación con requerimientos

| Pantalla o flujo | Requerimientos |
|---|---|
| Catálogo | RF-01, RF-02, RF-03 |
| Detalle | RF-04 |
| Registro e inicio de sesión | RF-05, RF-06, RF-07 |
| Mi cajita | RF-08, RF-09, RF-10 |
| Productos | RF-11, RF-12, RF-13 |
| Categorías | RF-14 |
| Inventario | RF-15, RF-16 |
| WhatsApp | RF-17 |
| Estados compartidos | RF-18 |
| Panel administrativo | RF-19 |

## Próxima mejora

Los wireframes pueden convertirse en prototipos visuales de mayor fidelidad con Figma o la herramienta elegida por el equipo.
