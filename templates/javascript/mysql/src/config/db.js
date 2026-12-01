import 'dotenv/config';
import mysql from 'mysql2/promise';

const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: Number(process.env.DB_PORT) || 3306,
    waitForConnections: true,
    connectionLimit: 5,
    decimalNumbers: true,
    ssl: process.env.DB_CA
        ? { ca: process.env.DB_CA.replace(/\\n/g, '\n') }
        : undefined,
});

export default pool;