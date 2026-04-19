/**
 * @module middlewares/errorHandler
 * @description Middleware global de manejo de errores
 */

const config = require('../config/env');
const { errorResponse } = require('../utils/helpers');

/**
 * Middleware para rutas no encontradas (404)
 */
const notFound = (req, res, next) => {
  res.status(404).json(errorResponse(`Ruta no encontrada: ${req.method} ${req.originalUrl}`));
};

/**
 * Middleware global de manejo de errores
 */
const globalErrorHandler = (err, req, res, next) => {
  console.error('❌ Error:', err);

  const statusCode = err.status || err.statusCode || 500;
  const message = err.message || 'Error interno del servidor';

  res.status(statusCode).json({
    success: false,
    message,
    ...(config.isDev && { stack: err.stack }),
  });
};

module.exports = {
  notFound,
  globalErrorHandler,
};
