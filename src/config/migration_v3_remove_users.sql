-- Migración V3: Eliminar tabla users y descentralizar autenticación

-- 1. Agregar columnas de autenticación a estudiantes
ALTER TABLE estudiantes 
ADD COLUMN IF NOT EXISTS email VARCHAR(255) UNIQUE,
ADD COLUMN IF NOT EXISTS password_hash VARCHAR(255),
ADD COLUMN IF NOT EXISTS role VARCHAR(20) DEFAULT 'student',
ADD COLUMN IF NOT EXISTS status SMALLINT DEFAULT 1,
ADD COLUMN IF NOT EXISTS last_login_at TIMESTAMP WITH TIME ZONE;

-- 2. Agregar columnas de autenticación a docentes
ALTER TABLE docentes 
ADD COLUMN IF NOT EXISTS email VARCHAR(255) UNIQUE,
ADD COLUMN IF NOT EXISTS password_hash VARCHAR(255),
ADD COLUMN IF NOT EXISTS role VARCHAR(20) DEFAULT 'teacher',
ADD COLUMN IF NOT EXISTS status SMALLINT DEFAULT 1,
ADD COLUMN IF NOT EXISTS last_login_at TIMESTAMP WITH TIME ZONE;

-- 3. Migrar datos de autenticación desde users
UPDATE estudiantes e
SET email = u.email,
    password_hash = u.password_hash,
    role = u.role,
    status = u.status,
    last_login_at = u.last_login_at
FROM users u
WHERE e.id = u.id;

UPDATE docentes d
SET email = u.email,
    password_hash = u.password_hash,
    role = u.role,
    status = u.status,
    last_login_at = u.last_login_at
FROM users u
WHERE d.id = u.id;

-- 4. Actualizar llaves foráneas en tablas relacionadas

-- teacher_students
ALTER TABLE teacher_students DROP CONSTRAINT IF EXISTS teacher_students_teacher_id_fkey;
ALTER TABLE teacher_students DROP CONSTRAINT IF EXISTS teacher_students_student_id_fkey;
ALTER TABLE teacher_students ADD CONSTRAINT teacher_students_teacher_id_fkey FOREIGN KEY (teacher_id) REFERENCES docentes(id) ON DELETE CASCADE;
ALTER TABLE teacher_students ADD CONSTRAINT teacher_students_student_id_fkey FOREIGN KEY (student_id) REFERENCES estudiantes(id) ON DELETE CASCADE;

-- attendance
ALTER TABLE attendance DROP CONSTRAINT IF EXISTS attendance_student_id_fkey;
ALTER TABLE attendance DROP CONSTRAINT IF EXISTS attendance_teacher_id_fkey;
ALTER TABLE attendance ADD CONSTRAINT attendance_student_id_fkey FOREIGN KEY (student_id) REFERENCES estudiantes(id) ON DELETE CASCADE;
ALTER TABLE attendance ADD CONSTRAINT attendance_teacher_id_fkey FOREIGN KEY (teacher_id) REFERENCES docentes(id) ON DELETE CASCADE;

-- activities
ALTER TABLE activities DROP CONSTRAINT IF EXISTS activities_teacher_id_fkey;
ALTER TABLE activities ADD CONSTRAINT activities_teacher_id_fkey FOREIGN KEY (teacher_id) REFERENCES docentes(id) ON DELETE CASCADE;

-- grades
ALTER TABLE grades DROP CONSTRAINT IF EXISTS grades_student_id_fkey;
ALTER TABLE grades ADD CONSTRAINT grades_student_id_fkey FOREIGN KEY (student_id) REFERENCES estudiantes(id) ON DELETE CASCADE;

-- course_enrollments
ALTER TABLE course_enrollments DROP CONSTRAINT IF EXISTS course_enrollments_student_id_fkey;
ALTER TABLE course_enrollments ADD CONSTRAINT course_enrollments_student_id_fkey FOREIGN KEY (student_id) REFERENCES estudiantes(id) ON DELETE CASCADE;

-- lesson_progress
ALTER TABLE lesson_progress DROP CONSTRAINT IF EXISTS lesson_progress_student_id_fkey;
ALTER TABLE lesson_progress ADD CONSTRAINT lesson_progress_student_id_fkey FOREIGN KEY (student_id) REFERENCES estudiantes(id) ON DELETE CASCADE;

-- password_reset_tokens (Acomodamos para que no dependa de users)
ALTER TABLE password_reset_tokens DROP CONSTRAINT IF EXISTS password_reset_tokens_user_id_fkey;
ALTER TABLE password_reset_tokens ADD COLUMN IF NOT EXISTS user_role VARCHAR(20);
-- Migramos roles a los tokens existentes
UPDATE password_reset_tokens p
SET user_role = u.role
FROM users u
WHERE p.user_id = u.id;

-- 5. Finalmente, borrrar la tabla redundante y las relaciones de las tablas de perfil
ALTER TABLE estudiantes DROP CONSTRAINT IF EXISTS estudiantes_id_fkey;
ALTER TABLE docentes DROP CONSTRAINT IF EXISTS docentes_id_fkey;

DROP TABLE IF EXISTS users CASCADE;
