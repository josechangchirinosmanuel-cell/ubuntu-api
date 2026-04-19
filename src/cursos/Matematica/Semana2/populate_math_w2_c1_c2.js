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

const ALGEBRA_W2C1_THEORY = `
<div style="font-family: 'Inter', sans-serif; color: #1e293b; line-height: 1.8;">
    <h2 style="color: #4338ca; font-size: 2.2rem; margin-bottom: 1.5rem; border-bottom: 3px solid #c7d2fe; padding-bottom: 0.5rem;">
        Introducción al Álgebra: El Lenguaje de las Variables
    </h2>
    
    <p style="font-size: 1.1rem; margin-bottom: 2rem;">
        Si la aritmética es el estudio de los números, el <strong>Álgebra</strong> es el estudio de las relaciones. Aquí dejamos de trabajar solo con valores fijos para introducir <strong>variables</strong> (letras) que representan cualquier número posible.
    </p>

    <div style="background: #fdf2f8; border: 1px solid #fbcfe8; border-radius: 16px; padding: 2rem; margin-bottom: 2.5rem;">
        <h3 style="color: #9d174d; margin-top: 0; font-size: 1.5rem;">📖 Historia: Diofanto de Alejandría</h3>
        <p>
            Conocido como el "Padre del Álgebra", <strong>Diofanto</strong> (siglo III d.C.) fue uno de los primeros en utilizar símbolos abreviados para variables en su obra <em>Arithmetica</em>. Antes de él, todo el álgebra se escribía con palabras (álgebra retórica). Su transición hacia el álgebra sincopada permitió avances increíbles en la resolución de problemas abstractos.
        </p>
    </div>

    <h3 style="color: #0f172a; font-size: 1.6rem; margin-bottom: 1.2rem;">1. Elementos de una Expresión Algebráica</h3>
    <p>Una expresión como <code style="background: #f1f5f9; padding: 2px 6px; border-radius: 4px;">-5x²</code> se compone de:</p>
    <ul style="margin-bottom: 2rem;">
        <li><strong>Signo:</strong> (-)</li>
        <li><strong>Coeficiente:</strong> (5)</li>
        <li><strong>Variable o Parte Literal:</strong> (x)</li>
        <li><strong>Exponente:</strong> (2) - Indica el <em>grado</em> del término.</li>
    </ul>

    <h3 style="color: #0f172a; font-size: 1.6rem; margin-bottom: 1.2rem;">2. El Concepto de Polinomio</h3>
    <p>Un polinomio es la suma organizada de varios monomios. El método fundamental para operar con ellos es la <strong>Reducción de Términos Semejantes</strong>: solo podemos sumar o restar términos que tengan la <em>misma variable</em> y el <em>mismo exponente</em>.</p>
    
    <div style="background: #1e293b; color: white; padding: 1.5rem; border-radius: 12px; text-align: center; font-size: 1.5rem; margin: 1.5rem 0;">
        <span style="color: #fbbf24;">3x</span> + <span style="color: #60a5fa;">5y</span> + <span style="color: #fbbf24;">2x</span> = <span style="color: #fbbf24; font-weight: 800;">5x</span> + <span style="color: #60a5fa;">5y</span>
    </div>

    <div style="margin-top: 3rem; border-left: 4px solid #4338ca; padding-left: 1rem; color: #64748b; font-style: italic;">
        "El álgebra es generosa; a menudo da más de lo que se le pide." — Jean d'Alembert
    </div>
</div>
`;

