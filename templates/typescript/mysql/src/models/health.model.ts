import type { RowDataPacket } from 'mysql2/promise';
import pool from '../config/db.js';

export const checkDatabaseConnection = async (): Promise<boolean> => {
    const [rows] = await pool.query<RowDataPacket[]>(
        'SELECT 1 AS connected'
    );

    return rows[0]?.connected === 1;
};