# Requerimientos

## Requerimientos funcionales

| Codigo | Requerimiento | Prioridad |
|---|---|---|
| RF-01 | El sistema debe permitir registrar usuarios. | Alta |
| RF-02 | El sistema debe permitir iniciar y cerrar sesion. | Alta |
| RF-03 | El sistema debe distinguir usuarios administradores y usuarios comunes. | Alta |
| RF-04 | El administrador debe poder crear, modificar y desactivar productos. | Alta |
| RF-05 | El administrador debe poder crear y administrar categorias. | Alta |
| RF-06 | El sistema debe permitir consultar y modificar las cantidades disponibles de cada producto. | Alta |
| RF-07 | El catalogo debe mostrar nombre, imagen, categoria, precio y disponibilidad. | Alta |
| RF-08 | El usuario debe poder buscar productos por nombre. | Media |
| RF-09 | El usuario debe poder filtrar productos por categoria y disponibilidad. | Media |
| RF-10 | Los usuarios autenticados deben poder agregar y quitar productos de favoritos. | Alta |
| RF-11 | El sistema debe permitir iniciar una consulta mediante WhatsApp. | Media |
| RF-12 | El sistema debe mostrar mensajes claros ante errores y resultados vacios. | Media |

## Requerimientos no funcionales

| Codigo | Requerimiento | Criterio de verificacion |
|---|---|---|
| RNF-01 | La interfaz debe adaptarse a telefonos, tablets y computadoras. | Se verifica visualmente en los principales tamanos de pantalla. |
| RNF-02 | Las contrasenas deben almacenarse mediante una funcion criptografica segura. | La base de datos no contiene contrasenas en texto plano. |
| RNF-03 | Las rutas administrativas deben requerir autenticacion y autorizacion. | Un usuario comun no puede ejecutar operaciones administrativas. |
| RNF-04 | Los datos sensibles deben mantenerse fuera del codigo y del repositorio. | Las credenciales se cargan mediante variables de entorno. |
| RNF-05 | El sistema debe validar datos enviados por los usuarios. | Se rechazan entradas incompletas o con formatos invalidos. |
| RNF-06 | Las operaciones principales deben responder sin errores evidentes. | Los flujos principales son probados y documentados. |
| RNF-07 | El proyecto debe utilizar servicios gratuitos o de bajo costo. | Las decisiones de infraestructura se justifican en la documentacion. |
| RNF-08 | El codigo debe seguir una estructura organizada y mantenible. | Frontend, backend y documentacion tienen responsabilidades separadas. |
| RNF-09 | El proyecto debe documentar su instalacion y ejecucion. | Una instalacion nueva puede completarse siguiendo el README. |