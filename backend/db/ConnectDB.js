const mysql = require("mysql2/promise");

const ConnectDB = async () => {
  const pool = await mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE, // must be crud_db
    waitForConnections: true,
    connectionLimit: 2000,
  });

  console.log(`✅ Connected to ${process.env.DB_DATABASE}`);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS ${process.env.DB_TABLENAME} (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(50) NOT NULL,
      email VARCHAR(100) UNIQUE NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);

  console.log("✅ Table ready");

  return pool;
};

module.exports = ConnectDB;