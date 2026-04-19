const db = require('../config/database');
const bcrypt = require('bcryptjs');
const { sendResetCode, sendSuccessReset } = require('../services/mailer');

/**
 * Validar fortaleza de la contraseña
 * 8+ car, 1 Mayus, 1 Minus, 1 Num, 1 Especial
 */
const validatePasswordStrength = (password) => {
  const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/;
  return regex.test(password);
};

/**
 * Solicitar recuperación de contraseña
 */
const requestReset = async (req, res) => {
  const { email } = req.body;

  try {
    // 1. Buscar en ambas tablas
    let user = null;
    let role = '';

    const studentRes = await db.query('SELECT id, first_name as nombre, status FROM estudiantes WHERE email = $1', [email]);
    if (studentRes.rows.length > 0) {
      user = studentRes.rows[0];
      role = 'student';
    } else {
      const teacherRes = await db.query('SELECT id, first_name as nombre, status FROM docentes WHERE email = $1', [email]);
      if (teacherRes.rows.length > 0) {
        user = teacherRes.rows[0];
        role = 'teacher';
      }
    }

    // 2. Validar existencia y estado
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'El correo electrónico no está registrado en nuestro sistema.'
      });
    }

    if (user.status !== 1) {
      return res.status(403).json({
        success: false,
        message: 'Esta cuenta ha sido desactivada. Por favor, contacta a soporte para más información.'
      });
    }

    // 3. Generar código de 4 dígitos
    const code = Math.floor(1000 + Math.random() * 9000).toString();
    const expiresAt = new Date(Date.now() + 2 * 60 * 1000); // 2 minutos

    // 4. Guardar en BD
    await db.query(
      'INSERT INTO password_reset_tokens (email, role, code, expires_at) VALUES ($1, $2, $3, $4)',
      [email, role, code, expiresAt]
    );

    // 5. Enviar Correo
    await sendResetCode(email, code, user.nombre);

    res.json({
      success: true,
      message: 'Código de verificación enviado exitosamente a tu correo.'
    });

  } catch (error) {
    console.error('Error in requestReset:', error);
    res.status(500).json({ success: false, message: 'Error interno al procesar la solicitud.' });
  }
};

/**
 * Verificar código
 */
const verifyResetCode = async (req, res) => {
  const { email, code } = req.body;

  try {
    const result = await db.query(
      'SELECT * FROM password_reset_tokens WHERE email = $1 AND code = $2 AND used = FALSE AND expires_at > NOW() ORDER BY created_at DESC LIMIT 1',
      [email, code]
    );

    if (result.rows.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'El código es inválido o ha expirado. Por favor, solicita uno nuevo.'
      });
    }

    res.json({
      success: true,
      message: 'Código verificado correctamente.'
    });

  } catch (error) {
    res.status(500).json({ success: false, message: 'Error al verificar el código.' });
  }
};

/**
 * Restablecer contraseña final
 */
const resetPassword = async (req, res) => {
  const { email, code, password } = req.body;

  try {
    // 1. Validar código nuevamente
    const tokenRes = await db.query(
      'SELECT * FROM password_reset_tokens WHERE email = $1 AND code = $2 AND used = FALSE AND expires_at > NOW() ORDER BY created_at DESC LIMIT 1',
      [email, code]
    );

    if (tokenRes.rows.length === 0) {
      return res.status(400).json({ success: false, message: 'Sesión de recuperación expirada o inválida.' });
    }

    const { role } = tokenRes.rows[0];

    // 2. Validar fortaleza de contraseña
    if (!validatePasswordStrength(password)) {
      return res.status(400).json({ 
        success: false, 
        message: 'La contraseña no cumple con los requisitos mínimos de seguridad.' 
      });
    }

    // 3. Hashear y actualizar
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    const table = role === 'student' ? 'estudiantes' : 'docentes';

    await db.query(`UPDATE ${table} SET password_hash = $1, updated_at = NOW() WHERE email = $2`, [hashedPassword, email]);

    // 4. Marcar código como usado
    await db.query('UPDATE password_reset_tokens SET used = TRUE WHERE id = $1', [tokenRes.rows[0].id]);

    // 5. Obtener nombre para el correo de éxito
    const userRes = await db.query(`SELECT first_name as nombre FROM ${table} WHERE email = $1`, [email]);
    await sendSuccessReset(email, userRes.rows[0].nombre);

    res.json({
      success: true,
      message: 'Tu contraseña ha sido actualizada exitosamente.'
    });

  } catch (error) {
    console.error('Error in resetPassword:', error);
    res.status(500).json({ success: false, message: 'Error al restablecer la contraseña.' });
  }
};

module.exports = {
  requestReset,
  verifyResetCode,
  resetPassword
};
