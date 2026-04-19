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

const POTENCIACION_THEORY = `
<div style="font-family: 'Inter', sans-serif; color: #1e293b; line-height: 1.8;">
    <h2 style="color: #6d28d9; font-size: 2.2rem; margin-bottom: 1.5rem; border-bottom: 3px solid #ddd6fe; padding-bottom: 0.5rem;">
        Potenciación y Radicación: Operaciones de Escala
    </h2>
    
    <div style="background: #fdf4ff; border: 1px solid #fae8ff; border-radius: 16px; padding: 2rem; margin-bottom: 2.5rem; box-shadow: inset 0 2px 4px 0 rgba(0, 0, 0, 0.05);">
        <h3 style="color: #86198f; margin-top: 0; font-size: 1.5rem; display: flex; alignItems: center; gap: 0.5rem;">
            <span>🕰️</span> Contexto Histórico y Autores
        </h3>
        <p>
            La noción de elevar un número a una potencia tiene sus raíces en la antigua Babilonia, pero fue el matemático francés <strong>Nicolas Chuquet</strong> en el siglo XV quien introdujo una notación exponencial cercana a la moderna. Más tarde, **René Descartes** perfeccionó este sistema en su obra <em>"La Géométrie"</em> (1637).
        </p>
        <p>
            Por otro lado, la <strong>Radicación</strong> fue formalizada por los matemáticos árabes. <strong>Al-Juarismi</strong>, conocido como el padre del álgebra, desarrolló métodos sistemáticos para resolver ecuaciones cuadráticas utilizando raíces cuadradas, un pilar fundamental en la historia de la ciencia.
        </p>
    </div>

    <h3 style="color: #0f172a; font-size: 1.6rem; margin-bottom: 1.2rem;">1. Leyes de la Potenciación (Los Métodos)</h3>
    <p>
        Para dominar esta rama, debemos conocer las 7 leyes fundamentales. Aquí las más importantes:
    </p>
    
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 1.5rem; margin-bottom: 2.5rem;">
        <div style="background: white; border: 2px solid #eef2ff; border-radius: 12px; padding: 1.5rem;">
            <strong style="color: #4f46e5; border-bottom: 2px solid #e0e7ff; padding-bottom: 4px; display: block; margin-bottom: 10px;">Multiplicación de Bases Iguales</strong>
            <div style="font-size: 1.2rem; text-align: center; margin: 10px 0;">a<sup>m</sup> · a<sup>n</sup> = a <sup>m+n</sup></div>
            <p style="font-size: 0.9rem; color: #64748b;">Los exponentes se suman cuando las bases son idénticas.</p>
        </div>
        
        <div style="background: white; border: 2px solid #fdf2f8; border-radius: 12px; padding: 1.5rem;">
            <strong style="color: #db2777; border-bottom: 2px solid #fce7f3; padding-bottom: 4px; display: block; margin-bottom: 10px;">Potencia de una Potencia</strong>
            <div style="font-size: 1.2rem; text-align: center; margin: 10px 0;">(a<sup>m</sup>)<sup>n</sup> = a <sup>m·n</sup></div>
            <p style="font-size: 0.9rem; color: #64748b;">Aquí los exponentes se multiplican entre sí.</p>
        </div>
    </div>

    <h3 style="color: #0f172a; font-size: 1.6rem; margin-bottom: 1.2rem;">2. La Radicación como Inversa</h3>
    <p>
        Si la potenciación "expande" el número, la radicación busca la "raíz" original. La relación fundamental es:
    </p>
    <div style="background: #1e293b; color: #f8fafc; padding: 2rem; border-radius: 12px; text-align: center; font-size: 1.8rem; margin: 2rem 0;">
        <sup>n</sup>√a = b ⇔ b<sup>n</sup> = a
    </div>

    <h3 style="color: #0f172a; margin-top: 2.5rem;">Ejemplo de Aplicación Real</h3>
    <p>Calcula: <strong>(2³ · 2²) ÷ 2⁴</strong></p>
    <div style="background: white; border: 1px solid #e2e8f0; border-radius: 12px; padding: 1.5rem; margin-top: 1rem;">
        <ul style="list-style: none; padding-left: 0;">
            <li style="margin-bottom: 0.8rem;">1. Numerador: Bases iguales se suman → 2<sup>3+2</sup> = 2⁵</li>
            <li style="margin-bottom: 0.8rem;">2. División de bases iguales se restan → 2<sup>5-4</sup> = 2¹</li>
            <li>3. Resultado Final: <strong style="color: #10b981; font-size: 1.3rem;">2</strong></li>
        </ul>
    </div>

    <div style="margin-top: 3rem; border-top: 1px dashed #cbd5e1; padding-top: 1rem;">
        <p style="text-align: center; color: #94a3b8; font-size: 0.9rem; font-style: italic;">
            "La matemática es la reina de las ciencias y la aritmética es la reina de la matemática." — Carl Friedrich Gauss
        </p>
    </div>
</div>
`;

