/**
 * @module services/authService
 * @description Servicio de autenticación - Lógica de negocio
 */

const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../config/database');
const config = require('../config/env');
const { generateToken, getExpirationDate } = require('../utils/helpers');

const SALT_ROUNDS = 10;

/**
 * Registrar un nuevo usuario
 * @param {Object} userData - Datos del usuario
 * @returns {Object} Usuario creado (sin password_hash)
 */
const register = async ({ email, password, first_name, last_name, role, dni, phone, birth_date, course_id }) => {
  const table = role === 'teacher' ? 'docentes' : 'estudiantes';
  
  // Verificar si el email ya existe en AMBAS tablas (para evitar duplicados entre roles)
  const existingEst = await db.query('SELECT id FROM estudiantes WHERE email = $1', [email.toLowerCase()]);
  const existingDoc = await db.query('SELECT id FROM docentes WHERE email = $1', [email.toLowerCase()]);

  if (existingEst.rows.length > 0 || existingDoc.rows.length > 0) {
    throw { status: 409, message: 'El email ya está registrado' };
  }

  // Si es docente, validar que el curso exista
  if (role === 'teacher') {
    if (!course_id) {
      throw { status: 400, message: 'El docente debe seleccionar un curso' };
    }
    const courseCheck = await db.query('SELECT id FROM courses WHERE id = $1', [course_id]);
    if (courseCheck.rows.length === 0) {
      throw { status: 400, message: 'El curso seleccionado no existe' };
    }
  }

  // Hashear la contraseña
  const password_hash = await bcrypt.hash(password, SALT_ROUNDS);

  // Generar un UUID para el nuevo usuario (evitamos errores de constraint si el DB no tiene default)
  const userId = crypto.randomUUID ? crypto.randomUUID() : require('crypto').randomBytes(16).toString('hex');

  // Insertar directamente en la tabla del rol
  const query = role === 'teacher' 
    ? `INSERT INTO docentes (id, email, password_hash, role, first_name, last_name, dni, phone, birth_date, course_id, status)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, 1)
       RETURNING id, email, role, first_name, last_name, dni, phone, birth_date, course_id, status, created_at`
    : `INSERT INTO estudiantes (id, email, password_hash, role, first_name, last_name, dni, phone, birth_date, status)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, 1)
       RETURNING id, email, role, first_name, last_name, dni, phone, birth_date, status, created_at`;

  const params = role === 'teacher'
    ? [userId, email.toLowerCase(), password_hash, role, first_name, last_name, dni || null, phone || null, birth_date || null, course_id]
    : [userId, email.toLowerCase(), password_hash, role, first_name, last_name, dni || null, phone || null, birth_date || null];

  const result = await db.query(query, params);
  return result.rows[0];
};

/**
 * Listar todos los cursos disponibles
 */
const getCourses = async () => {
  const result = await db.query(
    'SELECT id, name, icon, color, image_url FROM courses ORDER BY name ASC'
  );
  return result.rows;
};

/**
 * Iniciar sesión
 */
const login = async (email, password, requiredRole) => {
  const table = requiredRole === 'teacher' ? 'docentes' : 'estudiantes';

  // Buscar usuario en la tabla específica
  let result;
  if (requiredRole === 'teacher') {
    result = await db.query(
      `SELECT d.*, c.name as course_name 
       FROM docentes d 
       LEFT JOIN courses c ON c.id = d.course_id 
       WHERE d.email = $1`,
      [email.toLowerCase()]
    );
  } else {
    result = await db.query(
      `SELECT * FROM estudiantes WHERE email = $1`,
      [email.toLowerCase()]
    );
  }

  if (result.rows.length === 0) {
    throw { status: 401, message: 'Credenciales inválidas' };
  }

  const user = result.rows[0];

  // Verificar si la cuenta está activa
  if (user.status !== 1) {
    throw { status: 403, message: 'Su cuenta fue desactivada. Consulte a soporte.' };
  }

  // Verificar contraseña
  const isPasswordValid = await bcrypt.compare(password, user.password_hash);

  if (!isPasswordValid) {
    throw { status: 401, message: 'Credenciales inválidas' };
  }

  // Actualizar último login
  await db.query(`UPDATE ${table} SET last_login_at = NOW() WHERE id = $1`, [user.id]);

  // Generar JWT
  const token = jwt.sign(
    { userId: user.id, email: user.email, role: user.role },
    config.jwt.secret,
    { expiresIn: config.jwt.expiresIn }
  );

  const { password_hash, ...userWithoutPassword } = user;
  return { user: userWithoutPassword, token };
};

