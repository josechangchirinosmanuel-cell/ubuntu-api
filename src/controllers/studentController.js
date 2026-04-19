/**
 * @module controllers/studentController
 * @description Controlador para operaciones del estudiante (cursos, progreso)
 */

const db = require('../config/database');
const { successResponse, errorResponse } = require('../utils/helpers');

/**
 * Obtener cursos disponibles para inscripción (que el alumno no esté llevando aún)
 * GET /api/student/available-courses
 */
const getAvailableCourses = async (req, res, next) => {
  try {
    const studentId = req.user.userId;

    const query = `
      SELECT c.* 
      FROM courses c
      WHERE c.id NOT IN (
        SELECT course_id FROM course_enrollments WHERE student_id = $1
      )
      ORDER BY c.name ASC
    `;
    
    const result = await db.query(query, [studentId]);
    
    res.status(200).json(successResponse('Cursos disponibles obtenidos', { 
      courses: result.rows 
    }));
  } catch (error) {
    next(error);
  }
};

/**
 * Obtener cursos en los que el alumno ya está inscrito con su progreso
 * GET /api/student/my-courses
 */
const getMyCourses = async (req, res, next) => {
  try {
    const studentId = req.user.userId;

    const query = `
      SELECT 
        c.*, 
        ce.enrolled_at,
        (
          SELECT COUNT(*)::float 
          FROM lesson_progress lp 
          JOIN lessons l ON l.id = lp.lesson_id
          WHERE l.course_id = c.id AND lp.student_id = $1 AND lp.completed_at IS NOT NULL
        ) / NULLIF((SELECT COUNT(*) FROM lessons WHERE course_id = c.id), 0) * 100 as progress
      FROM course_enrollments ce
      JOIN courses c ON c.id = ce.course_id
      WHERE ce.student_id = $1
      ORDER BY ce.enrolled_at DESC
    `;
    
    const result = await db.query(query, [studentId]);
    
    res.status(200).json(successResponse('Mis cursos obtenidos', { 
      courses: result.rows.map(r => ({
        ...r,
        progress: Math.round(r.progress || 0)
      }))
    }));
  } catch (error) {
    next(error);
  }
};

/**
 * Inscribirse en un curso
 * POST /api/student/enroll
 */
const enrollInCourse = async (req, res, next) => {
  try {
    const studentId = req.user.userId;
    const { courseId } = req.body;

    if (!courseId) {
      return res.status(400).json(errorResponse('ID de curso requerido'));
    }

    // Verificar si ya está inscrito
    const check = await db.query(
      'SELECT 1 FROM course_enrollments WHERE student_id = $1 AND course_id = $2',
      [studentId, courseId]
    );

    if (check.rows.length > 0) {
      return res.status(400).json(errorResponse('Ya estás inscrito en este curso'));
    }

    await db.query(
      'INSERT INTO course_enrollments (student_id, course_id) VALUES ($1, $2)',
      [studentId, courseId]
    );

    res.status(201).json(successResponse('Inscripción exitosa'));
  } catch (error) {
    next(error);
  }
};

/**
 * Darse de baja de un curso
 * DELETE /api/student/unenroll/:id
 */
