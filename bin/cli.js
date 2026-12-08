#!/usr/bin/env node

import { input } from '@inquirer/prompts';
import { selectLanguage, selectDatabase, } from '../src/prompts/project-prompts.js';
import { createProject } from '../src/generators/create-project.js';
import { installDependencies } from '../src/installers/install-dependencies.js';

let projectName = process.argv[2];

if (!projectName) {

    let name = await input({
        message: '¿Cuál es el nombre de tu proyecto?',
        validate: (valor) => valor.trim().length > 0 || 'El nombre es obligatorio',
    });

    projectName = name;

};



console.log('\nExpress Architectures Templates');
console.log('Generador de proyectos Express\n');

const language = await selectLanguage();
const database = await selectDatabase();

console.log('\nConfiguración seleccionada:');
console.log('Proyecto:', projectName);
console.log('Lenguaje:', language);
console.log('Base de datos:', database);



const projectPath = await createProject(
    projectName.trim(),
    language,
    database
);

await installDependencies(
    projectPath,
    language,
    database
);