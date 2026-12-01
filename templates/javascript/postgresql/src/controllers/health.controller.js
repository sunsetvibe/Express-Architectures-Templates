import { checkDatabaseConnection } from '../models/health.model.js';

export const getHealth = async (req, res, next) => {
    try {
        await checkDatabaseConnection();

        res.status(200).json({
            status: 'ok',
            database: 'connected',
        });
    } catch (error) {
        next(error);
    }
};