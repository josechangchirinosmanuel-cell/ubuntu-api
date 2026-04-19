/**
 * @module middlewares/validator
 * @description Validaciones de request body con express-validator
 */

const { body, validationResult } = require('express-validator');
const { errorResponse } = require('../utils/helpers');

/**
 * Middleware para manejar errores de validación
 */
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json(
      errorResponse('Error de validación', errors.array().map((e) => ({ field: e.path, message: e.msg })))
    );
  }
  next();
};

/**
 * Validación para registro de usuario
 */
const registerValidation = [
  body('email')
    .isEmail()
    .withMessage('Ingresa un email válido')
    .normalizeEmail(),
  body('password')
    .isLength({ min: 6 })
    .withMessage('La contraseña debe tener al menos 6 caracteres'),
  body('first_name')
    .trim()
    .notEmpty()
    .withMessage('El nombre es obligatorio')
    .isLength({ max: 100 })
    .withMessage('El nombre no puede exceder 100 caracteres'),
  body('last_name')
    .trim()
    .notEmpty()
    .withMessage('El apellido es obligatorio')
    .isLength({ max: 100 })
    .withMessage('El apellido no puede exceder 100 caracteres'),
  body('role')
    .isIn(['student', 'teacher'])
    .withMessage('El rol debe ser "student" o "teacher"'),
  body('dni')
    .optional()
    .trim()
    .isLength({ max: 20 })
    .withMessage('El DNI no puede exceder 20 caracteres'),
  body('phone')
    .optional()
    .trim()
    .isLength({ max: 20 })
    .withMessage('El teléfono no puede exceder 20 caracteres'),
  handleValidationErrors,
];

/**
 * Validación para login
 */
const loginValidation = [
  body('email')
    .isEmail()
    .withMessage('Ingresa un email válido')
    .normalizeEmail(),
  body('password')
    .notEmpty()
    .withMessage('La contraseña es obligatoria'),
  handleValidationErrors,
];

/**
 * Validación para forgot password
 */
const forgotPasswordValidation = [
  body('email')
    .isEmail()
    .withMessage('Ingresa un email válido')
    .normalizeEmail(),
  handleValidationErrors,
];

/**
 * Validación para reset password
 */
const resetPasswordValidation = [
  body('token')
    .notEmpty()
    .withMessage('El token es obligatorio'),
  body('new_password')
    .isLength({ min: 6 })
    .withMessage('La nueva contraseña debe tener al menos 6 caracteres'),
  handleValidationErrors,
];

module.exports = {
  registerValidation,
  loginValidation,
  forgotPasswordValidation,
  resetPasswordValidation,
};
