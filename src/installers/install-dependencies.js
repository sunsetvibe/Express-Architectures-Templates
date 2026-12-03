
import { spawn } from 'node:child_process';
import open from 'open';

// Detectar el gestor de paquetes
const detectPackageManager = () => {
    const userAgent = process.env.npm_config_user_agent;

    if (userAgent?.startsWith('npm/')) {
        return 'npm';
    }

    return 'pnpm';
};

// Ejecutar un comando externo
const runCommand = (command, args, cwd) => {
    return new Promise((resolve, reject) => {
        const isWindows = process.platform === 'win32';

        const childProcess = isWindows
            ? spawn(
                process.env.ComSpec || 'cmd.exe',
                ['/d', '/s', '/c', [command, ...args].join(' ')],
                {
                    cwd,
                    stdio: 'inherit',
                    shell: false,
                }
            )
            : spawn(command, args, {
                cwd,
                stdio: 'inherit',
                shell: false,
            });

        childProcess.on('error', reject);

        childProcess.on('close', (code) => {
            if (code === 0) {
                resolve();
            } else {
                reject(
                    new Error(`La instalación terminó con código ${code}`)
                );
            }
        });
    });
};

// Iniciar servidor y abrir navegador cuando esté listo
const startDevelopmentServer = (packageManager, projectPath) => {
    return new Promise((resolve, reject) => {
        const isWindows = process.platform === 'win32';

        const childProcess = isWindows
            ? spawn(
                process.env.ComSpec || 'cmd.exe',
                ['/d', '/s', '/c', `${packageManager} run dev`],
                {
                    cwd: projectPath,
                    stdio: ['inherit', 'pipe', 'pipe'],
                    shell: false,
                }
            )
            : spawn(packageManager, ['run', 'dev'], {
                cwd: projectPath,
                stdio: ['inherit', 'pipe', 'pipe'],
                shell: false,
            });

        let browserOpened = false;
        let outputBuffer = '';

        const handleOutput = (data, stream) => {
            const output = data.toString();

            stream.write(output);

            if (browserOpened) return;

            outputBuffer += output;
            outputBuffer = outputBuffer.slice(-2000);

            const match = outputBuffer.match(
                /Servidor ejecutándose en (https?:\/\/[^\s]+)/i
            );

            if (match) {
                browserOpened = true;

                open(match[1])
                    .catch((error) => {
                        console.error(
                            '\nNo se pudo abrir el navegador:',
                            error.message
                        );
                    });
            }
        };

        childProcess.stdout.on('data', (data) => {
            handleOutput(data, process.stdout);
        });

        childProcess.stderr.on('data', (data) => {
            handleOutput(data, process.stderr);
        });

        childProcess.on('error', reject);

        childProcess.on('close', (code) => {
            if (code === 0) {
                resolve();
            } else {
                reject(
                    new Error(`El servidor terminó con código ${code}`)
                );
            }
        });
    });
};

// Instalar dependencias
export const installDependencies = async (
    projectPath,
    language,
    database
) => {
    const packageManager = detectPackageManager();

    // Dependencias principales
    const dependencies = [
        'express',
        'cors',
        'dotenv',
    ];

    // Driver de base de datos
    const databasePackages = {
        mysql: 'mysql2',
        postgresql: 'pg',
        mongodb: 'mongoose',
    };

    dependencies.push(databasePackages[database]);

    // Dependencias de desarrollo
    const devDependencies = [];

    if (language === 'typescript') {
        devDependencies.push(
            'typescript',
            'tsx',
            '@types/node',
            '@types/express',
            '@types/cors'
        );

        if (database === 'postgresql') {
            devDependencies.push('@types/pg');
        }
    }

    console.log(`\nGestor de paquetes: ${packageManager}`);
    console.log('\nInstalando dependencias...');

    const installCommand = packageManager === 'pnpm'
        ? 'add'
        : 'install';

    // Instalar dependencias principales
    await runCommand(
        packageManager,
        [installCommand, ...dependencies],
        projectPath
    );

    // Instalar dependencias de desarrollo
    if (devDependencies.length > 0) {
        const devFlag = packageManager === 'pnpm'
            ? '-D'
            : '--save-dev';

        await runCommand(
            packageManager,
            [installCommand, devFlag, ...devDependencies],
            projectPath
        );
    }

    console.log('\n¡Dependencias instaladas correctamente!');
    console.log('\nIniciando servidor de desarrollo...\n');

    await startDevelopmentServer(packageManager, projectPath);
};
