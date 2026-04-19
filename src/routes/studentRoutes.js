/**
 * @module routes/studentRoutes
 * @description Rutas para el portal del estudiante
 */

const { Router } = require('express');
const studentController = require('../controllers/studentController');
const { authenticate, authorize } = require('../middlewares/authMiddleware');

const router = Router();

// Todas las rutas requieren autenticación y rol de estudiante
router.use(authenticate);
router.use(authorize('student'));

/**
 * Gestión de suscripciones
 */
router.get('/available-courses', studentController.getAvailableCourses);
router.get('/my-courses', studentController.getMyCourses);
router.get('/dashboard-stats', studentController.getDashboardStats);
router.post('/enroll', studentController.enrollInCourse);
router.delete('/unenroll/:id', studentController.unenrollFromCourse);

/**
 * Contenido y Clases
 */
router.get('/courses/:id/content', studentController.getCourseContent);

/**
 * Evaluacion y Progreso
 */
router.post('/lessons/:id/read', studentController.markTheoryRead);
router.get('/lessons/:id/questions', studentController.getLessonQuestions);
router.post('/lessons/:id/submit', studentController.submitLessonQuiz);

module.exports = router;
