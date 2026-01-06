const mysql = require('mysql2/promise');
require('dotenv').config();

(async () => {
    const {
        DB_HOST = 'localhost',
        DB_USER = 'root',
        DB_PASSWORD = '',
        DB_NAME = 'travelmate_db'
    } = process.env;

    try {
        const connection = await mysql.createConnection({
            host: DB_HOST,
            user: DB_USER,
            password: DB_PASSWORD
        });

        await connection.query(`CREATE DATABASE IF NOT EXISTS \`${DB_NAME}\``);
        console.log(`✅ Database created or already exists: ${DB_NAME}`);
        await connection.end();
    } catch (err) {
        console.error('❌ Failed to create database:', err.message);
        process.exit(1);
    }
})();
