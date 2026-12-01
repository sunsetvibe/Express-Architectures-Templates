import pool from '../config/db.js';

export const checkDatabaseConnection = async (): Promise<boolean> => {
    const result = await pool.query<{ connected: number }>(
        'SELECT 1 AS connected'
    );

    return result.rows[0]?.connected === 1;
};