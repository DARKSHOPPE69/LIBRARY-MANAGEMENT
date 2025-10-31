const { Pool } = require('pg');

const pool = new Pool({
  user: 'postgres',        // your PostgreSQL username
  host: 'localhost',
  database: 'library_db',  // database name
  password: 'Vishwaarya1@', // your PostgreSQL password
  port: 5432
});

module.exports = pool;
