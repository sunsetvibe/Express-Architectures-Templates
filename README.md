# Express MVC Starter

CLI para generar plantillas de proyectos de API REST con el framework **Express**, utilizando una arquitectura MVC y permitiendo elegir entre JavaScript o TypeScript y diferentes sistemas de bases de datos.

## Características

- Generación de plantillas para proyectos con arquitectura MVC.
- Soporte para JavaScript y TypeScript.
- Tres opciones de base de datos:
  - MySQL
  - PostgreSQL
  - MongoDB
- Instalación automática de las dependencias correspondientes.
- Configuración inicial mediante variables de entorno.
- Servidor de desarrollo con reinicio automático (Watcher).

## Tecnologías

| Área           | Tecnologías                |
| -------------- | -------------------------- |
| Backend        | Node.js, Express           |
| Lenguajes      | JavaScript, TypeScript     |
| Bases de datos | MySQL, PostgreSQL, MongoDB |
| MySQL          | mysql2                     |
| PostgreSQL     | pg                         |
| MongoDB        | Mongoose                   |

## Requisitos

- [Node.js](https://nodejs.org/)
- [npm](https://www.npmjs.com/) o [pnpm](https://pnpm.io/)

## Uso

No necesitas instalar el CLI como dependencia de tu proyecto. Puedes ejecutarlo directamente mediante `npx` o `pnpm dlx`.

### Con npm

```bash
npx express-mvc-starter mi-proyecto
```

### Con pnpm

```bash
pnpm dlx express-mvc-starter mi-proyecto
```

También puedes ejecutar el comando sin especificar un nombre e ingresarlo una vez que el CLI haya iniciado:

```bash
npx express-mvc-starter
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

## Licencia

Actualmente, este proyecto no declara una licencia de código abierto.
