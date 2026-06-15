const { Pool } = require('pg');

const pool = new Pool({
  user: 'chanomkaw',
  host: 'localhost',
  database: 'library_platform',
  password: 'Kk230846@',
  port: 5433,
});

module.exports = pool;