const nodemailer = require('nodemailer');
const path = require('path');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'josechangchirinos.manuel@gmail.com',
    pass: 'badq ntna qlbg xhtp'
  }
});

/**
 * Enviar código de verificación
 */
const sendResetCode = async (to, code, name) => {
  const logoPath = path.join(__dirname, '../../../ubuntu-web/src/assets/Logo.png');
  
  const mailOptions = {
    from: '"Ubuntu Jóvenes Voluntarios" <josechangchirinos.manuel@gmail.com>',
    to,
    subject: '🔐 Tu código de recuperación - Ubuntu',
    html: `
      <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: auto; border: 1px solid #e2e8f0; border-radius: 16px; overflow: hidden; color: #1e293b;">
        <div style="background-color: #f8fafc; padding: 40px; text-align: center;">
          <img src="cid:logo" alt="Ubuntu Logo" style="width: 150px; margin-bottom: 20px;">
          <h1 style="font-size: 24px; font-weight: 800; color: #0f172a; margin: 0;">Recuperación de Contraseña</h1>
        </div>
        
        <div style="padding: 40px; background-color: #ffffff;">
          <p style="font-size: 16px; line-height: 1.6;">Hola <strong>${name}</strong>,</p>
          <p style="font-size: 16px; line-height: 1.6;">Hemos recibido una solicitud para restablecer tu contraseña en el portal de Ubuntu. Utiliza el siguiente código de 4 dígitos para continuar:</p>
          
          <div style="background-color: #f1f5f9; padding: 20px; border-radius: 12px; text-align: center; margin: 30px 0;">
            <span style="font-size: 48px; font-weight: 900; letter-spacing: 15px; color: #3b82f6;">${code}</span>
          </div>
          
          <p style="font-size: 14px; color: #64748b; text-align: center;">Este código expira en <strong>2 minutos</strong>.</p>
          
          <hr style="border: 0; border-top: 1px solid #e2e8f0; margin: 30px 0;">
          
          <p style="font-size: 14px; color: #94a3b8; text-align: center;">Si no solicitaste este cambio, puedes ignorar este correo de forma segura.</p>
        </div>
        
        <div style="background-color: #0f172a; color: #ffffff; padding: 20px; text-align: center; font-size: 12px;">
          © ${new Date().getFullYear()} Ubuntu Jóvenes Voluntarios del Perú <br>
          Transformando la educación juntos.
        </div>
      </div>
    `,
    attachments: [{
      filename: 'Logo.png',
      path: logoPath,
      cid: 'logo'
    }]
  };

  return transporter.sendMail(mailOptions);
};

/**
 * Enviar confirmación de cambio exitoso
 */
const sendSuccessReset = async (to, name) => {
  const logoPath = path.join(__dirname, '../../../ubuntu-web/src/assets/Logo.png');
  const now = new Date();
  const dateStr = now.toLocaleDateString('es-PE', { day: '2-digit', month: 'long', year: 'numeric' });
  const timeStr = now.toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit' });

  const mailOptions = {
    from: '"Ubuntu Jóvenes Voluntarios" <josechangchirinos.manuel@gmail.com>',
    to,
    subject: '✅ Cambio de Contraseña Exitoso - Ubuntu',
    html: `
      <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: auto; border: 1px solid #e2e8f0; border-radius: 16px; overflow: hidden; color: #1e293b;">
        <div style="background-color: #f8fafc; padding: 40px; text-align: center;">
          <img src="cid:logo" alt="Ubuntu Logo" style="width: 150px; margin-bottom: 20px;">
          <h1 style="font-size: 24px; font-weight: 800; color: #22c55e; margin: 0;">¡Contraseña Actualizada!</h1>
        </div>
        
        <div style="padding: 40px; background-color: #ffffff;">
          <p style="font-size: 16px; line-height: 1.6;">Hola <strong>${name}</strong>,</p>
          <p style="font-size: 16px; line-height: 1.6;">Te informamos que el cambio de tu contraseña se ha realizado correctamente.</p>
          
          <div style="background-color: #f0fdf4; padding: 20px; border-radius: 12px; margin: 30px 0; border: 1px solid #bcf0da;">
            <p style="margin: 5px 0; font-size: 14px;"><strong>Fecha:</strong> ${dateStr}</p>
            <p style="margin: 5px 0; font-size: 14px;"><strong>Hora:</strong> ${timeStr}</p>
            <p style="margin: 5px 0; font-size: 14px;"><strong>Usuario:</strong> ${to}</p>
          </div>
          
          <p style="font-size: 16px; line-height: 1.6;">Ya puedes ingresar a tu cuenta con tu nueva contraseña.</p>
          
          <div style="text-align: center; margin-top: 30px;">
            <a href="https://ubuntu.edu.pe/login" style="background-color: #3b82f6; color: #ffffff; padding: 14px 28px; text-decoration: none; border-radius: 12px; font-weight: 800; display: inline-block;">Ir al Portal</a>
          </div>
        </div>
      </div>
    `,
    attachments: [{
      filename: 'Logo.png',
      path: logoPath,
      cid: 'logo'
    }]
  };

  return transporter.sendMail(mailOptions);
};

module.exports = {
  sendResetCode,
  sendSuccessReset
};
