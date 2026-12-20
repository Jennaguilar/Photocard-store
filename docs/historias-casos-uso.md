# Historias de usuario y casos de uso

## Actores

| Actor | Descripción |
|---|---|
| Visitante | Consulta el catálogo y puede iniciar una consulta mediante WhatsApp. |
| Usuario | Puede registrarse, iniciar sesión y administrar sus favoritos. |
| Administrador | Puede administrar productos, categorías e inventario. |
| Sistema | Valida datos, controla permisos y mantiene la persistencia de la información. |

## Convenciones

- Las historias siguen el formato: "Como [actor], quiero [acción] para [beneficio]".
- Los criterios de aceptación son condiciones verificables.
- Los requerimientos relacionados usan los códigos definidos en `requisitos.md`.

## Historias de usuario

### HU-01: Consultar el catálogo

Como visitante quiero visualizar los productos activos para conocer la oferta disponible.

**Criterios de aceptación**

- Se muestran únicamente productos activos.
- Cada tarjeta incluye nombre, imagen, categoría, precio y disponibilidad.
- Los productos sin stock se identifican claramente.
- La información es legible en dispositivos móviles.
- Se pueden abrir los detalles de un producto.

**Requisitos relacionados:** RF-01 y RF-04.

### HU-02: Buscar y filtrar productos

Como visitante quiero buscar y filtrar productos para encontrar rápidamente lo que necesito.

**Criterios de aceptación**

- La búsqueda considera el nombre del producto.
- Pueden aplicarse filtros por categoría y disponibilidad.
- Los filtros pueden combinarse.
- Se informa cuando no existen coincidencias.
- Las entradas inválidas no producen errores ni resultados inesperados.

**Requisitos relacionados:** RF-02 y RF-03.

### HU-03: Registrar una cuenta

Como visitante quiero crear una cuenta para acceder a funciones personales.

**Criterios de aceptación**

- Los datos obligatorios son validados.
- No se permiten cuentas duplicadas.
- Las contraseñas no se almacenan en texto plano.
- El registro no revela información sensible.
- El sistema informa el resultado claramente.

**Requisitos relacionados:** RF-05 y RNF-02.

### HU-04: Iniciar y cerrar sesión

Como usuario quiero iniciar y cerrar sesión para proteger el acceso a mi información.

**Criterios de aceptación**

- Las credenciales válidas permiten el acceso.
- Las credenciales inválidas reciben un mensaje adecuado.
- Las rutas privadas requieren autenticación.
- El usuario puede cerrar su sesión.
- Las rutas administrativas requieren autorización adicional.

**Requisitos relacionados:** RF-06, RF-07 y RNF-03.

### HU-05: Administrar favoritos

Como usuario autenticado quiero guardar y quitar favoritos para recordar productos de interés.

**Criterios de aceptación**

- Solo el usuario propietario puede modificar su colección.
- Los favoritos persisten entre sesiones.
- Un usuario puede quitar un producto de favoritos.
- Se muestra un estado vacío cuando no existen favoritos.
- Los favoritos no pueden ser modificados por otro usuario.

**Requisitos relacionados:** RF-08, RF-09 y RF-10.

### HU-06: Administrar productos

Como administrador quiero crear y modificar productos para mantener actualizado el catálogo.

**Criterios de aceptación**

- Solo un administrador puede realizar la operación.
- Los datos obligatorios son validados.
- Los cambios se reflejan en el catálogo y el detalle.
- Un producto desactivado deja de aparecer públicamente.
- Las operaciones muestran un resultado claro.

**Requisitos relacionados:** RF-11, RF-12 y RF-13.

### HU-07: Administrar categorías

Como administrador quiero mantener categorías organizadas para facilitar la navegación del catálogo.

**Criterios de aceptación**

- Solo un administrador puede crear o modificar categorías.
- Las categorías pueden desactivarse sin borrar productos existentes.
- Los cambios se reflejan en filtros y catálogos.

**Requisitos relacionados:** RF-14.

### HU-08: Controlar inventario

Como administrador quiero actualizar las cantidades disponibles para evitar mostrar stock incorrecto.

**Criterios de aceptación**

- La cantidad no puede ser negativa.
- Los cambios quedan asociados al producto correspondiente.
- El catálogo refleja la disponibilidad actual.
- Solo usuarios autorizados pueden modificar el stock.
- Las operaciones inconsistentes son rechazadas.

