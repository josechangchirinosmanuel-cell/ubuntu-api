const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  ssl: { rejectUnauthorized: false }
});

const FRACTIONS_THEORY = `
<div style="font-family: 'Inter', sans-serif; color: #1e293b;">
    <h2 style="color: #6366f1; font-size: 2rem; margin-bottom: 1.5rem; border-bottom: 2px solid #e2e8f0; padding-bottom: 0.5rem;">
        Fracciones: Partes de un Todo
    </h2>
    
    <p style="font-size: 1.1rem; line-height: 1.7; margin-bottom: 1.5rem;">
        Una <strong>fracción</strong> representa una parte de una unidad que ha sido dividida en partes iguales. Es la forma más precisa de expresar cantidades que no son números enteros.
    </p>

    <div style="display: flex; gap: 2rem; margin-bottom: 2rem; flex-wrap: wrap;">
        <div style="flex: 1; min-width: 250px; background: #eef2ff; padding: 1.5rem; border-radius: 12px; border: 1px solid #c7d2fe;">
            <h3 style="margin-top: 0; color: #4338ca;">Anatomía de una Fracción</h3>
            <div style="text-align: center; font-size: 2.5rem; margin: 1rem 0;">
                <div style="color: #4f46e5;">3</div>
                <div style="border-top: 3px solid #1e293b; width: 60px; margin: 5px auto;"></div>
                <div style="color: #1e293b;">4</div>
            </div>
            <ul style="list-style: none; padding: 0; font-size: 0.95rem;">
                <li><strong>Numerador (arriba):</strong> Cuántas partes tenemos.</li>
                <li><strong>Denominador (abajo):</strong> En cuántas partes se divide el todo.</li>
            </ul>
        </div>
        
        <div style="flex: 1; min-width: 250px; background: #f0fdf4; padding: 1.5rem; border-radius: 12px; border: 1px solid #bbf7d0;">
            <h3 style="margin-top: 0; color: #15803d;">Tipos de Fracciones</h3>
            <ul style="padding-left: 1.2rem; color: #166534;">
                <li style="margin-bottom: 0.5rem;"><strong>Propias:</strong> El numerador es menor (ej. 1/2).</li>
                <li style="margin-bottom: 0.5rem;"><strong>Impropias:</strong> El numerador es mayor o igual (ej. 5/4).</li>
                <li style="margin-bottom: 0.5rem;"><strong>Mixtas:</strong> Un entero y una fracción (ej. 1 ½).</li>
            </ul>
        </div>
    </div>

    <h3 style="color: #0f172a; margin-top: 2rem;">Operaciones Básicas: Suma Homogénea</h3>
    <p>Cuando el denominador es el <strong>mismo</strong>, solo sumamos los numeradores:</p>
    <div style="background: white; border: 1px solid #e2e8f0; border-radius: 12px; padding: 1.5rem; text-align: center; font-size: 1.5rem; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1);">
        <span style="color: #4f46e5;">1/4</span> + <span style="color: #4f46e5;">2/4</span> = <span style="color: #10b981; font-weight: 800;">3/4</span>
    </div>

    <h3 style="color: #0f172a; margin-top: 2rem;">Dato Maestro 🎓</h3>
    <p style="font-style: italic; color: #64748b;">
        Toda fracción es en realidad una <strong>división</strong>. Si divides 1 entre 2, obtienes 0.5, que es el valor decimal de la fracción 1/2.
    </p>
</div>
`;

const EXERCISES = [
  {
    text: "En la fracción 5/8, ¿cuál es el denominador?",
    options: ["5", "8", "13", "3"],
    answer: "B",
    order: 1
  },
  {
    text: "¿Cómo se llama la fracción donde el numerador es mayor que el denominador?",
    options: ["Fracción Propia", "Fracción Mixta", "Fracción Impropia", "Fracción Equivalente"],
    answer: "C",
    order: 2
  },
  {
    text: "Resuelve: 2/7 + 3/7",
    options: ["5/14", "5/7", "6/7", "1/7"],
    answer: "B",
    order: 3
  },
  {
    text: "¿Cuál es el valor decimal de 1/2?",
    options: ["0.2", "1.2", "0.5", "5.0"],
    answer: "C",
    order: 4
  },
  {
    text: "Si tengo una pizza dividida en 8 tajadas y me como 3, ¿qué fracción queda?",
    options: ["3/8", "5/8", "8/3", "1/2"],
    answer: "B",
    order: 5
  }
];

