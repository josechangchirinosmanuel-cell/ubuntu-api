/**
 * @module routes/teacherRoutes
 * @description Rutas para operaciones del docente
 */

const { Router } = require('express');
const teacherController = require('../controllers/teacherController');
const dashboardController = require('../controllers/dashboardController');
const { authenticate, authorize } = require('../middlewares/authMiddleware');

const router = Router();

// Todas las rutas requieren autenticación y rol de docente
router.use(authenticate);
router.use(authorize('teacher'));

/**
 * GET /api/teacher/dashboard/charts
 * Datos para gráficos del dashboard
 */
router.get('/dashboard/charts', dashboardController.getDashboardCharts);

router.get('/attendance/today', teacherController.getTodayAttendance);

/**
 * GET /api/teacher/attendance/history
 * Historial filtrado de asistencias
 */
router.get('/attendance/history', teacherController.getAttendanceHistory);

/**
 * POST /api/teacher/attendance/save
 * Guardar/Actualizar asistencia masiva
 */
router.post('/attendance/save', teacherController.saveAttendance);

/**
 * GET /api/teacher/attendance/stats
 * Obtener estadísticas de hoy
 */
router.get('/attendance/stats', teacherController.getTodayStats);

// Gestión de Alumnos
router.get('/students', teacherController.getStudentsList);
router.patch('/students/:id/status', teacherController.updateStudentStatus);
router.delete('/students/:id', teacherController.deleteStudent);

// Progreso Académico
router.get('/progress', teacherController.getProgressOverview);
router.get('/progress/:studentId/libreta', teacherController.getStudentLibreta);
router.post('/progress/grade', teacherController.saveGrade);

// Actividades
router.get('/activities', teacherController.getActivities);
router.post('/activities', teacherController.createActivity);
router.delete('/activities/:activityId', teacherController.deleteActivity);

module.exports = router;
