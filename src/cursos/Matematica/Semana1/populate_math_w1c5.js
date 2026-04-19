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

const RULE_OF_THREE_THEORY = `
<div style="font-family: 'Inter', sans-serif; color: #1e293b; line-height: 1.8;">
    <h2 style="color: #059669; font-size: 2.2rem; margin-bottom: 1.5rem; border-bottom: 3px solid #d1fae5; padding-bottom: 0.5rem;">
        Regla de Tres y Porcentajes: La Herramienta Universal
    </h2>
    
    <p style="font-size: 1.1rem; margin-bottom: 2rem;">
        Llegamos al cierre de nuestra primera semana. La <strong>Regla de Tres</strong> es, posiblemente, el método matemático más utilizado en el mundo real. Desde calcular una receta hasta determinar el IGV de una compra, este método nos permite hallar un valor desconocido a partir de tres datos conocidos.
    </p>

    <div style="background: #ecfdf5; border: 1px solid #d1fae5; border-radius: 16px; padding: 2rem; margin-bottom: 2.5rem;">
        <h3 style="color: #065f46; margin-top: 0; font-size: 1.5rem;">📜 El Papiro de Rhind (Antiguo Egipto)</h3>
        <p>
            Miles de años antes de que existieran las calculadoras, los antiguos egipcios ya utilizaban una forma primitiva de la regla de tres para el cobro de impuestos y la construcción de grandes obras. El <strong>Papiro de Rhind</strong> (c. 1650 a.C.) contiene problemas que demuestran el uso de proporciones para distribuir el pan y la cerveza de forma equitativa entre los trabajadores.
        </p>
    </div>

    <h3 style="color: #0f172a; font-size: 1.6rem; margin-bottom: 1.2rem;">1. Regla de Tres Simple</h3>
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; margin-bottom: 2.5rem;">
        <div style="background: white; border: 2px solid #d1fae5; border-radius: 12px; padding: 1.5rem;">
            <strong style="color: #059669; display: block; margin-bottom: 10px;">Directa</strong>
            <p style="font-size: 0.9rem;">Si una magnitud sube, la otra también.</p>
            <div style="text-align: center; border-top: 1px solid #eee; padding-top: 10px;">
                x = (b · c) / a
            </div>
        </div>
        <div style="background: white; border: 2px solid #fee2e2; border-radius: 12px; padding: 1.5rem;">
            <strong style="color: #dc2626; display: block; margin-bottom: 10px;">Inversa</strong>
            <p style="font-size: 0.9rem;">Si una magnitud sube, la otra baja.</p>
            <div style="text-align: center; border-top: 1px solid #eee; padding-top: 10px;">
                x = (a · b) / c
            </div>
        </div>
    </div>

    <h3 style="color: #0f172a; font-size: 1.6rem; margin-bottom: 1.2rem;">2. Porcentajes (%)</h3>
    <p>
        El símbolo <strong>%</strong> surgió de una serie de abreviaturas de la palabra italiana "per cento" (por cien). Representa una fracción cuyo denominador es 100.
    </p>
    <div style="background: #10b981; color: white; padding: 1.5rem; border-radius: 12px; text-align: center; font-size: 1.5rem; margin: 1.5rem 0;">
        "El n por ciento de una cantidad es n/100 de dicha cantidad."
    </div>

    <h3 style="color: #0f172a; margin-top: 2.5rem;">Ejemplo de Aplicación</h3>
    <p>Si una zapatilla cuesta S/. 200 y tiene un descuento del 20%, ¿cuánto pagarás?</p>
    <div style="background: white; border: 1px solid #e2e8f0; border-radius: 12px; padding: 1.5rem; margin-top: 1rem; border-left: 5px solid #059669;">
        <ol style="margin: 0; padding-left: 1rem;">
            <li>1. Calculamos el descuento: 20/100 · 200 = 40</li>
            <li>2. Restamos del total: 200 - 40 = <span style="font-weight: 800; color: #059669;">S/. 160</span></li>
        </ol>
    </div>

    <div style="margin-top: 3rem; text-align: center; color: #94a3b8; font-size: 0.95rem; border: 1px dashed #cbd5e1; padding: 1rem; border-radius: 8px;">
        🌟 <strong>¡Felicidades!</strong> Has completado todos los niveles de Aritmética Fundamental de la Semana 1.
    </div>
</div>
`;

const EXERCISES = [
  { text: "¿Qué significa el término 'por ciento'?", options: ["Por diez", "Por cada cien", "Por mil", "Por uno"], answer: "B", order: 1 },
  { text: "Si 3 lapiceros cuestan S/. 12, ¿cuánto cuestan 10 lapiceros?", options: ["S/. 30", "S/. 40", "S/. 50", "S/. 36"], answer: "B", order: 2 },
  { text: "¿Cuál de estos documentos históricos demuestra el uso de proporciones en Egipto?", options: ["Código de Hammurabi", "Papiro de Rhind", "Manuscrito Voynich", "Tratado de Tordesillas"], answer: "B", order: 3 },
  { text: "Calcula el 50% de 250:", options: ["100", "50", "125", "150"], answer: "C", order: 4 },
  { text: "Si 4 obreros construyen una casa en 20 días, ¿cuántos días tardarán 8 obreros?", options: ["40 días", "10 días", "5 días", "15 días"], answer: "B", order: 5 },
  { text: "¿Cuál es el símbolo del porcentaje?", options: ["#", "@", "%", "&"], answer: "C", order: 6 },
  { text: "Convierte 25% a su forma decimal:", options: ["0.25", "2.5", "0.025", "25.0"], answer: "A", order: 7 },
  { text: "Si un artículo de S/. 100 sube un 10%, ¿cuál es el nuevo precio?", options: ["S/. 100", "S/. 110", "S/. 90", "S/. 101"], answer: "B", order: 8 },
  { text: "En la Regla de Tres Inversa, si una magnitud se duplica, la otra se:", options: ["Duplica", "Triplica", "Reduce a la mitad", "Mantiene igual"], answer: "C", order: 9 },
  { text: "¿A qué siglo pertenece el Papiro de Rhind aproximadamente?", options: ["Siglo XX d.C.", "Siglo XVII a.C.", "Siglo I a.C.", "Siglo X d.C."], answer: "B", order: 10 }
];

