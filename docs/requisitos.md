# Requerimientos

## Convenciones

- **Prioridad alta:** necesaria para el funcionamiento o seguridad del MVP.
- **Prioridad media:** mejora relevante que puede integrarse después de las funciones principales.
- **Prioridad baja:** deseable para futuras versiones.
- Cada requerimiento debe ser verificable mediante revisión funcional, técnica o documental.

## Requerimientos funcionales

| Código | Requerimiento | Prioridad | Criterio de verificación |
|---|---|---|---|
| RF-01 | El visitante debe poder consultar el catálogo de productos activos. | Alta | Se muestra al menos nombre, imagen, categoría, precio y disponibilidad. |
| RF-02 | El usuario debe poder buscar productos por nombre. | Media | Una búsqueda valida muestra coincidencias y una búsqueda sin coincidencias muestra un resultado vacío. |
| RF-03 | El usuario debe poder filtrar productos por categoría y disponibilidad. | Media | Los resultados cumplen simultáneamente todos los filtros seleccionados. |
| RF-04 | El visitante debe poder ver el detalle de un producto. | Alta | La vista incluye datos completos y la opción de iniciar una consulta. |
| RF-05 | El usuario debe poder registrarse con datos válidos. | Alta | Se crea una cuenta y no se permiten registros duplicados. |
| RF-06 | El usuario debe poder iniciar y cerrar sesión. | Alta | Las credenciales válidas permiten acceso y las inválidas son rechazadas. |
| RF-07 | El sistema debe diferenciar usuarios comunes y administradores. | Alta | Las rutas administrativas rechazan usuarios sin rol autorizado. |
| RF-08 | El usuario autenticado debe poder agregar productos a favoritos. | Alta | El producto queda asociado al usuario y persiste después de reiniciar sesión. |
| RF-09 | El usuario autenticado debe poder quitar productos de favoritos. | Alta | El producto desaparece de la colección personal. |
| RF-10 | El usuario no debe poder administrar favoritos de otro usuario. | Alta | El sistema rechaza solicitudes no autorizadas. |
| RF-11 | El administrador debe poder crear productos. | Alta | Un producto creado aparece en el catálogo si está activo. |
| RF-12 | El administrador debe poder modificar productos. | Alta | Los cambios son visibles en el catálogo y el detalle. |
| RF-13 | El administrador debe poder desactivar o eliminar productos según la regla definida. | Alta | Un producto desactivado no aparece en el catálogo público. |
| RF-14 | El administrador debe poder administrar categorías. | Alta | Las categorías pueden crearse, modificarse o desactivarse sin afectar datos existentes. |
| RF-15 | El administrador debe poder consultar el inventario. | Alta | La vista muestra el producto y su cantidad disponible. |
| RF-16 | El administrador debe poder actualizar el stock. | Alta | El stock actualizado se refleja en el catálogo y no acepta valores negativos. |
| RF-17 | El visitante debe poder iniciar una consulta por WhatsApp. | Media | Se abre WhatsApp con el número y los parámetros definidos. |
| RF-18 | El sistema debe mostrar estados de carga, error y resultado vacío. | Media | Cada flujo principal informa visualmente su estado actual. |
| RF-19 | El administrador debe tener acceso a un panel central. | Alta | Los usuarios autorizados pueden navegar a las funciones administrativas. |
| RF-20 | La aplicación debe conservar los datos principales en una base de datos. | Alta | Usuarios, productos, categorías, stock y favoritos persisten al reiniciar el servicio. |

## Requerimientos no funcionales

| Código | Requerimiento | Métrica o criterio de verificación |
|---|---|---|
| RNF-01 | La interfaz debe adaptarse a teléfonos, tablets y computadoras. | Se verifican anchos móviles, tablet y escritorio sin pérdida de navegación ni contenido principal. |
| RNF-02 | Las contraseñas deben almacenarse mediante una función criptográfica segura. | La base de datos no contiene contraseñas en texto plano ni valores simples reversibles. |
| RNF-03 | Las rutas administrativas deben requerir autenticación y autorización. | Usuarios sin sesión o sin rol administrativo reciben acceso denegado. |
| RNF-04 | Los datos sensibles deben mantenerse fuera del código y del repositorio. | Credenciales se cargan mediante variables de entorno y `.env.example` no contiene valores reales. |
| RNF-05 | El sistema debe validar datos enviados por usuario o administrador. | Entradas incompletas, tipos incorrectos y formatos inválidos reciben errores controlados. |
| RNF-06 | Las operaciones críticas deben mantener integridad de datos. | Las transacciones evitan stock negativo y estados inconsistentes. |
| RNF-07 | Los errores no deben revelar información técnica sensible. | Respuestas al cliente no incluyen stack traces, consultas internas ni credenciales. |
| RNF-08 | Las operaciones principales deben mostrar un resultado comprensible. | Cargas, éxitos y errores tienen mensajes visibles y consistentes. |
| RNF-09 | El proyecto debe ser mantenible y estar organizado por responsabilidades. | Frontend, backend, datos y documentación tienen una estructura reconocible. |
| RNF-10 | El proyecto debe utilizar tecnologías gratuitas o de bajo costo para el MVP. | Las herramientas seleccionadas indican una alternativa gratuita o un plan inicial económico. |
| RNF-11 | La instalación local debe estar documentada y reproducible. | Una instalación nueva puede completar configuración y ejecución siguiendo el README. |
| RNF-12 | Las consultas deben protegerse frente a entradas maliciosas. | Los parámetros son validados y las operaciones usan consultas parametrizadas o ORM. |
| RNF-13 | La aplicación debe ser accesible mediante teclado y estilos legibles. | Navegación principal, formularios y mensajes pueden operarse sin depender exclusivamente del puntero. |
| RNF-14 | Los cambios deben conservar el historial profesional. | Cada cambio funcional se integra mediante rama y Pull Request con mensajes descriptivos. |

## Trazabilidad inicial

| Requerimiento | Historia de usuario relacionada |
|---|---|
| RF-01 a RF-04 | HU-01, HU-02 y HU-08 |
| RF-05 a RF-07 | HU-03 y HU-04 |
| RF-08 a RF-10 | HU-05 |
| RF-11 a RF-16 | HU-06 y HU-07 |
| RF-17 | HU-08 |
| RF-18 a RF-20 | Requerimientos generales del MVP |

## Reglas pendientes de definición

Las siguientes decisiones podrán concretarse durante implementación:

- Política exacta para desactivar o eliminar productos.
- Mecanismo definitivo de autenticación.
- Campos definitivos de usuarios y productos.
- Servicio definitivo de almacenamiento de imágenes.
- Plataforma definitiva de despliegue.