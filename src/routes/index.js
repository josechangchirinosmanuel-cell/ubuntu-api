/**
 * @module routes/index
 * @description Router principal - Agrega todas las rutas de la API
 */

const { Router } = require('express');
const authRoutes = require('./authRoutes');
const teacherRoutes = require('./teacherRoutes');
const studentRoutes = require('./studentRoutes');
const resourceRoutes = require('./resourceRoutes');

const router = Router();

// Health check
router.get('/health', (req, res) => {
  res.json({
    success: true,
    message: 'Ubuntu API funcionando correctamente 🚀',
    timestamp: new Date().toISOString(),
  });
});

// Rutas de autenticación
router.use('/auth', authRoutes);

// Rutas de docente
router.use('/teacher', teacherRoutes);

// Rutas de estudiante
router.use('/student', studentRoutes);

// Rutas de recursos (PDFs)
router.use('/resources', resourceRoutes);

module.exports = router;
