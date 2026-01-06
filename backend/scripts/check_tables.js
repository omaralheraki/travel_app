const mysql = require('mysql2/promise');
require('dotenv').config();

(async () => {
    const { DB_HOST = 'localhost', DB_USER = 'root', DB_PASSWORD = '', DB_NAME = 'travelmate_db' } = process.env;
    try {
        const conn = await mysql.createConnection({ host: DB_HOST, user: DB_USER, password: DB_PASSWORD, database: DB_NAME });
        const [rows] = await conn.query('SHOW TABLES');
        console.log('Tables in', DB_NAME + ':');
        rows.forEach(r => console.log(Object.values(r)[0]));
        await conn.end();
    } catch (err) {
        console.error('Failed to list tables:', err.message);
        process.exit(1);
    }
})();
