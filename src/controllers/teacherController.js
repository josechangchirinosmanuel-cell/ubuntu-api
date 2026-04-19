/**
 * @module controllers/teacherController
 * @description Controlador para operaciones del docente (alumnos, asistencia)
 */

const db = require('../config/database');
const { successResponse, errorResponse } = require('../utils/helpers');

/**
 * Obtener alumnos asignados al docente con su asistencia de hoy
 * GET /api/teacher/attendance/today
 */
const getTodayAttendance = async (req, res, next) => {
  try {
    const teacherId = req.user.userId;
    
    const query = `
      SELECT 
        e.id, e.first_name, e.last_name, e.dni, e.email,
        a.status as today_status,
        a.reason as today_reason
      FROM docentes d
      JOIN course_enrollments ce ON ce.course_id = d.course_id
      JOIN estudiantes e ON e.id = ce.student_id
      LEFT JOIN attendance a ON a.student_id = e.id 
        AND a.teacher_id = $1 
        AND a.date = CURRENT_DATE
      WHERE d.id = $1 AND e.status IN (1, 2)
      ORDER BY e.last_name ASC, e.first_name ASC
    `;
    
    const result = await db.query(query, [teacherId]);
    
    res.status(200).json(successResponse('Asistencia de hoy obtenida', { 
      students: result.rows,
      date: new Date().toISOString().split('T')[0]
    }));
  } catch (error) {
    next(error);
  }
};

/**
 * Guardar o actualizar asistencia del día (Bulk)
 * POST /api/teacher/attendance/save
 */
const saveAttendance = async (req, res, next) => {
  try {
    const teacherId = req.user.userId;
    const { attendanceRecords } = req.body; // Array of { studentId, status, reason }

    if (!Array.isArray(attendanceRecords)) {
      return res.status(400).json(errorResponse('Datos de asistencia inválidos'));
    }

    // Usamos una transacción para guardar todo
    const client = await db.getClient();
    try {
      await client.query('BEGIN');
      
      for (const record of attendanceRecords) {
        const { studentId, status, reason } = record;
        
        const upsertQuery = `
          INSERT INTO attendance (student_id, teacher_id, status, reason, date)
          VALUES ($1, $2, $3, $4, CURRENT_DATE)
          ON CONFLICT (student_id, teacher_id, date) 
          DO UPDATE SET 
            status = EXCLUDED.status,
            reason = EXCLUDED.reason,
            updated_at = NOW()
        `;
        
        await client.query(upsertQuery, [studentId, teacherId, status, reason || null]);
      }
      
      await client.query('COMMIT');
      res.status(200).json(successResponse('Asistencia guardada correctamente'));
    } catch (err) {
      await client.query('ROLLBACK');
      throw err;
    } finally {
      client.release();
    }
  } catch (error) {
    next(error);
  }
};

/**
 * Obtener estadísticas de hoy para el docente
 * GET /api/teacher/attendance/stats
 */
const getTodayStats = async (req, res, next) => {
  try {
    const teacherId = req.user.userId;
    
    const query = `
      SELECT 
        COUNT(*) FILTER (WHERE status = 'present') as present_count,
        COUNT(*) FILTER (WHERE status = 'late') as late_count,
        COUNT(*) FILTER (WHERE status = 'absent') as absent_count,
        (
          SELECT COUNT(*) 
          FROM course_enrollments ce
          JOIN docentes d ON d.course_id = ce.course_id
          JOIN estudiantes e ON e.id = ce.student_id
          WHERE d.id = $1 AND e.status IN (1, 2)
        ) as total_students
      FROM attendance
      WHERE teacher_id = $1 AND date = CURRENT_DATE
    `;
    
    const result = await db.query(query, [teacherId]);
    const stats = result.rows[0];
    
    res.status(200).json(successResponse('Estadísticas obtenidas', {
      present: parseInt(stats.present_count || 0),
      late: parseInt(stats.late_count || 0),
      absent: parseInt(stats.absent_count || 0),
      total: parseInt(stats.total_students || 0),
      pending: parseInt(stats.total_students || 0) - (parseInt(stats.present_count || 0) + parseInt(stats.late_count || 0) + parseInt(stats.absent_count || 0))
    }));
  } catch (error) {
    next(error);
  }
};