const EQUATIONS_W2C2_THEORY = `
<div style="font-family: 'Inter', sans-serif; color: #1e293b; line-height: 1.8;">
    <h2 style="color: #15803d; font-size: 2.2rem; margin-bottom: 1.5rem; border-bottom: 3px solid #bbf7d0; padding-bottom: 0.5rem;">
        Ecuaciones de Primer Grado: El Arte de Despejar
    </h2>
    
    <p style="font-size: 1.1rem; margin-bottom: 2rem;">
        Una <strong>ecuación</strong> es una igualdad donde hay un valor desconocido llamado <em>incógnita</em>. Resolver una ecuación es como equilibrar una balanza: lo que hagas en un lado, debes hacerlo en el otro.
    </p>

    <div style="background: #f0fdf4; border: 1px solid #dcfce7; border-radius: 16px; padding: 2rem; margin-bottom: 2.5rem;">
        <h3 style="color: #166534; margin-top: 0; font-size: 1.5rem;">⚖️ El Método de la Balanza</h3>
        <p>
            Para "despejar" la X, utilizamos el método de la trasposición de términos, basado en los axiomas de la igualdad de <strong>Euclides</strong>:
        </p>
        <ul style="padding-left: 1.2rem;">
            <li>Si suma en un lado, pasa al otro <strong>restando</strong>.</li>
            <li>Si resta, pasa <strong>sumando</strong>.</li>
            <li>Si multiplica, pasa <strong>dividiendo</strong>.</li>
            <li>Si divide, pasa <strong>multiplicando</strong>.</li>
        </ul>
    </div>

    <h3 style="color: #0f172a; font-size: 1.6rem; margin-bottom: 1.2rem;">Ejemplo Maestro Paso a Paso</h3>
    <p>Resuelve: <strong>3x + 5 = 20</strong></p>
    
    <div style="background: white; border: 1px solid #e2e8f0; border-radius: 12px; padding: 1.5rem; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1);">
        <ol style="margin: 0; padding-left: 1.5rem;">
            <li style="margin-bottom: 1rem;">
                <strong>Mover la constante:</strong> El +5 pasa restando.<br/>
                <code>3x = 20 - 5</code> → <code>3x = 15</code>
            </li>
            <li style="margin-bottom: 1rem;">
                <strong>Mover el coeficiente:</strong> El 3 está multiplicando, pasa dividiendo.<br/>
                <code>x = 15 / 3</code>
            </li>
            <li>
                <strong>Resultado:</strong> <span style="color: #15803d; font-weight: 800; font-size: 1.3rem;">x = 5</span>
            </li>
        </ol>
    </div>

    <h3 style="color: #0f172a; margin-top: 2.5rem;">¿Y por qué "Primer Grado"?</h3>
    <p>
        Se llaman así porque el exponente máximo de la incógnita es <strong>1</strong>. Estas ecuaciones siempre representan rectas en el plano cartesiano y son la base de modelos predictivos en economía y física.
    </p>
</div>
`;

// Preguntas Clase 1 (Expresiones)
const W2C1_EXERCISES = [
  { text: "¿A quién se le conoce como el 'Padre del Álgebra'?", options: ["Newton", "Diofanto de Alejandría", "Euclides", "Pitágoras"], answer: "B", order: 1 },
  { text: "En el término -7y³, ¿cuál es el coeficiente?", options: ["y", "-7", "3", "7"], answer: "B", order: 2 },
  { text: "Reduce: 2x + 3x + 5x", options: ["10x", "10x³", "30x", "5x"], answer: "A", order: 3 },
  { text: "¿Qué parte de un término algebráico indica su grado?", options: ["El signo", "El coeficiente", "El exponente", "La variable"], answer: "C", order: 4 },
  { text: "Reduce: 5a + 2b - 3a + b", options: ["2a + 3b", "8a + 3b", "2a + b", "5ab"], answer: "A", order: 5 },
  { text: "¿Qué significa 'álgebra sincopada'?", options: ["Álgebra con dibujos", "Uso de abreviaturas para variables", "Álgebra solo con palabras", "Álgebra de alto nivel"], answer: "B", order: 6 },
  { text: "Calcula el Valor Numérico de '2x + 5' si x = 3:", options: ["10", "11", "13", "8"], answer: "B", order: 7 },
  { text: "Dos términos son 'semejantes' si tienen:", options: ["El mismo signo", "El mismo coeficiente", "La misma parte literal y exponente", "La misma letra distinta"], answer: "C", order: 8 },
  { text: "En el monomio 4x²y, el grado relativo respecto a 'y' es:", options: ["2", "4", "1", "3"], answer: "C", order: 9 },
  { text: "El nombre de la obra principal de Diofanto es:", options: ["Elementos", "Al-Jabr", "Arithmetica", "Principia"], answer: "C", order: 10 }
];

