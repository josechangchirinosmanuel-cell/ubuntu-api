/**
 * @module config/database
 * @description Configuración de conexión a PostgreSQL (Supabase)
 */

const { Pool } = require('pg');
const config = require('./env');

const pool = new Pool({
  host: config.db.host,
  port: config.db.port,
  database: config.db.name,
  user: config.db.user,
  password: config.db.password,
  ssl: {
    rejectUnauthorized: false,
  },
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 10000,
});

// Verificar conexión al iniciar
pool.on('connect', () => {
  console.log('📦 Conectado a PostgreSQL (Supabase)');
});

pool.on('error', (err) => {
  console.error('❌ Error en conexión a PostgreSQL:', err.message);
  process.exit(-1);
});

/**
 * Ejecutar una consulta SQL
 * @param {string} text - Consulta SQL
 * @param {Array} params - Parámetros de la consulta
 * @returns {Promise<Object>} Resultado de la consulta
 */
const query = async (text, params) => {
  const start = Date.now();
  const result = await pool.query(text, params);
  const duration = Date.now() - start;
  
  if (config.isDev) {
    console.log('🔍 Query ejecutado', { text: text.substring(0, 80), duration: `${duration}ms`, rows: result.rowCount });
  }
  
  return result;
};

/**
 * Obtener un cliente del pool para transacciones
 * @returns {Promise<Object>} Cliente PostgreSQL
 */
const getClient = async () => {
  const client = await pool.connect();
  return client;
};

/**
 * Verificar la conexión a la base de datos
 * @returns {Promise<boolean>}
 */
const testConnection = async () => {
  try {
    const result = await query('SELECT NOW()');
    console.log('✅ Base de datos conectada:', result.rows[0].now);
    return true;
  } catch (error) {
    console.error('❌ Error al conectar a la base de datos:', error.message);
    return false;
  }
};

module.exports = {
  pool,
  query,
  getClient,
  testConnection,
};
