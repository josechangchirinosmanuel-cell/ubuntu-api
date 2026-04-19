/**
 * @module middlewares/authMiddleware
 * @description Middleware de autenticación JWT
 */

const jwt = require('jsonwebtoken');
const config = require('../config/env');
const { errorResponse } = require('../utils/helpers');

/**
 * Middleware para verificar token JWT
 * Agrega req.user con { userId, email, role }
 */
const authenticate = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json(errorResponse('Token de acceso requerido'));
    }

    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, config.jwt.secret);

    req.user = {
      userId: decoded.userId,
      email: decoded.email,
      role: decoded.role,
    };

    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json(errorResponse('Token expirado, inicia sesión nuevamente'));
    }
    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json(errorResponse('Token inválido'));
    }
    return res.status(500).json(errorResponse('Error de autenticación'));
  }
};

/**
 * Middleware para verificar rol específico
 * @param {...string} roles - Roles permitidos ('student', 'teacher')
 */
const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json(errorResponse('No autenticado'));
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json(errorResponse('No tienes permisos para acceder a este recurso'));
    }

    next();
  };
};

module.exports = {
  authenticate,
  authorize,
};
