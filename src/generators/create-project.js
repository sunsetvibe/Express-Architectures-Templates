
import { cp, access } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Ubicación raíz del paquete
const packageRoot = fileURLToPath(
    new URL('../../', import.meta.url)
);

export const createProject = async (projectName, language, database) => {

    // Ubicación de la plantilla seleccionada
    const templatePath = path.join(
        packageRoot,
        'templates',
        language,
        database
    );

    // Ubicación donde se creará el proyecto
    const projectPath = path.resolve(
        process.cwd(),
        projectName
    );

    // Comprobar si el directorio ya existe
    try {
        await access(projectPath);

        throw new Error(
            `La carpeta "${projectName}" ya existe.`
        );

    } catch (error) {
        if (error.code !== 'ENOENT') {
            throw error;
        }
    }


    try {
        await access(templatePath);
    } catch {
        throw new Error(
            `No se encontró la plantilla para ${language} + ${database}.`
        );
    }


    // Copiar la plantilla
    await cp(templatePath, projectPath, {
        recursive: true,
        filter: (source) => path.basename(source) !== '.npmignore',
    });

    console.log(`\nProyecto "${projectName}" creado correctamente.`);

    return projectPath;
};
