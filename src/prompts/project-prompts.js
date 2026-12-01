import { select } from '@inquirer/prompts';

export const selectLanguage = async () => {
    const language = await select({
        message: '¿Qué lenguaje deseas utilizar?',
        choices: [
            {
                name: 'JavaScript',
                value: 'javascript',
            },
            {
                name: 'TypeScript',
                value: 'typescript',
            },
        ],
    });

    return language;
};

export const selectDatabase = async () => {
    const database = await select({
        message: '¿Qué base de datos utilizarás?',
        choices: [
            {
                name: 'MySQL',
                value: 'mysql',
            },
            {
                name: 'PostgreSQL',
                value: 'postgresql',
            },
            {
                name: 'MongoDB',
                value: 'mongodb',
            },
        ],
    });

    return database;
};