import pool from '../config/db.js';

export const checkDatabaseConnection = async () => {
    const result = await pool.query('SELECT 1 AS connected');
    return result.rows[0]?.connected === 1;
};