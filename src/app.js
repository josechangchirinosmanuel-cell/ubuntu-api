/**
 * @module app
 * @description Punto de entrada de la aplicación Express
 * Ubuntu Jóvenes Voluntarios del Perú - API
 */

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const swaggerUi = require('swagger-ui-express');

const config = require('./config/env');
const swaggerSpec = require('./config/swagger');
const { testConnection } = require('./config/database');
const routes = require('./routes');
const { notFound, globalErrorHandler } = require('./middlewares/errorHandler');

const app = express();

// ========================
// Middlewares globales
// ========================
app.use(helmet());
app.use(cors({
  origin: config.frontendUrl,
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));
app.use(morgan(config.isDev ? 'dev' : 'combined'));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// ========================
// Documentación Swagger
// ========================
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, {
  customCss: '.swagger-ui .topbar { display: none }',
  customSiteTitle: 'Ubuntu API - Documentación',
}));

// ========================
// Rutas de la API
// ========================
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: '🎓 Ubuntu Jóvenes Voluntarios del Perú - API v1.0',
    docs: `http://localhost:${config.port}/api-docs`,
  });
});

app.use('/api', routes);

// ========================
// Manejo de errores
// ========================
app.use(notFound);
app.use(globalErrorHandler);

// ========================
// Iniciar servidor
// ========================
const startServer = async () => {
  // Verificar conexión a la base de datos
  const dbConnected = await testConnection();

  if (!dbConnected) {
    console.error('❌ No se pudo conectar a la base de datos. Verifica la configuración.');
    console.error('   Revisa las variables DB_* en tu archivo .env');
    process.exit(1);
  }

  app.listen(config.port, () => {
    console.log('');
    console.log('🎓 ======================================');
    console.log('   Ubuntu Jóvenes Voluntarios del Perú');
    console.log('   API Server');
    console.log('🎓 ======================================');
    console.log(`   🌐 Server:  http://localhost:${config.port}`);
    console.log(`   📚 Swagger: http://localhost:${config.port}/api-docs`);
    console.log(`   🔧 Entorno: ${config.nodeEnv}`);
    console.log('🎓 ======================================');
    console.log('');
  });
};

startServer();

module.exports = app;