const EXAM_QUESTIONS = [
  {
    text: "Simplifica la fracción 4/8 a su mínima expresión:",
    options: ["2/4", "1/4", "1/2", "3/4"],
    answer: "C",
    order: 1
  },
  {
    text: "Convierte la fracción impropia 5/2 a número mixto:",
    options: ["2 ½", "1 ½", "3 ½", "2 ¼"],
    answer: "A",
    order: 2
  },
  {
    text: "¿Cuál de estas fracciones es equivalente a 1/3?",
    options: ["2/3", "3/9", "3/6", "2/9"],
    answer: "B",
    order: 3
  },
  {
    text: "Tres cuartos de un kilo son equivalentes a:",
    options: ["250g", "500g", "750g", "1000g"],
    answer: "C",
    order: 4
  },
  {
    text: "Resuelve: 9/10 - 4/10",
    options: ["13/10", "5/10 (o 1/2)", "5/20", "1/2"],
    answer: "B",
    order: 5
  }
];

async function populate() {
  const client = await pool.connect();
  try {
    console.log('🚀 Iniciando enriquecimiento de Clase 2: Fracciones...');

    // 1. Buscar la lección objetivo
    const lessonRes = await client.query(`
      SELECT l.id 
      FROM lessons l 
      JOIN courses c ON c.id = l.course_id 
      WHERE c.name = 'Matemática' AND l.week = 1 AND l.order_index = 2
      LIMIT 1
    `);

    if (lessonRes.rows.length === 0) {
      console.error('❌ No se encontró la lección: Matemática W1C2');
      return;
    }

    const lessonId = lessonRes.rows[0].id;
    console.log(`📍 Lección encontrada (ID: ${lessonId}). Actualizando contenido...`);

    // 2. Actualizar Teoría
    await client.query(
      'UPDATE lessons SET theory_content = $1, title = $2 WHERE id = $3',
      [FRACTIONS_THEORY, 'Clase 2: Fracciones y sus Representaciones', lessonId]
    );

    // 3. Limpiar preguntas anteriores para esta lección
    await client.query('DELETE FROM questions WHERE lesson_id = $1', [lessonId]);

    // 4. Insertar Ejercicios
    console.log('📝 Insertando ejercicios...');
    for (const ex of EXERCISES) {
      await client.query(
        `INSERT INTO questions (id, lesson_id, type, question_text, option_a, option_b, option_c, option_d, correct_answer, order_num)
         VALUES (gen_random_uuid(), $1, $2, $3, $4, $5, $6, $7, $8, $9)`,
        [lessonId, 'exercise', ex.text, ex.options[0], ex.options[1], ex.options[2], ex.options[3], ex.answer, ex.order]
      );
    }

    // 5. Insertar Examen
    console.log('🎯 Insertando preguntas de examen...');
    for (const q of EXAM_QUESTIONS) {
      await client.query(
        `INSERT INTO questions (id, lesson_id, type, question_text, option_a, option_b, option_c, option_d, correct_answer, order_num)
         VALUES (gen_random_uuid(), $1, $2, $3, $4, $5, $6, $7, $8, $9)`,
        [lessonId, 'exam', q.text, q.options[0], q.options[1], q.options[2], q.options[3], q.answer, q.order]
      );
    }

    console.log('✅ Enriquecimiento de Clase 2 completado.');

  } catch (err) {
    console.error('❌ Error durante el proceso:', err.message);
  } finally {
    client.release();
    await pool.end();
  }
}

populate();
