/**
 * @module services/emailService
 * @description Servicio de envío de emails (deshabilitado por ahora)
 * Configurar variables SMTP en .env para habilitar
 */

const config = require('../config/env');

/**
 * Enviar email de recuperación de contraseña
 * @param {string} to - Email del destinatario
 * @param {string} name - Nombre del usuario
 * @param {string} token - Token de recuperación
 */
const sendPasswordResetEmail = async (to, name, token) => {
  if (!config.email.enabled) {
    console.log('📧 Email deshabilitado. Token de recuperación:', token);
    console.log(`   Para: ${to} (${name})`);
    console.log(`   URL: ${config.frontendUrl}/reset-password?token=${token}`);
    return;
  }

  // TODO: Implementar envío real con Nodemailer cuando se configure SMTP
  // const nodemailer = require('nodemailer');
  // const transporter = nodemailer.createTransport({
  //   host: config.email.host,
  //   port: config.email.port,
  //   secure: false,
  //   auth: {
  //     user: config.email.user,
  //     pass: config.email.pass,
  //   },
  // });
  //
  // await transporter.sendMail({
  //   from: `"Ubuntu Educación" <${config.email.user}>`,
  //   to,
  //   subject: 'Restablecer tu contraseña - Ubuntu',
  //   html: `
  //     <h2>Hola ${name},</h2>
  //     <p>Has solicitado restablecer tu contraseña.</p>
  //     <a href="${config.frontendUrl}/reset-password?token=${token}">
  //       Haz clic aquí para restablecer tu contraseña
  //     </a>
  //     <p>Este enlace expira en 1 hora.</p>
  //   `,
  // });
};

module.exports = {
  sendPasswordResetEmail,
};
