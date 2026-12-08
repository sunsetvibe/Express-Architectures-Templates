# Express Arch Templates

CLI para generar plantillas de proyectos Backend con el framework **Express** con soporte para JavaScript o TypeScript y diferentes sistemas de bases de datos, utilizando una arquitectura de software de preferencia.

Su diseño está orientado a incorporar distintas arquitecturas de software y ampliar las opciones de generación progresivamente

## Características

- Generación de plantillas para proyectos con diversas arquitecturas.
- Soporte para JavaScript y TypeScript.
- Tres opciones de base de datos:
  - MySQL
  - PostgreSQL
  - MongoDB
- Instalación automática de las dependencias correspondientes.
- Configuración inicial mediante variables de entorno.
- Servidor de desarrollo con reinicio automático (Watcher).

## Tecnologías

| Área                  | Tecnologías                |
| --------------------- | -------------------------- |
| Backend               | Node.js, Express           |
| Lenguajes             | JavaScript, TypeScript     |
| Bases de datos        | MySQL, PostgreSQL, MongoDB |
| Conexión a MySQL      | mysql2                     |
| Conexión a PostgreSQL | pg                         |
| Conexión a MongoDB    | Mongoose                   |

## Requisitos

- [Node.js](https://nodejs.org/)
- [npm](https://www.npmjs.com/) o [pnpm](https://pnpm.io/)

## Uso

No necesitas instalar el CLI como dependencia de tu proyecto. Puedes ejecutarlo directamente mediante `npx` o `pnpm dlx`.

### Con npm

```bash
npx express-arch-templates mi-proyecto
```

### Con pnpm

```bash
pnpm dlx express-arch-templates mi-proyecto
```

También puedes iniciar el CLI sin especificar un nombre e ingresarlo una vez que el CLI haya iniciado:

```bash
npx express-arch-templates
```

## Selección de tecnologías

Durante la generación podrás seleccionar:

**Lenguaje**

- JavaScript
- TypeScript

**Base de datos**

- MySQL
- PostgreSQL
- MongoDB

El CLI creará el proyecto con la combinación seleccionada e instalará automáticamente sus dependencias.

## Configuración

Una vez generado el proyecto, configura las variables de entorno del archivo `.env` según tu configuración de desarrollo y credenciales de base de datos.

### MySQL

```env
PORT=3000
DB_HOST=
DB_USER=
DB_PASSWORD=
DB_NAME=
DB_PORT=3306
DB_CA=
SALT_ROUNDS=10
```

### PostgreSQL

```env
PORT=3000
DB_HOST=
DB_USER=
DB_PASSWORD=
DB_NAME=
DB_PORT=5432
DB_CA=
SALT_ROUNDS=10
```

### MongoDB

```env
PORT=3000
MONGODB_URI=
SALT_ROUNDS=10
```

`DB_CA` es opcional y permite proporcionar el certificado CA cuando el proveedor de base de datos lo requiere.

## Ejecutar el proyecto

Después de configurar las variables de entorno, inicia el servidor de desarrollo:

```bash
pnpm dev
```

o también puedes usar:

```bash
pnpm run dev
```

El servidor se ejecutará en el puerto configurado y se abrirá automáticamente en el navegador.

## Desarrollo del proyecto

Express Architectures Templates está concebido para crecer a través de la incorporación progresiva de nuevas arquitecturas y configuraciones de backend.

Las opciones disponibles dependerán de las plantillas implementadas en cada versión.

## Derechos de autor

Copyright © 2026 Abraham Mateo Aquino. All rights reserved.

Este proyecto no cuenta actualmente con una licencia que conceda permisos de redistribución, modificación o uso comercial.
