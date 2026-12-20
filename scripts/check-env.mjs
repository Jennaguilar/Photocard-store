import fs from "node:fs";

if (fs.existsSync(".env")) {
  process.loadEnvFile(".env");
}

const errors = [];
const databaseUrl = process.env.DATABASE_URL?.trim();
const jwtSecret = process.env.JWT_SECRET?.trim();
const port = process.env.PORT?.trim();

if (databaseUrl) {
  const isPostgresUrl =
    databaseUrl.startsWith("postgres://") ||
    databaseUrl.startsWith("postgresql://");

  if (!isPostgresUrl) {
    errors.push("DATABASE_URL debe comenzar con postgres:// o postgresql://.");
  }
}

if (jwtSecret && jwtSecret.length < 32) {
  errors.push("JWT_SECRET debe tener al menos 32 caracteres.");
}

if (port) {
  const portNumber = Number(port);

  if (!Number.isInteger(portNumber) || portNumber < 1 || portNumber > 65535) {
    errors.push("PORT debe ser un número entero entre 1 y 65535.");
  }
}

if (errors.length > 0) {
  console.error("Configuración de entorno inválida:");
  for (const error of errors) {
    console.error(`- ${error}`);
  }
  process.exit(1);
}

console.log("Configuración de entorno válida.");