const unenrollFromCourse = async (req, res, next) => {
  try {
    const studentId = req.user.userId;
    const courseId = req.params.id;

    const result = await db.query(
      'DELETE FROM course_enrollments WHERE student_id = $1 AND course_id = $2 RETURNING id',
      [studentId, courseId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json(errorResponse('No estás inscrito en este curso'));
    }

    res.status(200).json(successResponse('Baja del curso procesada correctamente'));
  } catch (error) {
    next(error);
  }
};

/**
 * Obtener detalle de un curso (semanas y lecciones)
 * GET /api/student/courses/:id/content
 */
const getCourseContent = async (req, res, next) => {
  try {
    const studentId = req.user.userId;
    const courseId = req.params.id;

    // Verificar inscripción
    const enrollment = await db.query(
      'SELECT 1 FROM course_enrollments WHERE student_id = $1 AND course_id = $2',
      [studentId, courseId]
    );

    if (enrollment.rows.length === 0) {
      return res.status(403).json(errorResponse('Debes inscribirte en el curso para ver el contenido'));
    }

    const courseRes = await db.query('SELECT * FROM courses WHERE id = $1', [courseId]);
    const course = courseRes.rows[0];

    // Obtener lecciones agrupadas por semana
    const lessonsRes = await db.query(`
      SELECT l.*, lp.theory_read, lp.exercise_score, lp.exam_score, lp.completed_at
      FROM lessons l
      LEFT JOIN lesson_progress lp ON lp.lesson_id = l.id AND lp.student_id = $2
      WHERE l.course_id = $1
      ORDER BY l.week ASC, l.order_index ASC
    `, [courseId, studentId]);

    // Agrupar por semanas en JS para mayor facilidad en frontend
    const weeks = {};
    lessonsRes.rows.forEach(lesson => {
      const weekNum = lesson.week || 1;
      if (!weeks[weekNum]) {
        weeks[weekNum] = {
          number: weekNum,
          lessons: []
        };
      }
      weeks[weekNum].lessons.push(lesson);
    });

    res.status(200).json(successResponse('Contenido del curso obtenido', {
      course,
      weeks: Object.values(weeks)
    }));
  } catch (error) {
    next(error);
  }
};

/**
 * Marcar teoría como leída
 * POST /api/student/lessons/:id/read
 */
const markTheoryRead = async (req, res, next) => {
  try {
    const studentId = req.user.userId;
    const lessonId = req.params.id;

    // Verificar si ya existe progreso
    const progress = await db.query(
      'SELECT id FROM lesson_progress WHERE student_id = $1 AND lesson_id = $2',
      [studentId, lessonId]
    );

    if (progress.rows.length > 0) {
      await db.query(
        'UPDATE lesson_progress SET theory_read = true WHERE student_id = $1 AND lesson_id = $2',
        [studentId, lessonId]
      );
    } else {
      await db.query(
        'INSERT INTO lesson_progress (student_id, lesson_id, theory_read) VALUES ($1, $2, true)',
        [studentId, lessonId]
      );
    }

    res.status(200).json(successResponse('Teoría marcada como leída'));
  } catch (error) {
    next(error);
  }
};

/**
 * Obtener preguntas (exercise o exam) para una lección
 * GET /api/student/lessons/:id/questions?type=exercise|exam
 */
const getLessonQuestions = async (req, res, next) => {
  try {
    const lessonId = req.params.id;
    const { type } = req.query; // 'exercise' o 'exam'

    if (!['exercise', 'exam'].includes(type)) {
      return res.status(400).json(errorResponse('Tipo inválido. Manda exercise o exam.'));
    }

    const limit = type === 'exercise' ? 10 : 20;

    // Solo retornamos opciones y texto. NUNCA correct_answer por seguridad.
    const query = `
      SELECT id, question_text, option_a, option_b, option_c, option_d
      FROM questions
      WHERE lesson_id = $1 AND type = $2
      ORDER BY RANDOM()
      LIMIT $3
    `;
    const result = await db.query(query, [lessonId, type, limit]);

    res.status(200).json(successResponse('Preguntas obtenidas', {
      questions: result.rows
    }));
  } catch (error) {
    next(error);
  }
};

/**
 * Enviar respuestas y calcular calificación (Upsert en lesson_progress)
 * POST /api/student/lessons/:id/submit
 * Body: { type: 'exercise' | 'exam', answers: { "question_id": "A", "question_id2": "B" } }
 */
const submitLessonQuiz = async (req, res, next) => {
  try {
    const studentId = req.user.userId;
    const lessonId = req.params.id;
    const { type, answers } = req.body;

    if (!['exercise', 'exam'].includes(type) || !answers) {
      return res.status(400).json(errorResponse('Tipo inválido o faltan answers.'));
    }

    // 1. Obtener respuestas correctas de la base de datos para esas preguntas
    const questionIds = Object.keys(answers);
    
    if (questionIds.length === 0) {
      return res.status(400).json(errorResponse('No enviaste respuestas'));
    }

    // Parametrización dinámica IN ($1, $2...)
    const placeholders = questionIds.map((_, i) => `$${i + 1}`).join(',');
    const checkQuery = `SELECT id, correct_answer FROM questions WHERE id IN (${placeholders})`;
    const checkResult = await db.query(checkQuery, questionIds);

    // 2. Calcular puntaje
    const pointsPerQuestion = type === 'exercise' ? 2 : 1; // 10 preg * 2 = 20 pts  || 20 preg * 1 = 20 pts
    let correctCount = 0;

    checkResult.rows.forEach(q => {
      // El alumno mando Ej. 'A', y evaluamos contra 'A'
      if (answers[q.id]?.toUpperCase() === q.correct_answer?.toUpperCase()) {
        correctCount++;
      }
    });

    const finalScore = correctCount * pointsPerQuestion;
    const isApproved = finalScore >= 12; // Nota aprobatoria 12/20

    // 3. Upsert a lesson_progress
    const progress = await db.query(
      'SELECT id FROM lesson_progress WHERE student_id = $1 AND lesson_id = $2',
      [studentId, lessonId]
    );

    const stringifiedAnswers = JSON.stringify(answers);

    if (progress.rows.length > 0) {
      if (type === 'exercise') {
        await db.query(
          'UPDATE lesson_progress SET exercise_score = $1, exercise_answers = $2 WHERE student_id = $3 AND lesson_id = $4',
          [finalScore, stringifiedAnswers, studentId, lessonId]
        );
      } else { // exam
        let updateQuery = 'UPDATE lesson_progress SET exam_score = $1, exam_answers = $2';
        const params = [finalScore, stringifiedAnswers, studentId, lessonId];
        
        if (isApproved) {
            updateQuery += ', completed_at = CURRENT_TIMESTAMP';
        }
        updateQuery += ' WHERE student_id = $3 AND lesson_id = $4';
        
        await db.query(updateQuery, params);
      }
    } else {
      // No record yet
      if (type === 'exercise') {
        await db.query(
          'INSERT INTO lesson_progress (student_id, lesson_id, exercise_score, exercise_answers) VALUES ($1, $2, $3, $4)',
          [studentId, lessonId, finalScore, stringifiedAnswers]
        );
      } else { // exam
        await db.query(
          `INSERT INTO lesson_progress (student_id, lesson_id, exam_score, exam_answers${isApproved ? ', completed_at' : ''}) 
           VALUES ($1, $2, $3, $4${isApproved ? ', CURRENT_TIMESTAMP' : ''})`,
          [studentId, lessonId, finalScore, stringifiedAnswers]
        );
      }
    }

    res.status(200).json(successResponse('Evaluación completada', {
      score: finalScore,
      correctCount,
      totalCount: checkResult.rows.length,
      passed: isApproved
    }));

  } catch (error) {
    next(error);
  }
};

/**
 * Obtener estadísticas globales para el dashboard del estudiante
 * GET /api/student/dashboard-stats
 */
const getDashboardStats = async (req, res, next) => {
  try {
    const studentId = req.user.userId;

    const statsQuery = `
      SELECT 
        (SELECT COUNT(*) FROM course_enrollments WHERE student_id = $1) as active_courses,
        (
          SELECT COALESCE(SUM(COALESCE(exercise_score, 0) + COALESCE(exam_score, 0)), 0) 
          FROM lesson_progress 
          WHERE student_id = $1
        ) as total_xp,
        (
          SELECT COUNT(*) 
          FROM lesson_progress 
          WHERE student_id = $1 AND exam_score >= 12
        ) as medals,
        (
          SELECT ROUND(COUNT(*) FILTER (WHERE status IN ('present', 'late')) * 100.0 / NULLIF(COUNT(*), 0)) 
          FROM attendance 
          WHERE student_id = $1
        ) as attendance_pct,
        (
          SELECT COUNT(*) * 1.5 
          FROM lesson_progress 
          WHERE student_id = $1 AND completed_at IS NOT NULL
        ) as study_hours
    `;

    const result = await db.query(statsQuery, [studentId]);
    const stats = result.rows[0];

    res.status(200).json(successResponse('Estadísticas del dashboard obtenidas', {
      stats: {
        activeCourses: parseInt(stats.active_courses || 0),
        xpPoints: parseInt(stats.total_xp || 0),
        medals: parseInt(stats.medals || 0),
        attendance: parseInt(stats.attendance_pct || 100), // Default to 100 if no records
        studyTime: parseFloat(stats.study_hours || 0).toFixed(1) + 'h'
      }
    }));
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAvailableCourses,
  getMyCourses,
  enrollInCourse,
  unenrollFromCourse,
  getCourseContent,
  markTheoryRead,
  getLessonQuestions,
  submitLessonQuiz,
  getDashboardStats
};