**Requisitos relacionados:** RF-15, RF-16 y RNF-06.

### HU-09: Consultar por WhatsApp

Como visitante quiero iniciar una consulta por WhatsApp para solicitar información sobre un producto.

**Criterios de aceptación**

- El enlace utiliza el número configurado.
- Puede incluir el producto consultado.
- No transmite datos personales innecesarios.
- El enlace funciona en navegador y dispositivo móvil.

**Requisitos relacionados:** RF-17.

### HU-10: Administrar el panel administrativo

Como administrador quiero utilizar una interfaz central para gestionar productos e inventario.

**Criterios de aceptación**

- Solo usuarios administrativos pueden acceder.
- El panel permite navegar a productos, categorías e inventario.
- Los estados de carga, error y éxito son visibles.
- Las operaciones sensibles requieren autorización.

**Requisitos relacionados:** RF-19 y RNF-03.

## Casos de uso principales

### CU-01: Consultar el catálogo

- **Actor principal:** Visitante.
- **Precondición:** El sistema está disponible y existen productos registrados.
- **Postcondición:** El visitante conoce los productos activos y su disponibilidad.
- **Flujo principal:**
  1. El visitante accede al catálogo.
  2. El sistema obtiene los productos activos.
  3. El sistema muestra nombre, imagen, categoría, precio y disponibilidad.
  4. El visitante selecciona un producto para ver sus detalles.
- **Flujo alternativo:** Si no existen productos activos, el sistema muestra un estado vacío.
- **Flujo excepcional:** Si falla la consulta, el sistema muestra un error controlado sin datos técnicos.

### CU-02: Buscar y filtrar productos

- **Actor principal:** Visitante.
- **Precondición:** Existen productos registrados.
- **Postcondición:** Se muestra el conjunto de productos que cumple la búsqueda y los filtros.
- **Flujo principal:**
  1. El visitante ingresa un término de búsqueda.
  2. El visitante selecciona categoría o disponibilidad.
  3. El sistema valida los filtros.
  4. El sistema consulta los productos coincidentes.
  5. El sistema muestra los resultados.
- **Flujo alternativo:** Si no existen coincidencias, el sistema informa que no hay resultados.
- **Flujo excepcional:** Si los parámetros son inválidos, el sistema rechaza la consulta y conserva filtros seguros.

### CU-03: Consultar el detalle de un producto

- **Actor principal:** Visitante.
- **Precondición:** Existe un producto activo seleccionado.
- **Postcondición:** El visitante visualiza la información completa del producto.
- **Flujo principal:**
  1. El visitante selecciona un producto del catálogo.
  2. El sistema valida que el producto esté activo.
  3. El sistema muestra imagen, descripción, categoría, precio y stock.
  4. El visitante puede iniciar una consulta o guardar el producto si está autenticado.
- **Flujo alternativo:** Si el producto no está activo, el sistema muestra que no está disponible.
- **Flujo excepcional:** Si el producto no existe, el sistema muestra un resultado vacío o error controlado.

### CU-04: Registrar una cuenta

- **Actores:** Visitante y Sistema.
- **Precondición:** El visitante no tiene una sesión activa.
- **Postcondición:** Se crea una cuenta válida y el usuario puede iniciar sesión.
- **Flujo principal:**
  1. El visitante selecciona la opción de registro.
  2. Completa los datos obligatorios.
  3. El sistema valida formato y datos completos.
  4. El sistema verifica que la cuenta no exista.
  5. El sistema almacena la contraseña mediante una función criptográfica segura.
  6. El sistema confirma el registro.
- **Flujo alternativo:** Si la cuenta ya existe, el sistema informa que los datos no están disponibles.
- **Flujo excepcional:** Si la operación falla, no se crea una cuenta parcial y se muestra un error controlado.

### CU-05: Iniciar y cerrar sesión

- **Actores:** Usuario y Sistema.
- **Precondición:** El usuario tiene una cuenta registrada.
- **Postcondición:** Se crea o finaliza una sesión válida.
- **Flujo principal:**
  1. El usuario ingresa sus credenciales.
  2. El sistema valida el formato y los datos.
  3. El sistema verifica las credenciales.
  4. El sistema crea una sesión segura.
  5. El sistema habilita las funciones correspondientes al rol.
  6. El usuario puede cerrar sesión y finalizarla.
