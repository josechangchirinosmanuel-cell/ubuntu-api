/**
 * @module controllers/authController
 * @description Controlador de autenticación - Maneja las peticiones HTTP
 */

const authService = require('../services/authService');
const { successResponse, errorResponse } = require('../utils/helpers');

/**
 * POST /api/auth/register
 * Registrar un nuevo usuario
 */
const register = async (req, res, next) => {
  try {
    const { email, password, first_name, last_name, role, dni, phone, birth_date, course_id } = req.body;

    const user = await authService.register({
      email, password, first_name, last_name, role,
      dni, phone, birth_date, course_id,
    });

    res.status(201).json(successResponse('Usuario registrado exitosamente', { user }));
  } catch (error) {
    if (error.status) {
      return res.status(error.status).json(errorResponse(error.message));
    }
    next(error);
  }
};

/**
 * POST /api/auth/login
 * Iniciar sesión con validación de rol
 */
const login = async (req, res, next) => {
  try {
    const { email, password, role } = req.body;

    const result = await authService.login(email, password, role);

    res.status(200).json(
      successResponse('Inicio de sesión exitoso', {
        user: result.user,
        token: result.token,
      })
    );
  } catch (error) {
    if (error.status) {
      return res.status(error.status).json(errorResponse(error.message));
    }
    next(error);
  }
};

/**
 * POST /api/auth/forgot-password
 * Solicitar recuperación de contraseña
 */
const forgotPassword = async (req, res, next) => {
  try {
    const { email } = req.body;

    const result = await authService.forgotPassword(email);

    res.status(200).json(successResponse(result.message, result.resetToken ? { resetToken: result.resetToken } : undefined));
  } catch (error) {
    if (error.status) {
      return res.status(error.status).json(errorResponse(error.message));
    }
    next(error);
  }
};

/**
 * POST /api/auth/reset-password
 * Restablecer contraseña con token
 */
const resetPassword = async (req, res, next) => {
  try {
    const { token, new_password } = req.body;

    const result = await authService.resetPassword(token, new_password);

    res.status(200).json(successResponse(result.message));
  } catch (error) {
    if (error.status) {
      return res.status(error.status).json(errorResponse(error.message));
    }
    next(error);
  }
};

/**
 * GET /api/auth/me
 * Obtener perfil del usuario autenticado
 */
const getProfile = async (req, res, next) => {
  try {
    const user = await authService.getProfile(req.user.userId);

    res.status(200).json(successResponse('Perfil obtenido', { user }));
  } catch (error) {
    if (error.status) {
      return res.status(error.status).json(errorResponse(error.message));
    }
    next(error);
  }
};

/**
 * GET /api/auth/courses
 * Listar cursos disponibles (público, sin autenticación)
 */
const getCourses = async (req, res, next) => {
  try {
    const courses = await authService.getCourses();
    res.status(200).json(successResponse('Cursos obtenidos', { courses }));
  } catch (error) {
    next(error);
  }
};

module.exports = {
  register,
  login,
  forgotPassword,
  resetPassword,
  getProfile,
  getCourses,
};
