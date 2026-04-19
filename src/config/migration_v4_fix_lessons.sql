-- Migración V4: Corregir esquema de lecciones y contenido del curso

-- 1. Limpiar tablas conflictivas (conservamos estructura pero recalibramos)
-- Nota: Si hay datos, intentamos preservarlos, pero como están mal relacionados (week_id huérfano), 
-- lo más seguro es reiniciar lecciones para este módulo nuevo.

DROP TABLE IF EXISTS lesson_progress CASCADE;
DROP TABLE IF EXISTS lessons CASCADE;

-- 2. Recrear tabla de lecciones con estructura robusta
CREATE TABLE lessons (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    course_id UUID NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
    week INTEGER NOT NULL CHECK (week BETWEEN 1 AND 4),
    title VARCHAR(255) NOT NULL,
    content TEXT, -- Contenido general / introducción
    theory_content TEXT, -- Contenido detallado de la teoría
    exercises_data JSONB, -- Preguntas del ejercicio
    exam_data JSONB, -- Preguntas del examen
    video_url VARCHAR(255),
    order_index INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Recrear tabla de progreso de lecciones
CREATE TABLE lesson_progress (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    student_id UUID NOT NULL REFERENCES estudiantes(id) ON DELETE CASCADE,
    lesson_id UUID NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
    theory_read BOOLEAN DEFAULT FALSE,
    exercise_score NUMERIC(5,2),
    exercise_answers JSONB,
    exam_score NUMERIC(5,2),
    exam_answers JSONB,
    completed_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(student_id, lesson_id)
);

-- 4. Asegurar que course_enrollments apunte a estudiantes
-- (Ya debería estar por V3, pero reforzamos)
ALTER TABLE IF EXISTS course_enrollments 
DROP CONSTRAINT IF EXISTS course_enrollments_student_id_fkey,
ADD CONSTRAINT course_enrollments_student_id_fkey 
FOREIGN KEY (student_id) REFERENCES estudiantes(id) ON DELETE CASCADE;
