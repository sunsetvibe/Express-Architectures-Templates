
import { cp, access, readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Ubicación raíz del paquete
const packageRoot = fileURLToPath(
    new URL('../../', import.meta.url)
);

const utf8Bom = Buffer.from([0xef, 0xbb, 0xbf]);

const removeUtf8Bom = async (directory) => {
    const entries = await readdir(directory, { withFileTypes: true });

    for (const entry of entries) {
        const entryPath = path.join(directory, entry.name);

        if (entry.isDirectory()) {
            await removeUtf8Bom(entryPath);
            continue;
        }

        if (!entry.isFile()) {
            continue;
        }

        const content = await readFile(entryPath);

        if (content.subarray(0, utf8Bom.length).equals(utf8Bom)) {
            await writeFile(entryPath, content.subarray(utf8Bom.length));
        }
    }
};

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

    await removeUtf8Bom(projectPath);

    console.log(`\nProyecto "${projectName}" creado correctamente.`);

    return projectPath;
};
