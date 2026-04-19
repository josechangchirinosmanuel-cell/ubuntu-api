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

const PROPORTIONS_THEORY = `
<div style="font-family: 'Inter', sans-serif; color: #1e293b; line-height: 1.8;">
    <h2 style="color: #0369a1; font-size: 2.2rem; margin-bottom: 1.5rem; border-bottom: 3px solid #bae6fd; padding-bottom: 0.5rem;">
        Razones y Proporciones: El Equilibrio Numérico
    </h2>
    
    <p style="font-size: 1.1rem; margin-bottom: 2rem;">
        En matemática, no solo nos interesa cuánto vale un número, sino cómo se relaciona con otro. Las <strong>razones</strong> y <strong>proporciones</strong> son las herramientas que nos permiten comparar magnitudes de forma lógica y científica.
    </p>

    <div style="background: #f0f9ff; border: 1px solid #e0f2fe; border-radius: 16px; padding: 2rem; margin-bottom: 2.5rem;">
        <h3 style="color: #0c4a6e; margin-top: 0; font-size: 1.5rem;">🏛️ Fundamentos Históricos: Euclides</h3>
        <p>
            El estudio formal de las proporciones se remonta a la Grecia clásica. En el <strong>Libro V de los "Elementos"</strong>, el matemático <strong>Euclides</strong> formalizó la teoría de las proporciones, permitiendo comparar no solo números, sino también longitudes y áreas de forma rigurosa.
        </p>
    </div>

    <h3 style="color: #0f172a; font-size: 1.6rem; margin-bottom: 1.2rem;">1. La Razón (El Método de Comparación)</h3>
    <p>Existen dos formas principales de comparar dos cantidades (a y b):</p>
    <ul style="margin-bottom: 2rem;">
        <li style="margin-bottom: 1rem;">
            <strong>Razón Aritmética:</strong> Se basa en la diferencia (resta). <br/>
            <code style="background: #f1f5f9; padding: 2px 8px; border-radius: 4px; font-size: 1.1rem;">a - b = r</code>
        </li>
        <li style="margin-bottom: 1rem;">
            <strong>Razón Geométrica:</strong> Se basa en el cociente (división). Es la más usada en ciencia.<br/>
            <code style="background: #f1f5f9; padding: 2px 8px; border-radius: 4px; font-size: 1.1rem;">a / b = k</code>
        </li>
    </ul>

    <h3 style="color: #0f172a; font-size: 1.6rem; margin-bottom: 1.2rem;">2. Proporción y la Propiedad Fundamental</h3>
    <p>Una proporción es la igualdad de dos razones geométricas:</p>
    <div style="background: #0c4a6e; color: white; padding: 1.5rem; border-radius: 12px; text-align: center; font-size: 1.5rem; margin: 1.5rem 0;">
        a / b = c / d
    </div>
    <div style="background: white; border: 2px solid #bae6fd; border-radius: 12px; padding: 1.5rem;">
        <p style="margin-top: 0; font-weight: 800; color: #0369a1;">Ley de los Medios y Extremos:</p>
        <p>"En toda proporción, el producto de los extremos (a y d) es igual al producto de los medios (b y c)".</p>
        <div style="font-size: 1.3rem; text-align: center; font-weight: 700;">a · d = b · c</div>
    </div>

    <h3 style="color: #d97706; margin-top: 2.5rem;">✨ La Razón Áurea (Phi)</h3>
    <p>
        Mencionada por <strong>Luca Pacioli</strong> como "La Divina Proporción", esta razón (≈ 1.618) se encuentra en las espirales de las galaxias, en las flores y en el Partenón de Atenas. Representa el ideal de armonía y equilibrio visual.
    </p>

    <div style="margin-top: 3rem; background: #fafafa; padding: 1.5rem; border-radius: 12px; border: 1px dashed #cbd5e1;">
        <p style="margin: 0; color: #64748b; font-size: 0.95rem;">
            <strong>Resumen del Método:</strong> Para resolver cualquier problema de proporción, identifica los 4 términos, aplica la propiedad fundamental y despeja la incógnita (la "X").
        </p>
    </div>
</div>
`;