- **Flujo alternativo:** Si las credenciales son inválidas, el sistema muestra un mensaje genérico.
- **Flujo excepcional:** Si se bloquean o fallan múltiples intentos, el sistema aplica la política de seguridad definida.

### CU-06: Administrar favoritos

- **Actor principal:** Usuario autenticado.
- **Precondición:** Existe una sesión válida y un producto activo.
- **Postcondición:** La colección personal queda agregada o quitada según la operación.
- **Flujo principal:**
  1. El usuario selecciona agregar o quitar un favorito.
  2. El sistema verifica autenticación y propiedad de la colección.
  3. El sistema actualiza la relación del usuario con el producto.
  4. El sistema actualiza Mi cajita.
- **Flujo alternativo:** Si no existen favoritos, el sistema muestra un estado vacío.
- **Flujo excepcional:** Si el usuario intenta modificar datos ajenos, el sistema rechaza la operación.

### CU-07: Administrar productos

- **Actor principal:** Administrador.
- **Precondición:** Existe una sesión con rol administrativo.
- **Postcondición:** El producto creado o modificado queda persistido y visible según su estado.
- **Flujo principal:**
  1. El administrador abre el panel administrativo.
  2. Selecciona crear o modificar un producto.
  3. Completa los datos obligatorios.
  4. El sistema valida formato y valores.
  5. El sistema persiste los cambios.
  6. El catálogo muestra el estado actualizado.
- **Flujo alternativo:** Si el administrador desactiva el producto, este deja de aparecer públicamente.
- **Flujo excepcional:** Si falta un dato o el usuario no tiene permisos, el sistema rechaza la operación.

### CU-08: Administrar categorías

- **Actor principal:** Administrador.
- **Precondición:** Existe una sesión con rol administrativo.
- **Postcondición:** Las categorías reflejan la nueva estructura.
- **Flujo principal:**
  1. El administrador selecciona la gestión de categorías.
  2. Elige crear, modificar o desactivar una categoría.
  3. El sistema valida los datos.
  4. El sistema persiste el cambio.
  5. Los filtros y el catálogo muestran la estructura actualizada.
- **Flujo alternativo:** Si una categoría se desactiva, sus productos se mantienen asociados sin mostrarse en el filtro público.
- **Flujo excepcional:** Si existen dependencias no compatibles, el sistema rechaza la operación y explica el motivo.

### CU-09: Actualizar inventario

- **Actor principal:** Administrador.
- **Precondición:** Existe una sesión administrativa y un producto registrado.
- **Postcondición:** La cantidad disponible queda actualizada.
- **Flujo principal:**
  1. El administrador selecciona un producto.
  2. Ingresa la nueva cantidad disponible.
  3. El sistema valida que el valor sea entero y no negativo.
  4. El sistema persiste el stock.
  5. El catálogo refleja la nueva disponibilidad.
- **Flujo alternativo:** Si el stock llega a cero, el producto se identifica como sin disponibilidad.
- **Flujo excepcional:** Si el valor es negativo o inválido, el sistema rechaza la actualización.

### CU-10: Consultar por WhatsApp

- **Actor principal:** Visitante.
- **Precondición:** El número de WhatsApp está configurado y el visitante selecciona un producto.
- **Postcondición:** Se abre una consulta identificada por el producto.
- **Flujo principal:**
  1. El visitante selecciona consultar por WhatsApp.
  2. El sistema obtiene el número configurado.
  3. El sistema genera los parámetros necesarios.
  4. Se abre WhatsApp con la consulta.
- **Flujo alternativo:** Si el visitante inicia la consulta desde un producto, puede incluir su nombre.
- **Flujo excepcional:** Si falta la configuración, el sistema informa que la opción no está disponible.

## Matriz de trazabilidad

| Caso de uso | Historia principal | Requerimientos principales |
|---|---|---|
| CU-01 | HU-01 | RF-01 |
| CU-02 | HU-02 | RF-02, RF-03 |
| CU-03 | HU-01 | RF-04 |
| CU-04 | HU-03 | RF-05 |
| CU-05 | HU-04 | RF-06, RF-07 |
| CU-06 | HU-05 | RF-08, RF-09, RF-10 |
| CU-07 | HU-06 | RF-11, RF-12, RF-13 |
| CU-08 | HU-07 | RF-14 |
| CU-09 | HU-08 | RF-15, RF-16 |
| CU-10 | HU-09 | RF-17 |
