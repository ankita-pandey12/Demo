import mysql from 'mysql2/promise';

const pool = mysql.createPool({
    host: process.env.MYSQL_HOST || 'localhost',
    user: process.env.MYSQL_USER || 'root',
    password: process.env.MYSQL_PASSWORD || '',
    database: process.env.MYSQL_DATABASE || 'jal_setu',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

export default pool;

export async function initDB() {
    const connection = await mysql.createConnection({
        host: process.env.MYSQL_HOST || 'localhost',
        user: process.env.MYSQL_USER || 'root',
        password: process.env.MYSQL_PASSWORD || '',
    });

    await connection.query(`CREATE DATABASE IF NOT EXISTS jal_setu`);
    await connection.query(`USE jal_setu`);

    await connection.query(`
    CREATE TABLE IF NOT EXISTS farmers (
      id INT AUTO_INCREMENT PRIMARY KEY,
      phone VARCHAR(15) UNIQUE NOT NULL,
      password VARCHAR(255),
      name VARCHAR(100),
      state VARCHAR(50),
      land_size FLOAT,
      crop VARCHAR(50),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);

    console.log("Database and table initialized.");
    await connection.end();
}
