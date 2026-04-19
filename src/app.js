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

const allowedOrigins = [
  config.frontendUrl,
  'https://ubuntu-web-lime.vercel.app',
  'http://localhost:5173',
  'http://localhost:5174'
].filter(Boolean);

app.use(cors({
  origin: function(origin, callback) {
    // Allow requests with no origin (mobile apps, curl, etc.)
    if (!origin) return callback(null, true);
    if (allowedOrigins.indexOf(origin) !== -1) {
      return callback(null, true);
    }
    return callback(null, true); // Allow all for now in development
  },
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

// Solo iniciar el servidor si NO estamos en Vercel (entorno serverless)
if (!process.env.VERCEL) {
  startServer();
}

module.exports = app;
