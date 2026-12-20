# Historias de usuario y casos de uso

## Actores

- Visitante: consulta el catalogo y abre enlaces de WhatsApp.

- Usuario: administra su cuenta y sus productos favoritos.

- Administrador: administra productos, categorias e inventario.

## Historias de usuario

### HU-01: Consultar el catalogo

Como visitante quiero visualizar los productos disponibles para conocer la oferta.

Criterios de aceptacion:

- Se muestran los productos activos.
- Cada producto incluye nombre, imagen, precio y disponibilidad.
- Los productos sin stock se identifican claramente.
- La informacion es legible en dispositivos moviles.

### HU-02: Buscar productos

Como visitante quiero buscar productos por nombre para encontrar rapidamente lo que necesito.

Criterios de aceptacion:

- La busqueda considera el texto ingresado.
- Pueden aplicarse filtros por categoria y disponibilidad.
- Se informa cuando no existen coincidencias.
- Las entradas invalidas no producen errores.

### HU-03: Registrar una cuenta

Como usuario quiero crear una cuenta para acceder a funcionalidades personales.

Criterios de aceptacion:

- Los datos obligatorios son validados.
- No se permiten cuentas duplicadas.
- Las contrasenas se almacenan de forma segura.
- El resultado del registro se comunica claramente.

### HU-04: Iniciar sesion

Como usuario quiero iniciar sesion para administrar Mi cajita.

Criterios de aceptacion:

- Las credenciales validas permiten el acceso.
- Las credenciales invalidas reciben un mensaje adecuado.
- Las rutas privadas requieren autenticacion.
- El usuario puede cerrar sesion.

### HU-05: Administrar favoritos

Como usuario autenticado quiero guardar y quitar favoritos para recordar los productos que me interesan.

Criterios de aceptacion:

- Solo el propietario puede modificar su lista.
- Los favoritos persisten entre sesiones.
- Se puede quitar un favorito desde la coleccion.
- Se muestra un estado vacio cuando no existen favoritos.

### HU-06: Administrar productos

Como administrador quiero crear y modificar productos para mantener actualizado el catalogo.

Criterios de aceptacion:

- Solo un administrador puede realizar la operacion.
- Los datos obligatorios son validados.
- Los cambios se reflejan en el catalogo.
- Las operaciones muestran un resultado claro.

### HU-07: Controlar inventario

Como administrador quiero actualizar las cantidades disponibles para evitar mostrar stock incorrecto.

Criterios de aceptacion:

- La cantidad no puede ser negativa.
- Los cambios quedan asociados al producto.
- El catalogo refleja la disponibilidad actual.
- Solo usuarios autorizados pueden modificar el stock.

### HU-08: Consultar por WhatsApp

Como visitante quiero iniciar una consulta por WhatsApp para solicitar informacion sobre un producto.

Criterios de aceptacion:

- El enlace utiliza el numero configurado.
- Puede incluir el producto consultado.
- No transmite informacion personal innecesaria.
- El enlace funciona en navegador y dispositivo movil.

## Casos de uso principales

### CU-01: Consultar el catalogo

- Actor: visitante.
- Precondicion: el sistema esta disponible.
- Flujo principal:
  1. El visitante accede al catalogo.
  2. El sistema obtiene los productos activos.
  3. El sistema muestra nombre, imagen, categoria, precio y disponibilidad.
- Flujo alternativo: si no existen productos, el sistema muestra un estado vacio.

### CU-02: Buscar y filtrar productos

- Actor: visitante.
- Precondicion: existen productos registrados.
- Flujo principal:
  1. El visitante ingresa un termino o selecciona filtros.
  2. El sistema valida la consulta.
  3. El sistema muestra los productos coincidentes.
- Flujo alternativo: si no existen coincidencias, el sistema informa que no hay resultados.

### CU-03: Registrar e iniciar sesion

- Actores: visitante y usuario.
- Precondicion: el visitante no tiene una sesion activa.
- Flujo principal:
  1. El visitante completa los datos de registro o inicio de sesion.
  2. El sistema valida los datos.
  3. El sistema crea la cuenta o inicia la sesion.
  4. El sistema habilita las funciones correspondientes al usuario.
- Flujo alternativo: si los datos son incorrectos, el sistema muestra un error sin revelar informacion sensible.

### CU-04: Administrar favoritos

- Actor: usuario autenticado.
- Precondicion: existe una sesion valida.
- Flujo principal:
  1. El usuario selecciona un producto.
  2. El sistema agrega o elimina el favorito.
  3. El sistema actualiza Mi cajita.
- Flujo alternativo: si el usuario intenta modificar favoritos ajenos, el sistema rechaza la operacion.

### CU-05: Administrar productos e inventario

- Actor: administrador.
- Precondicion: existe una sesion con rol administrativo.
- Flujo principal:
  1. El administrador abre el panel administrativo.
  2. Elige crear, modificar o actualizar el stock de un producto.
  3. El sistema valida los datos.
  4. El sistema registra los cambios.
  5. El catalogo refleja las modificaciones.
- Flujo alternativo: si el usuario no tiene permisos, el sistema rechaza la operacion.
