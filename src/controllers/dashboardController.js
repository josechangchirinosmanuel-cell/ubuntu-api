const db = require('../config/database');
const { successResponse } = require('../utils/helpers');

/**
 * Obtener datos para los gráficos del dashboard del docente
 * GET /api/teacher/dashboard/charts
 */
const getDashboardCharts = async (req, res, next) => {
  try {
    const teacherId = req.user.userId;

    // 1. Tendencia de Asistencia (Últimos 7 días)
    const attendanceQuery = `
      SELECT 
        TO_CHAR(date, 'DD/MM') as day_label,
        COUNT(*) FILTER (WHERE status = 'present') as present,
        COUNT(*) FILTER (WHERE status = 'late') as late,
        COUNT(*) FILTER (WHERE status = 'absent') as absent
      FROM attendance
      WHERE teacher_id = $1 AND date > CURRENT_DATE - INTERVAL '7 days'
      GROUP BY date
      ORDER BY date ASC
    `;

    // 2. Desempeño Académico (Distribución de Notas por Alumno)
    const performanceQuery = `
      WITH student_averages AS (
        SELECT 
          lp.student_id,
          AVG((COALESCE(lp.exercise_score, 0) + COALESCE(lp.exam_score, 0)) / 2.0) as student_avg
        FROM lesson_progress lp
        JOIN lessons l ON l.id = lp.lesson_id
        JOIN docentes d ON d.course_id = l.course_id
        WHERE d.id = $1
        GROUP BY lp.student_id
      )
      SELECT 
        CASE 
          WHEN student_avg >= 17 THEN 'Excelente (17-20)'
          WHEN student_avg >= 14 THEN 'Bueno (14-16)'
          WHEN student_avg >= 11 THEN 'Regular (11-13)'
          ELSE 'Necesita Refuerzo (0-10)'
        END as range,
        COUNT(*) as student_count
      FROM student_averages
      GROUP BY range
    `;

    const [attendanceRes, performanceRes] = await Promise.all([
      db.query(attendanceQuery, [teacherId]),
      db.query(performanceQuery, [teacherId])
    ]);

    // Data por defecto si no hay registros aún (para que el gráfico no se vea vacío)
    const defaultAttendance = [
      { day_label: 'Lun', present: 0, late: 0, absent: 0 },
      { day_label: 'Mar', present: 0, late: 0, absent: 0 },
      { day_label: 'Mie', present: 0, late: 0, absent: 0 },
      { day_label: 'Jue', present: 0, late: 0, absent: 0 },
      { day_label: 'Vie', present: 0, late: 0, absent: 0 }
    ];

    res.status(200).json(successResponse('Datos de gráficos obtenidos', {
      attendanceTrends: attendanceRes.rows.length > 0 ? attendanceRes.rows : defaultAttendance,
      performanceDistribution: performanceRes.rows
    }));
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getDashboardCharts
};