/**
 * Obtener lista de alumnos inscritos en el curso del docente
 * GET /api/teacher/students
 */
const getStudentsList = async (req, res, next) => {
  try {
    const teacherId = req.user.userId;

    // Obtener el course_id del docente
    const teacherRes = await db.query('SELECT course_id FROM docentes WHERE id = $1', [teacherId]);
    const teacherCourseId = teacherRes.rows[0]?.course_id;

    if (!teacherCourseId) {
      return res.status(200).json(successResponse('Lista de alumnos obtenida', { students: [], course: null }));
    }

    // Alumnos inscritos en ese curso activos o inactivos
    const query = `
      SELECT 
        e.id,
        e.first_name || ' ' || e.last_name AS full_name,
        e.birth_date, e.email, e.phone, e.status, e.status_reason,
        ce.enrolled_at
      FROM course_enrollments ce
      JOIN estudiantes e ON e.id = ce.student_id
      WHERE ce.course_id = $1 AND e.status IN (1, 2)
      ORDER BY e.last_name ASC, e.first_name ASC
    `;

    const courseRes = await db.query('SELECT name, icon FROM courses WHERE id = $1', [teacherCourseId]);
    const result = await db.query(query, [teacherCourseId]);

    res.status(200).json(successResponse('Lista de alumnos obtenida', {
      students: result.rows,
      course: courseRes.rows[0] || null,
    }));
  } catch (error) {
    next(error);
  }
};

/**
 * Cambiar estado del alumno (Activar/Desactivar)
 * PATCH /api/teacher/students/:id/status
 */
const updateStudentStatus = async (req, res, next) => {
  try {
    const teacherId = req.user.userId;
    const studentId = req.params.id;
    const { status, reason } = req.body;

    if (![1, 2].includes(status)) {
      return res.status(400).json(errorResponse('Estado inválido (debe ser 1 o 2)'));
    }

    // Verificar que el alumno pertenezca al profesor (vía curso)
    const checkQuery = `
      SELECT 1 
      FROM course_enrollments ce
      JOIN docentes d ON d.course_id = ce.course_id
      WHERE d.id = $1 AND ce.student_id = $2
    `;
    const check = await db.query(checkQuery, [teacherId, studentId]);
    
    if (check.rows.length === 0) {
      return res.status(403).json(errorResponse('No tienes permiso para gestionar este alumno'));
    }

    const updateQuery = `
      UPDATE estudiantes 
      SET status = $1, status_reason = $2, updated_at = NOW()
      WHERE id = $3
      RETURNING id, status
    `;
    
    await db.query(updateQuery, [status, reason || null, studentId]);
    
    const actionText = status === 1 ? 'activado' : 'desactivado';
    res.status(200).json(successResponse(`Alumno ${actionText} correctamente`));
  } catch (error) {
    next(error);
  }
};

/**
 * Eliminación lógica del alumno (Estado 3)
 * DELETE /api/teacher/students/:id
 */
