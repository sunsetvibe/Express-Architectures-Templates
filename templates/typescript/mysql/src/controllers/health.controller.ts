import type { RequestHandler } from 'express';
import { checkDatabaseConnection } from '../models/health.model.js';

export const getHealth: RequestHandler = async (req, res, next) => {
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