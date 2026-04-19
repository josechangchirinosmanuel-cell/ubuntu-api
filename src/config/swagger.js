/**
 * @module config/swagger
 * @description Configuración de Swagger/OpenAPI para documentación de la API
 */

const swaggerJsdoc = require('swagger-jsdoc');
const config = require('./env');

const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Ubuntu Jóvenes Voluntarios del Perú - API',
      version: '1.0.0',
      description: 'API REST para el sistema educativo Ubuntu. Gestión de autenticación, usuarios y más.',
      contact: {
        name: 'Ubuntu Dev Team',
        email: 'dev@ubuntu.edu.pe',
      },
    },
    servers: [
      {
        url: `http://localhost:${config.port}`,
        description: 'Servidor de desarrollo',
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
          description: 'Ingresa tu token JWT',
        },
      },
      schemas: {
        User: {
          type: 'object',
          properties: {
            id: { type: 'string', format: 'uuid', example: '550e8400-e29b-41d4-a716-446655440000' },
            email: { type: 'string', format: 'email', example: 'estudiante@ubuntu.edu.pe' },
            role: { type: 'string', enum: ['student', 'teacher'], example: 'student' },
            first_name: { type: 'string', example: 'Juan' },
            last_name: { type: 'string', example: 'Pérez' },
            dni: { type: 'string', example: '12345678' },
            phone: { type: 'string', example: '987654321' },
            avatar_url: { type: 'string', nullable: true },
            is_active: { type: 'boolean', example: true },
            created_at: { type: 'string', format: 'date-time' },
          },
        },
        LoginRequest: {
          type: 'object',
          required: ['email', 'password'],
          properties: {
            email: { type: 'string', format: 'email', example: 'estudiante@ubuntu.edu.pe' },
            password: { type: 'string', minLength: 6, example: 'MiContraseña123' },
          },
        },
        RegisterRequest: {
          type: 'object',
          required: ['email', 'password', 'first_name', 'last_name', 'role'],
          properties: {
            email: { type: 'string', format: 'email', example: 'nuevo@ubuntu.edu.pe' },
            password: { type: 'string', minLength: 6, example: 'MiContraseña123' },
            first_name: { type: 'string', example: 'María' },
            last_name: { type: 'string', example: 'González' },
            role: { type: 'string', enum: ['student', 'teacher'], example: 'student' },
            dni: { type: 'string', example: '87654321' },
            phone: { type: 'string', example: '912345678' },
          },
        },
        ForgotPasswordRequest: {
          type: 'object',
          required: ['email'],
          properties: {
            email: { type: 'string', format: 'email', example: 'usuario@ubuntu.edu.pe' },
          },
        },
        ResetPasswordRequest: {
          type: 'object',
          required: ['token', 'new_password'],
          properties: {
            token: { type: 'string', example: 'abc123def456...' },
            new_password: { type: 'string', minLength: 6, example: 'NuevaContraseña456' },
          },
        },
        SuccessResponse: {
          type: 'object',
          properties: {
            success: { type: 'boolean', example: true },
            message: { type: 'string' },
            data: { type: 'object' },
          },
        },
        ErrorResponse: {
          type: 'object',
          properties: {
            success: { type: 'boolean', example: false },
            message: { type: 'string' },
            errors: { type: 'array', items: { type: 'object' } },
          },
        },
      },
    },
    tags: [
      {
        name: 'Auth',
        description: 'Endpoints de autenticación (login, registro, recuperación de contraseña)',
      },
    ],
  },
  apis: ['./src/routes/*.js'],
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);

module.exports = swaggerSpec;
