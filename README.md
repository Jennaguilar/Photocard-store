# Photocard Store

Photocard Store es un proyecto de comercio electrónico para la gestión y venta de photobooks y artículos relacionados.

## Variables de entorno

Copie `.env.example` como `.env`:

```powershell
Copy-Item .env.example .env
```

Complete únicamente los valores necesarios en `.env`. Este archivo está excluido por Git y no debe subirse al repositorio.

### Variables disponibles

- `DATABASE_URL`: URL de conexión a PostgreSQL.
- `JWT_SECRET`: clave utilizada por el sistema de autenticación cuando se implemente.
- `PORT`: puerto local de Next.js. El valor de ejemplo es `3000`.
- `CLOUDINARY_CLOUD_NAME`: nombre del servicio Cloudinary.
- `CLOUDINARY_API_KEY`: clave pública de Cloudinary.
- `CLOUDINARY_API_SECRET`: secreto privado de Cloudinary.

Nunca complete valores reales en `.env.example` ni los incorpore al código fuente.

Antes de iniciar o construir el proyecto, valide la configuración:

```powershell
npm.cmd run check-env
```

Las variables opcionales deben tener formato válido cuando estén configuradas:

- `DATABASE_URL` debe comenzar con `postgres://` o `postgresql://`.
- `PORT` debe ser un número entero entre 1 y 65535.
- `JWT_SECRET` debe tener al menos 32 caracteres.