const EXERCISES = [
  { text: "Si la razón de dos números es 3/4 y el menor es 15, ¿cuál es el mayor?", options: ["20", "25", "18", "24"], answer: "A", order: 1 },
  { text: "¿Cómo se llama el término 'd' en la proporción a/b = c/d?", options: ["Medio", "Extremo", "Cociente", "Índice"], answer: "B", order: 2 },
  { text: "En una receta, por cada 2 tazas de arroz se usan 3 de agua. Si uso 6 tazas de arroz, ¿cuántas de agua necesito?", options: ["6", "12", "9", "8"], answer: "C", order: 3 },
  { text: "¿Quién escribió los 'Elementos', obra fundamental de la teoría de proporciones?", options: ["Pitágoras", "Euclides", "Arquímedes", "Tales"], answer: "B", order: 4 },
  { text: "Halla la razón aritmética entre 50 y 20:", options: ["30", "70", "2.5", "1000"], answer: "A", order: 5 },
  { text: "Si a/b = 10/5, ¿cuál es el valor de la constante de proporcionalidad (k)?", options: ["1/2", "5", "2", "50"], answer: "C", order: 6 },
  { text: "Aproximadamente, ¿cuál es el valor de la Razón Áurea?", options: ["3.1416", "2.7182", "1.618", "1.414"], answer: "C", order: 7 },
  { text: "En la proporción 4/x = 8/10, ¿cuánto vale x?", options: ["5", "20", "40", "2"], answer: "A", order: 8 },
  { text: "¿Qué tipo de razón se basa en la resta?", options: ["Geométrica", "Compuesta", "Aritmética", "Inversa"], answer: "C", order: 9 },
  { text: "Si el producto de los extremos es 100 y uno de los medios es 25, ¿cuál es el otro medio?", options: ["4", "5", "75", "125"], answer: "A", order: 10 }
];

const EXAM_QUESTIONS = [
  { text: "Calcula la cuarta proporcional de 12, 4 y 30:", options: ["10", "15", "8", "12"], answer: "A", order: 1 },
  { text: "Si la razón geométrica de dos números es 2/5 y su suma es 70, ¿cuál es el número mayor?", options: ["20", "50", "40", "30"], answer: "B", order: 2 },
  { text: "¿En qué libro de Euclides se trata la teoría de proporciones?", options: ["Libro I", "Libro V", "Libro X", "Libro III"], answer: "B", order: 3 },
  { text: "Halla x en: (x+2)/5 = 9/15", options: ["1", "3", "5", "10"], answer: "A", order: 4 },
  { text: "Dos números están en la relación de 3 a 7. Si su diferencia es 40, ¿cuál es el menor?", options: ["30", "70", "10", "20"], answer: "A", order: 5 },
  { text: "¿Cuál es la propiedad fundamental de las proporciones?", options: ["Suma de medios", "Producto de extremos = Producto de medios", "Resta de antecedentes", "División de consecuentes"], answer: "B", order: 6 },
  { text: "En un mapa a escala 1:100,000, 2cm representan:", options: ["200m", "2km", "20km", "200km"], answer: "B", order: 7 },
  { text: "Si 5 obreros tardan 10 días, ¿cuántos días tardarán 10 obreros? (Proporción Inversa)", options: ["20", "15", "5", "2.5"], answer: "C", order: 8 },
  { text: "La Razón Áurea también es conocida como:", options: ["Sucesión de Lucas", "Divina Proporción", "Constante de Euler", "Número de Oro"], answer: "B", order: 9 },
  { text: "Halla la media proporcional de 4 y 9:", options: ["5", "6", "13", "36"], answer: "B", order: 10 }
];

async function populate() {
  const client = await pool.connect();
  try {
    console.log('🚀 Iniciando enriquecimiento de Clase 4: Razones y Proporciones...');

    // 1. Buscar lección
    const lessonRes = await client.query(`
      SELECT l.id FROM lessons l JOIN courses c ON c.id = l.course_id 
      WHERE c.name = 'Matemática' AND l.week = 1 AND l.order_index = 4 LIMIT 1
    `);

    if (lessonRes.rows.length === 0) {
      console.error('❌ No se encontró la lección: Matemática W1C4');
      return;
    }

    const lessonId = lessonRes.rows[0].id;
    console.log(`📍 Lección encontrada (ID: ${lessonId}). Actualizando teoría...`);

    // 2. Actualizar Teoría
    await client.query(
      'UPDATE lessons SET theory_content = $1, title = $2 WHERE id = $3',
      [PROPORTIONS_THEORY, 'Clase 4: Razones, Proporciones y la Armonía de los Números', lessonId]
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

    console.log('✅ Clase 4 Enriquecida al nivel Master.');

  } catch (err) {
    console.error('❌ Error:', err.message);
  } finally {
    client.release();
    await pool.end();
  }
}

populate();
