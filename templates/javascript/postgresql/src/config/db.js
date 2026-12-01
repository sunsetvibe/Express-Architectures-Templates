import 'dotenv/config';
import pg from 'pg';

const { Pool } = pg;

const pool = new Pool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: Number(process.env.DB_PORT) || 5432,
    max: 5,
    ssl: process.env.DB_CA
        ? { ca: process.env.DB_CA.replace(/\\n/g, '\n') }
        : undefined,
});

export default pool;