const EXAM_QUESTIONS = [
  { text: "Calcula el 18% de S/. 500 (Equivalente al IGV en Perú):", options: ["S/. 50", "S/. 80", "S/. 90", "S/. 100"], answer: "C", order: 1 },
  { text: "Un auto recorre 180km con 3 galones de gasolina. ¿Cuántos galones necesita para 300km?", options: ["4 galones", "5 galones", "6 galones", "10 galones"], answer: "B", order: 2 },
  { text: "Si el 20% de un número es 40, ¿cuál es el número total?", options: ["200", "150", "400", "100"], answer: "A", order: 3 },
  { text: "Si 6 grifos tardan 10 horas en llenar un tanque, ¿cuánto tardarán 15 grifos?", options: ["25 horas", "4 horas", "5 horas", "8 horas"], answer: "B", order: 4 },
  { text: "He pagado S/. 120 por una camisa después de un 20% de descuento. ¿Cuál era el precio original?", options: ["S/. 140", "S/. 150", "S/. 200", "S/. 180"], answer: "B", order: 5 },
  { text: "Calcula el 10% del 20% de 1000:", options: ["20", "200", "2", "10"], answer: "A", order: 6 },
  { text: "¿Qué relación hay entre dos magnitudes en una Regla de Tres Directa?", options: ["No tienen relación", "Diferencia constante", "Cociente constante", "Suma constante"], answer: "C", order: 7 },
  { text: "Si por 4 días de trabajo me pagan S/. 320, ¿cuánto me pagarán por 15 días?", options: ["S/. 1200", "S/. 1000", "S/. 1500", "S/. 800"], answer: "A", order: 8 },
  { text: "Se dice que el símbolo de porcentaje evolucionó de la palabra:", options: ["Percento", "Pro-centum", "Ciento", "División"], answer: "A", order: 9 },
  { text: "En una proporción inversa, si multiplicamos los valores de las dos magnitudes, el resultado es:", options: ["Cero", "La unidad", "Una constante", "Variable"], answer: "C", order: 10 }
];

async function populate() {
  const client = await pool.connect();
  try {
    console.log('🚀 Iniciando enriquecimiento final de Semana 1: Matemática W1C5...');

    const lessonRes = await client.query(`
      SELECT l.id FROM lessons l JOIN courses c ON c.id = l.course_id 
      WHERE c.name = 'Matemática' AND l.week = 1 AND l.order_index = 5 LIMIT 1
    `);

    if (lessonRes.rows.length === 0) {
      console.error('❌ No se encontró la lección: Matemática W1C5');
      return;
    }

    const lessonId = lessonRes.rows[0].id;
    console.log(`📍 Lección final encontrada (ID: ${lessonId}). Actualizando teoría...`);

    // 2. Actualizar Teoría
    await client.query(
      'UPDATE lessons SET theory_content = $1, title = $2 WHERE id = $3',
      [RULE_OF_THREE_THEORY, 'Clase 5: Regla de Tres, Porcentajes y su Historia', lessonId]
    );

    // 3. Limpiar preguntas
    await client.query('DELETE FROM questions WHERE lesson_id = $1', [lessonId]);

    // 4. Insertar Ejercicios (10)
    console.log('📝 Insertando 10 ejercicios finales...');
    for (const ex of EXERCISES) {
      await client.query(
        `INSERT INTO questions (id, lesson_id, type, question_text, option_a, option_b, option_c, option_d, correct_answer, order_num)
         VALUES (gen_random_uuid(), $1, $2, $3, $4, $5, $6, $7, $8, $9)`,
        [lessonId, 'exercise', ex.text, ex.options[0], ex.options[1], ex.options[2], ex.options[3], ex.answer, ex.order]
      );
    }

    // 5. Insertar Examen (10)
    console.log('🎯 Insertando 10 preguntas de examen final de semana...');
    for (const q of EXAM_QUESTIONS) {
      await client.query(
        `INSERT INTO questions (id, lesson_id, type, question_text, option_a, option_b, option_c, option_d, correct_answer, order_num)
         VALUES (gen_random_uuid(), $1, $2, $3, $4, $5, $6, $7, $8, $9)`,
        [lessonId, 'exam', q.text, q.options[0], q.options[1], q.options[2], q.options[3], q.answer, q.order]
      );
    }

    console.log('✅ SEMANA 1 COMPLETADA AL NIVEL MASTER.');

  } catch (err) {
    console.error('❌ Error:', err.message);
  } finally {
    client.release();
    await pool.end();
  }
}

populate();
