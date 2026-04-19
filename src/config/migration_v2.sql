-- Migración V2: Separar perfil de usuarios por rol y eliminar avatar_url

-- 1. Crear tabla de estudiantes
CREATE TABLE IF NOT EXISTS estudiantes (
    id UUID PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
    first_name VARCHAR(100),
    last_name VARCHAR(100),
    dni VARCHAR(20),
    phone VARCHAR(20),
    birth_date DATE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Crear tabla de docentes
CREATE TABLE IF NOT EXISTS docentes (
    id UUID PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
    first_name VARCHAR(100),
    last_name VARCHAR(100),
    dni VARCHAR(20),
    phone VARCHAR(20),
    birth_date DATE,
    course_id UUID REFERENCES courses(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Migrar datos existentes a estudiantes
INSERT INTO estudiantes (id, first_name, last_name, dni, phone, birth_date, created_at)
SELECT id, first_name, last_name, dni, phone, birth_date, created_at
FROM users
WHERE role = 'student'
ON CONFLICT (id) DO NOTHING;

-- 4. Migrar datos existentes a docentes
INSERT INTO docentes (id, first_name, last_name, dni, phone, birth_date, course_id, created_at)
SELECT id, first_name, last_name, dni, phone, birth_date, course_id, created_at
FROM users
WHERE role = 'teacher'
ON CONFLICT (id) DO NOTHING;

-- 5. Eliminar columnas redundantes de la tabla users y avatar_url
-- Nota: Dejamos id, email, password_hash, role, status y timestamps
ALTER TABLE users 
DROP COLUMN IF EXISTS first_name,
DROP COLUMN IF EXISTS last_name,
DROP COLUMN IF EXISTS dni,
DROP COLUMN IF EXISTS phone,
DROP COLUMN IF EXISTS birth_date,
DROP COLUMN IF EXISTS avatar_url,
DROP COLUMN IF EXISTS course_id;

-- 6. Actualizar las llaves foráneas en otras tablas para que apunten a las tablas específicas (Opcional, pero recomendado)
-- De momento mantendremos las relaciones con 'users' para evitar romper la integridad si las tablas comparten IDs. 
-- Sin embargo, es buena práctica que si algo es exclusivamente de un estudiante, su FK apunte a 'estudiantes'.

-- Ejemplo para course_enrollments (siempre son estudiantes)
-- ALTER TABLE course_enrollments DROP CONSTRAINT IF EXISTS course_enrollments_student_id_fkey;
-- ALTER TABLE course_enrollments ADD CONSTRAINT course_enrollments_student_id_fkey FOREIGN KEY (student_id) REFERENCES estudiantes(id);

-- Ejemplo para activities (siempre son docentes)
-- ALTER TABLE activities DROP CONSTRAINT IF EXISTS activities_teacher_id_fkey;
-- ALTER TABLE activities ADD CONSTRAINT activities_teacher_id_fkey FOREIGN KEY (teacher_id) REFERENCES docentes(id);