const W2C1_EXAM = [
  { text: "Reduce la expresión: 10x² - 4x² + 2x - x", options: ["6x² + x", "6x² + 2x", "8x² + x", "7x"], answer: "A", order: 1 },
  { text: "Halla el valor numérico de a² + b² si a=3 y b=4:", options: ["7", "14", "25", "49"], answer: "C", order: 2 },
  { text: "Un polinomio de dos términos se llama:", options: ["Monomio", "Binomio", "Trinomio", "Ecuación"], answer: "B", order: 3 },
  { text: "¿Cuál es el grado absoluto de 5x³y⁴?", options: ["3", "4", "7", "12"], answer: "C", order: 4 },
  { text: "Reduce: (x + y) + (x - y)", options: ["2x", "2y", "x² - y²", "0"], answer: "A", order: 5 },
  { text: "Si x = -1, ¿cuánto vale 3x²?", options: ["-3", "3", "9", "-1"], answer: "B", order: 6 },
  { text: "La palabra 'Álgebra' proviene del término árabe 'Al-Jabr' que significa:", options: ["Número", "Restauración o Reducción", "Cálculo", "Igualdad"], answer: "B", order: 7 },
  { text: "Evalúa x³ + 1 para x=2:", options: ["7", "9", "5", "8"], answer: "B", order: 8 },
  { text: "Grado de un polinomio constante (ej. f(x)=5):", options: ["1", "0", "Indefinido", "5"], answer: "B", order: 9 },
  { text: "Un término con variable en el denominador (ej. 1/x) se considera:", options: ["Monomio", "Término Fraccionario", "Polinomio", "Entero"], answer: "B", order: 10 }
];

// Preguntas Clase 2 (Ecuaciones)
const W2C2_EXERCISES = [
  { text: "En la ecuación x + 10 = 25, ¿cuánto vale x?", options: ["35", "15", "10", "20"], answer: "B", order: 1 },
  { text: "Si 2x = 12, el valor de x es:", options: ["24", "6", "10", "14"], answer: "B", order: 2 },
  { text: "¿Cómo se llama el valor desconocido en una ecuación?", options: ["Variable", "Incógnita", "Factor", "Producto"], answer: "B", order: 3 },
  { text: "Resuelve: x / 3 = 7", options: ["21", "10", "4", "3/7"], answer: "A", order: 4 },
  { text: "Axioma de igualdad: Si sumo algo al lado izquierdo, debo:", options: ["Restarlo a la derecha", "Multiplicarlo", "Sumar lo mismo a la derecha", "No hacer nada"], answer: "C", order: 5 },
  { text: "Resuelve: 3x - 1 = 8", options: ["3", "2", "9", "7"], answer: "A", order: 6 },
  { text: "Si x - 5 = -2, entonces x es:", options: ["3", "-7", "7", "-3"], answer: "A", order: 7 },
  { text: "En 4(x + 1) = 12, primero aplicamos:", options: ["Suma", "División", "Propiedad Distributiva", "Resta"], answer: "C", order: 8 },
  { text: "¿Por qué se llaman de 'Primer Grado'?", options: ["Son las más fáciles", "El mayor exponente es 1", "Tienen una sola solución", "Se ven en primer grado"], answer: "B", order: 9 },
  { text: "La ecuación 0x = 5 tiene:", options: ["Una solución", "Infinitas", "Ninguna solución", "Solución cero"], answer: "C", order: 10 }
];

