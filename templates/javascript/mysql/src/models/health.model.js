import pool from '../config/db.js';

export const checkDatabaseConnection = async () => {
    const [rows] = await pool.query('SELECT 1 AS connected');
    return rows[0].connected === 1;
};