/**
 * Solicitar recuperación de contraseña
 * @param {string} email - Email del usuario
 * @returns {Object} { token, user } (token para testing, en producción se envía por email)
 */
const forgotPassword = async (email) => {
  // Buscar usuario en AMBAS tablas para saber a quién resetear
  let user = null;
  let role = null;

  const estRes = await db.query('SELECT id, email, first_name FROM estudiantes WHERE email = $1 AND status = 1', [email.toLowerCase()]);
  if (estRes.rows.length > 0) {
    user = estRes.rows[0];
    role = 'student';
  } else {
    const docRes = await db.query('SELECT id, email, first_name FROM docentes WHERE email = $1 AND status = 1', [email.toLowerCase()]);
    if (docRes.rows.length > 0) {
      user = docRes.rows[0];
      role = 'teacher';
    }
  }

  if (!user) {
    return { message: 'Si el email existe, recibirás instrucciones para restablecer tu contraseña.' };
  }

  // Invalidar tokens anteriores
  await db.query(
    'UPDATE password_reset_tokens SET used = true WHERE user_id = $1 AND used = false',
    [user.id]
  );

  // Generar nuevo token
  const token = generateToken();
  const expiresAt = getExpirationDate(1);

  await db.query(
    'INSERT INTO password_reset_tokens (user_id, user_role, token, expires_at) VALUES ($1, $2, $3, $4)',
    [user.id, role, token, expiresAt]
  );

  // TODO: Enviar email cuando se configure el servicio de email
  // await emailService.sendPasswordResetEmail(user.email, user.first_name, token);

  console.log(`🔑 Token de recuperación generado para ${email}: ${token}`);

  return {
    message: 'Si el email existe, recibirás instrucciones para restablecer tu contraseña.',
    // En desarrollo mostramos el token, en producción se envía por email
    ...(config.isDev && { resetToken: token }),
  };
};

/**
 * Restablecer contraseña con token
 * @param {string} token - Token de recuperación
 * @param {string} newPassword - Nueva contraseña
 * @returns {Object} Resultado
 */
const resetPassword = async (token, newPassword) => {
  const result = await db.query(
    `SELECT * FROM password_reset_tokens 
     WHERE token = $1 AND used = false AND expires_at > NOW()`,
    [token]
  );

  if (result.rows.length === 0) {
    throw { status: 400, message: 'Token inválido o expirado' };
  }

  const resetToken = result.rows[0];
  const table = resetToken.user_role === 'teacher' ? 'docentes' : 'estudiantes';

  // Hashear nueva contraseña
  const password_hash = await bcrypt.hash(newPassword, SALT_ROUNDS);

  // Actualizar contraseña en la tabla correcta
  await db.query(`UPDATE ${table} SET password_hash = $1 WHERE id = $2`, [
    password_hash,
    resetToken.user_id,
  ]);

  // Marcar token como usado
  await db.query('UPDATE password_reset_tokens SET used = true WHERE id = $1', [resetToken.id]);

  return { message: 'Contraseña restablecida exitosamente' };
};

/**
 * Obtener perfil del usuario por ID
 * @param {string} userId - UUID del usuario
 * @returns {Object} Datos del usuario
 */
const getProfile = async (userId) => {
  // Intentamos con estudiantes primero
  let result = await db.query('SELECT * FROM estudiantes WHERE id = $1', [userId]);
  
  if (result.rows.length === 0) {
    // Si no es estudiante, buscamos en docentes con el nombre del curso
    result = await db.query(`
      SELECT d.*, c.name as course_name 
      FROM docentes d 
      LEFT JOIN courses c ON c.id = d.course_id 
      WHERE d.id = $1
    `, [userId]);
  }

  if (result.rows.length === 0) {
    throw { status: 404, message: 'Usuario no encontrado' };
  }

  const user = result.rows[0];
  const { password_hash, ...userWithoutPassword } = user;
  return userWithoutPassword;
};

module.exports = {
  register,
  login,
  forgotPassword,
  resetPassword,
  getProfile,
  getCourses,
};