const EXERCISES = [
  { text: "¿Cuál es el resultado de 2³?", options: ["6", "8", "9", "4"], answer: "B", order: 1 },
  { text: "Calcula 5² + 3²:", options: ["34", "64", "25", "29"], answer: "A", order: 2 },
  { text: "¿Qué matemático introdujo la notación exponencial moderna?", options: ["Euler", "Chuquet/Descartes", "Fibonacci", "Newton"], answer: "B", order: 3 },
  { text: "Resuelve (2²)³:", options: ["32", "64", "16", "8"], answer: "B", order: 4 },
  { text: "¿Cuál es la raíz cuadrada de 81?", options: ["7", "8", "9", "10"], answer: "C", order: 5 },
  { text: "Todo número elevado a la potencia cero (excluyendo el 0) es igual a:", options: ["0", "El mismo número", "1", "Infinito"], answer: "C", order: 6 },
  { text: "Calcula √100 - √16:", options: ["84", "6", "10", "4"], answer: "B", order: 7 },
  { text: "Resuelve 10³:", options: ["100", "1000", "30", "10000"], answer: "B", order: 8 },
  { text: "En la expresión 2⁴ = 16, el número 4 es el:", options: ["Base", "Radicando", "Exponente", "Resultado"], answer: "C", order: 9 },
  { text: "Menciona el matemático árabe que formalizó la radicación cuadrática:", options: ["Al-Juarismi", "Averroes", "Avicena", "Omar Khayyam"], answer: "A", order: 10 }
];

const EXAM_QUESTIONS = [
  { text: "Resuelve: 3² · 3³", options: ["3⁶", "3⁵ (243)", "9⁵", "3¹"], answer: "B", order: 1 },
  { text: "Calcula: (10² ÷ 5²) · 2³", options: ["16", "32", "64", "8"], answer: "B", order: 2 },
  { text: "¿Cuál es la raíz cúbica de 27?", options: ["9", "3", "6", "8"], answer: "B", order: 3 },
  { text: "Si x² = 49, ¿cuál es el valor de x?", options: ["7", "14", "4.9", "24.5"], answer: "A", order: 4 },
  { text: "Resuelve la expresión: √(16 + 9)", options: ["7", "5", "25", "12"], answer: "B", order: 5 },
  { text: "Calcula: 2⁵ ÷ 2³", options: ["2", "4", "8", "16"], answer: "B", order: 6 },
  { text: "¿Cuál es el resultado de (-2)³?", options: ["8", "-8", "6", "-6"], answer: "B", order: 7 },
  { text: "Resuelve: (√64)²", options: ["8", "16", "64", "32"], answer: "C", order: 8 },
  { text: "Cualquier base negativa elevada a un exponente par da resultado:", options: ["Negativo", "Positivo", "Cero", "Imaginario"], answer: "B", order: 9 },
  { text: "Calcula: 2⁰ + 3¹ + 5²", options: ["29", "30", "28", "31"], answer: "A", order: 10 }
];

async function populate() {
  const client = await pool.connect();
  try {
    console.log('🚀 Iniciando enriquecimiento de Clase 3 Profunda: Potenciación...');

    // 1. Buscar lección
    const lessonRes = await client.query(`
      SELECT l.id FROM lessons l JOIN courses c ON c.id = l.course_id 
      WHERE c.name = 'Matemática' AND l.week = 1 AND l.order_index = 3 LIMIT 1
    `);

    if (lessonRes.rows.length === 0) {
      console.error('❌ No se encontró la lección: Matemática W1C3');
      return;
    }

    const lessonId = lessonRes.rows[0].id;
    console.log(`📍 Lección encontrada (ID: ${lessonId}). Actualizando teoría...`);

    // 2. Actualizar Teoría
    await client.query(
      'UPDATE lessons SET theory_content = $1, title = $2 WHERE id = $3',
      [POTENCIACION_THEORY, 'Clase 3: Potenciación, Radicación y el Poder del Exponente', lessonId]
    );

    // 3. Limpiar preguntas
    await client.query('DELETE FROM questions WHERE lesson_id = $1', [lessonId]);

    // 4. Insertar Ejercicios (10)
    console.log('📝 Insertando 10 ejercicios...');
    for (const ex of EXERCISES) {
      await client.query(
        `INSERT INTO questions (id, lesson_id, type, question_text, option_a, option_b, option_c, option_d, correct_answer, order_num)
         VALUES (gen_random_uuid(), $1, $2, $3, $4, $5, $6, $7, $8, $9)`,
        [lessonId, 'exercise', ex.text, ex.options[0], ex.options[1], ex.options[2], ex.options[3], ex.answer, ex.order]
      );
    }

    // 5. Insertar Examen (10)
    console.log('🎯 Insertando 10 preguntas de examen...');
    for (const q of EXAM_QUESTIONS) {
      await client.query(
        `INSERT INTO questions (id, lesson_id, type, question_text, option_a, option_b, option_c, option_d, correct_answer, order_num)
         VALUES (gen_random_uuid(), $1, $2, $3, $4, $5, $6, $7, $8, $9)`,
        [lessonId, 'exam', q.text, q.options[0], q.options[1], q.options[2], q.options[3], q.answer, q.order]
      );
    }

    console.log('✅ Clase 3 Enriquecida al 100%.');

  } catch (err) {
    console.error('❌ Error:', err.message);
  } finally {
    client.release();
    await pool.end();
  }
}

populate();
