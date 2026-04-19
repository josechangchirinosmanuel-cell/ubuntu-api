/**
 * @module utils/helpers
 * @description Funciones utilitarias del sistema
 */

const crypto = require('crypto');

/**
 * Generar un token aleatorio seguro
 * @param {number} length - Longitud del token en bytes (default: 32)
 * @returns {string} Token hexadecimal
 */
const generateToken = (length = 32) => {
  return crypto.randomBytes(length).toString('hex');
};

/**
 * Formatear respuesta exitosa
 * @param {string} message - Mensaje de éxito
 * @param {Object} data - Datos a enviar
 * @returns {Object} Respuesta formateada
 */
const successResponse = (message, data = null) => {
  const response = { success: true, message };
  if (data !== null) response.data = data;
  return response;
};

/**
 * Formatear respuesta de error
 * @param {string} message - Mensaje de error
 * @param {Array} errors - Lista de errores detallados
 * @returns {Object} Respuesta formateada
 */
const errorResponse = (message, errors = null) => {
  const response = { success: false, message };
  if (errors !== null) response.errors = errors;
  return response;
};

/**
 * Calcular fecha de expiración
 * @param {number} hours - Horas desde ahora
 * @returns {Date} Fecha de expiración
 */
const getExpirationDate = (hours = 1) => {
  const date = new Date();
  date.setHours(date.getHours() + hours);
  return date;
};

module.exports = {
  generateToken,
  successResponse,
  errorResponse,
  getExpirationDate,
};