const deleteStudent = async (req, res, next) => {
  try {
    const teacherId = req.user.userId;
    const studentId = req.params.id;
    const { reason } = req.body;

    // Verificar pertenencia (vía curso)
    const checkQuery = `
      SELECT 1 
      FROM course_enrollments ce
      JOIN docentes d ON d.course_id = ce.course_id
      WHERE d.id = $1 AND ce.student_id = $2
    `;
    const check = await db.query(checkQuery, [teacherId, studentId]);
    
    if (check.rows.length === 0) {
      return res.status(403).json(errorResponse('No tienes permiso para eliminar este alumno'));
    }

    const deleteQuery = `
      UPDATE estudiantes 
      SET status = 3, status_reason = $1, updated_at = NOW()
      WHERE id = $2
    `;
    
    await db.query(deleteQuery, [reason || 'Eliminado por el docente', studentId]);
    
    res.status(200).json(successResponse('Alumno eliminado correctamente del sistema'));
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/teacher/progress
 * Vista general: alumnos + promedio calculado de sus notas
 */
const getProgressOverview = async (req, res, next) => {
  try {
    const teacherId = req.user.userId;

    const query = `
      WITH activity_stats AS (
        SELECT 
          e.id as student_id,
          COUNT(DISTINCT a.id) as total_manual,
          COUNT(g.id) as graded_manual,
          AVG(g.score) as avg_manual
        FROM docentes d
        JOIN course_enrollments ce ON ce.course_id = d.course_id
        JOIN estudiantes e ON e.id = ce.student_id
        LEFT JOIN activities a ON a.teacher_id = d.id
        LEFT JOIN grades g ON g.student_id = e.id AND g.activity_id = a.id
        WHERE d.id = $1 AND e.status = 1
        GROUP BY e.id
      ),
      auto_stats AS (
        SELECT 
          lp.student_id,
          COUNT(lp.id) as total_auto,
          AVG((COALESCE(lp.exercise_score, 0) + COALESCE(lp.exam_score, 0)) / 2.0) as avg_auto
        FROM lesson_progress lp
        GROUP BY lp.student_id
      )
      SELECT
        e.id,
        e.first_name || ' ' || e.last_name AS full_name,
        COALESCE(ast.total_manual, 0) as total_activities,
        COALESCE(ast.graded_manual, 0) as graded_count,
        COALESCE(aut.total_auto, 0) as auto_completed_count,
        ROUND(
          COALESCE(
            (CASE 
              WHEN ast.avg_manual IS NOT NULL AND aut.avg_auto IS NOT NULL THEN (ast.avg_manual + aut.avg_auto) / 2.0
              ELSE COALESCE(ast.avg_manual, aut.avg_auto)
            END), 
            0
          )::numeric, 
          1
        ) AS average_score
      FROM estudiantes e
      JOIN course_enrollments ce ON ce.student_id = e.id
      JOIN docentes d ON d.course_id = ce.course_id
      LEFT JOIN activity_stats ast ON ast.student_id = e.id
      LEFT JOIN auto_stats aut ON aut.student_id = e.id
      WHERE d.id = $1 AND e.status = 1
      ORDER BY e.last_name ASC
    `;

    const result = await db.query(query, [teacherId]);
    res.status(200).json(successResponse('Progreso general obtenido', { students: result.rows }));
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/teacher/progress/:studentId/libreta
 * Libreta completa de un alumno: todas las actividades con su nota
 */
const getStudentLibreta = async (req, res, next) => {
  try {
    const teacherId = req.user.userId;
    const { studentId } = req.params;

    // Verificar que el alumno pertenece al docente (vía curso)
    const checkQuery = `
      SELECT 1 
      FROM course_enrollments ce
      JOIN docentes d ON d.course_id = ce.course_id
      WHERE d.id = $1 AND ce.student_id = $2
    `;
    const check = await db.query(checkQuery, [teacherId, studentId]);
    if (check.rows.length === 0) {
      return res.status(403).json(errorResponse('Sin permisos para ver este alumno'));
    }

    // Info del alumno
    const studentRes = await db.query(
      `SELECT first_name || ' ' || last_name AS full_name, email FROM estudiantes WHERE id = $1`,
      [studentId]
    );

    // Todas las actividades del docente con la nota del alumno
    const manualGradesRes = await db.query(
      `SELECT a.id AS activity_id, a.title, a.type, a.description,
              g.score, g.comments, g.updated_at AS graded_at,
              'manual' as source
       FROM activities a
       LEFT JOIN grades g ON g.activity_id = a.id AND g.student_id = $2
       WHERE a.teacher_id = $1
       ORDER BY a.created_at ASC`,
      [teacherId, studentId]
    );

    // Notas automáticas de las lecciones (solo del curso que dicta el docente)
    const autoGradesRes = await db.query(
      `SELECT l.id as lesson_id, l.title, l.week as week_number,
              lp.exercise_score, lp.exam_score, lp.completed_at,
              'auto' as source
       FROM lessons l
       JOIN docentes d ON d.course_id = l.course_id
       LEFT JOIN lesson_progress lp ON lp.lesson_id = l.id AND lp.student_id = $2
       WHERE d.id = $1
       ORDER BY l.week ASC, l.order_index ASC`,
      [teacherId, studentId]
    );

    res.status(200).json(successResponse('Libreta obtenida', {
      student: studentRes.rows[0],
      manualActivities: manualGradesRes.rows,
      lessons: autoGradesRes.rows
    }));
  } catch (error) {
    next(error);
  }
};

/**
 * POST /api/teacher/progress/grade
 * Guardar o actualizar una nota (upsert)
 */
const saveGrade = async (req, res, next) => {
  try {
    const { studentId, activityId, score, comments } = req.body;

    if (score < 0 || score > 20) {
      return res.status(400).json(errorResponse('La nota debe estar entre 0 y 20'));
    }

    await db.query(
      `INSERT INTO grades (student_id, activity_id, score, comments)
       VALUES ($1, $2, $3, $4)
       ON CONFLICT (student_id, activity_id)
       DO UPDATE SET score = EXCLUDED.score, comments = EXCLUDED.comments, updated_at = NOW()`,
      [studentId, activityId, score, comments || null]
    );

    res.status(200).json(successResponse('Nota guardada correctamente'));
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/teacher/activities
 * Listar actividades creadas por el docente
 */
const getActivities = async (req, res, next) => {
  try {
    const teacherId = req.user.userId;
    const result = await db.query(
      'SELECT * FROM activities WHERE teacher_id = $1 ORDER BY created_at ASC',
      [teacherId]
    );
    res.status(200).json(successResponse('Actividades obtenidas', { activities: result.rows }));
  } catch (error) {
    next(error);
  }
};

/**
 * POST /api/teacher/activities
 * Crear una nueva actividad (ejercicio, examen, tarea)
 */
const createActivity = async (req, res, next) => {
  try {
    const teacherId = req.user.userId;
    const { title, type, description } = req.body;

    if (!['ejercicio', 'examen', 'tarea'].includes(type)) {
      return res.status(400).json(errorResponse('Tipo inválido. Usa: ejercicio, examen o tarea'));
    }

    const result = await db.query(
      `INSERT INTO activities (teacher_id, title, type, description)
       VALUES ($1, $2, $3, $4) RETURNING *`,
      [teacherId, title, type, description || null]
    );

    res.status(201).json(successResponse('Actividad creada', { activity: result.rows[0] }));
  } catch (error) {
    next(error);
  }
};

/**
 * DELETE /api/teacher/activities/:activityId
 * Eliminar una actividad y sus notas asociadas
 */
const deleteActivity = async (req, res, next) => {
  try {
    const teacherId = req.user.userId;
    const { activityId } = req.params;

    const check = await db.query(
      'SELECT 1 FROM activities WHERE id = $1 AND teacher_id = $2',
      [activityId, teacherId]
    );
    if (check.rows.length === 0) {
      return res.status(403).json(errorResponse('Sin permisos para eliminar esta actividad'));
    }

    await db.query('DELETE FROM grades WHERE activity_id = $1', [activityId]);
    await db.query('DELETE FROM activities WHERE id = $1', [activityId]);

    res.status(200).json(successResponse('Actividad eliminada'));
  } catch (error) {
    next(error);
  }
};

/**
 * Obtener historial de asistencia filtrado
 * GET /api/teacher/attendance/history
 */
const getAttendanceHistory = async (req, res, next) => {
  try {
    const teacherId = req.user.userId;
    const { studentId, month, year } = req.query;

    let query = `
      SELECT 
        a.id, a.date, a.status, a.reason,
        e.first_name, e.last_name, e.dni
      FROM attendance a
      JOIN estudiantes e ON e.id = a.student_id
      WHERE a.teacher_id = $1
    `;

    const params = [teacherId];
    let paramCount = 1;

    if (studentId && studentId !== 'all') {
      paramCount++;
      query += ` AND a.student_id = $${paramCount}`;
      params.push(studentId);
    }

    if (month && month !== 'all') {
      paramCount++;
      query += ` AND EXTRACT(MONTH FROM a.date) = $${paramCount}`;
      params.push(month);
    }

    if (year && year !== 'all') {
      paramCount++;
      query += ` AND EXTRACT(YEAR FROM a.date) = $${paramCount}`;
      params.push(year);
    }

    query += ` ORDER BY a.date DESC, e.last_name ASC`;

    const result = await db.query(query, params);

    res.status(200).json(successResponse('Historial obtenido', { records: result.rows }));
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getTodayAttendance,
  saveAttendance,
  getTodayStats,
  getStudentsList,
  updateStudentStatus,
  deleteStudent,
  getProgressOverview,
  getStudentLibreta,
  saveGrade,
  getActivities,
  createActivity,
  deleteActivity,
  getAttendanceHistory
};
