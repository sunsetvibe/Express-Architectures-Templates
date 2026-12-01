import mongoose, { connectDB } from '../config/db.js';

export const checkDatabaseConnection = async (): Promise<boolean> => {
    await connectDB();

    const database = mongoose.connection.db;

    if (!database) {
        throw new Error('No se pudo obtener la conexión a MongoDB');
    }

    await database.admin().ping();

    return true;
};