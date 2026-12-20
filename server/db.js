const oracledb = require('oracledb');
const path = require('path');
const fs = require('fs');

// Load .env files in priority order: server/.env -> root/.env
// (.env.example is a template only and is never loaded as real configuration)
const envCandidates = [
  path.resolve(__dirname, '.env'),
  path.resolve(__dirname, '../.env'),
];
for (const envPath of envCandidates) {
  if (fs.existsSync(envPath)) {
    require('dotenv').config({ path: envPath });
  }
}

oracledb.outFormat = oracledb.OUT_FORMAT_OBJECT;
oracledb.autoCommit = true;

// Credentials must come from server/.env (copy server/.env.example to server/.env)
const dbUser = process.env.DB_USER || process.env.ORACLE_USER;
const dbPassword = process.env.DB_PASSWORD || process.env.ORACLE_PASSWORD;
const dbHost = process.env.DB_HOST || 'localhost';
const dbPort = process.env.DB_PORT || '1521';
const dbService = process.env.DB_SERVICE || 'XEPDB1';

if (!dbUser || !dbPassword) {
  console.warn('⚠️  DB_USER / DB_PASSWORD are not set. Copy server/.env.example to server/.env and fill in your Oracle credentials.');
}

const connectString =
  process.env.ORACLE_CONNECT_STRING ||
  process.env.DB_CONNECT_STRING ||
  `${dbHost}:${dbPort}/${dbService}`;

const dbConfig = {
  user: dbUser,
  password: dbPassword,
  connectString: connectString,
};

console.log(`🔌 Oracle Target: ${dbConfig.user}@${dbConfig.connectString}`);

let poolPromise = null;

async function getPool() {
  if (!poolPromise) {
    poolPromise = oracledb
      .createPool({
        user: dbConfig.user,
        password: dbConfig.password,
        connectString: dbConfig.connectString,
        poolMin: 1,
        poolMax: 4,
        poolIncrement: 1,
        poolTimeout: 60,
        queueMax: 200,
        queueTimeout: 15000,
        connectTimeout: 8,
      })
      .catch((err) => {
        poolPromise = null;
        throw err;
      });
  }
  return poolPromise;
}

async function executeQuery(sql, binds = [], options = {}) {
  let connection;
  try {
    const pool = await getPool();
    connection = await pool.getConnection();
    const result = await connection.execute(sql, binds, options);
    return result;
  } catch (err) {
    console.error('[Oracle DB Error]:', err.message);
    throw err;
  } finally {
    if (connection) {
      try {
        await connection.close();
      } catch (err) {
        console.error('[Oracle DB Close Error]:', err.message);
      }
    }
  }
}

async function testConnection() {
  try {
    const result = await executeQuery('SELECT SYSDATE FROM DUAL');
    console.log('✅ Oracle Database Connected successfully at:', result.rows[0].SYSDATE);
    return true;
  } catch (err) {
    console.warn(`⚠️ Oracle Database Connection failed (${dbConfig.user}@${dbConfig.connectString}):`, err.message);
    return false;
  }
}

module.exports = {
  dbConfig,
  executeQuery,
  testConnection,
};
