-- Migración V5: Recrear tabla para gestión de recuperación de contraseñas
-- Soporta códigos de 4 dígitos y expiración rápida de 2 minutos.

DROP TABLE IF EXISTS password_reset_tokens CASCADE;

CREATE TABLE password_reset_tokens (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) NOT NULL,
    role VARCHAR(20) NOT NULL CHECK (role IN ('student', 'teacher')),
    code VARCHAR(4) NOT NULL,
    expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
    used BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexar email para búsquedas rápidas
CREATE INDEX idx_reset_email ON password_reset_tokens(email);