const W2C2_EXAM = [
  { text: "Resuelve: 5x + 10 = 2x + 25", options: ["5", "3", "7", "15"], answer: "A", order: 1 },
  { text: "El lenguaje verbal 'El doble de un número aumentado en 4' se escribe:", options: ["2x + 4", "2(x + 4)", "x² + 4", "x/2 + 4"], answer: "A", order: 1 }, // Note: order_num usually starts at 1, but let's fix it below.
  { text: "Resuelve: 2(x - 3) = 10", options: ["8", "13", "5", "11"], answer: "A", order: 3 },
  { text: "Si x + x + x = 18, x vale:", options: ["3", "6", "9", "18"], answer: "B", order: 4 },
  { text: "Un número sumado con su mitad da 15. ¿Cuál es el número?", options: ["5", "10", "7.5", "12"], answer: "B", order: 5 },
  { text: "Resuelve: x/4 + 2 = 5", options: ["12", "28", "3", "7"], answer: "A", order: 6 },
  { text: "La balanza de la ecuación se mantiene en equilibrio si:", options: ["Operamos solo un lado", "Operamos ambos lados por igual", "Cambiamos de variable", "Borramos el término"], answer: "B", order: 7 },
  { text: "Si 10 - x = 4, ¿cuánto es x?", options: ["14", "6", "-6", "4"], answer: "B", order: 8 },
  { text: "Resuelve: 4x = 2x + 10", options: ["10", "5", "2", "2.5"], answer: "B", order: 9 },
  { text: "¿A quién se le atribuye la sistematización de las ecuaciones cuadráticas (precursoras)?", options: ["Al-Juarisimi", "Pitágoras", "Einstein", "Arquímedes"], answer: "A", order: 10 }
];

async function updateLesson(client, week, order, theory, title, exercises, exam) {
    const lessonRes = await client.query(`
      SELECT l.id FROM lessons l JOIN courses c ON c.id = l.course_id 
      WHERE c.name = 'Matemática' AND l.week = $1 AND l.order_index = $2 LIMIT 1
    `, [week, order]);

    if (lessonRes.rows.length === 0) {
      console.error(`❌ No se encontró la lección: W${week}C${order}`);
      return;
    }

    const lessonId = lessonRes.rows[0].id;
    await client.query('UPDATE lessons SET theory_content = $1, title = $2 WHERE id = $3', [theory, title, lessonId]);
    await client.query('DELETE FROM questions WHERE lesson_id = $1', [lessonId]);

    for (const q of exercises) {
        await client.query(
          `INSERT INTO questions (id, lesson_id, type, question_text, option_a, option_b, option_c, option_d, correct_answer, order_num)
           VALUES (gen_random_uuid(), $1, $2, $3, $4, $5, $6, $7, $8, $9)`,
          [lessonId, 'exercise', q.text, q.options[0], q.options[1], q.options[2], q.options[3], q.answer, q.order]
        );
    }
    for (const q of exam) {
        await client.query(
          `INSERT INTO questions (id, lesson_id, type, question_text, option_a, option_b, option_c, option_d, correct_answer, order_num)
           VALUES (gen_random_uuid(), $1, $2, $3, $4, $5, $6, $7, $8, $9)`,
          [lessonId, 'exam', q.text, q.options[0], q.options[1], q.options[2], q.options[3], q.answer, q.order]
        );
    }
    console.log(`✅ W${week}C${order} Enriquecida.`);
}

async function populate() {
  const client = await pool.connect();
  try {
    console.log('🚀 Iniciando Mega-Enriquecimiento Semana 2...');
    
    await updateLesson(client, 2, 1, ALGEBRA_W2C1_THEORY, 'Clase 1: El Lenguaje del Álgebra y los Polinomios', W2C1_EXERCISES, W2C1_EXAM);
    await updateLesson(client, 2, 2, EQUATIONS_W2C2_THEORY, 'Clase 2: Ecuaciones de Primer Grado - Despejando la Incógnita', W2C2_EXERCISES, W2C2_EXAM);

    console.log('✅ PROCESO FINALIZADO EXITOSAMENTE.');
  } catch (err) {
    console.error('❌ Error:', err.message);
  } finally {
    client.release();
    await pool.end();
  }
}

populate();
