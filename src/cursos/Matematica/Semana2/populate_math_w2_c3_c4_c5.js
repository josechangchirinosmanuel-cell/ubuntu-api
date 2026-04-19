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

const PLANTEO_W2C3_THEORY = `
<div style="font-family: 'Inter', sans-serif; color: #1e293b; line-height: 1.8;">
    <h2 style="color: #ea580c; font-size: 2.2rem; margin-bottom: 1.5rem; border-bottom: 3px solid #ffedd5; padding-bottom: 0.5rem;">
        Planteo de Ecuaciones: Traduciendo la Realidad
    </h2>
    
    <p style="font-size: 1.1rem; margin-bottom: 2rem;">
        Saber resolver una ecuación es importante, pero saber <strong>crearla</strong> a partir de un problema real es la verdadera habilidad del matemático. El planteo de ecuaciones consiste en traducir el <em>lenguaje verbal</em> al <em>lenguaje matemático</em>.
    </p>

    <div style="background: #fff7ed; border: 1px solid #ffedd5; border-radius: 16px; padding: 2rem; margin-bottom: 2.5rem;">
        <h3 style="color: #9a3412; margin-top: 0; font-size: 1.5rem;">📜 Diccionario de Traducción</h3>
        <table style="width: 100%; border-collapse: collapse; margin-top: 1rem;">
            <thead>
                <tr style="background: #fed7aa;">
                    <th style="padding: 10px; border: 1px solid #fdba74;">Lenguaje Verbal</th>
                    <th style="padding: 10px; border: 1px solid #fdba74;">Lenguaje Matemático</th>
                </tr>
            </thead>
            <tbody>
                <tr><td style="padding: 10px; border: 1px solid #fed7aa;">Un número cualquiera</td><td style="padding: 10px; border: 1px solid #fed7aa; font-weight: bold;">x</td></tr>
                <tr><td style="padding: 10px; border: 1px solid #fed7aa;">El doble de un número</td><td style="padding: 10px; border: 1px solid #fed7aa; font-weight: bold;">2x</td></tr>
                <tr><td style="padding: 10px; border: 1px solid #fed7aa;">Un número aumentado en 5</td><td style="padding: 10px; border: 1px solid #fed7aa; font-weight: bold;">x + 5</td></tr>
                <tr><td style="padding: 10px; border: 1px solid #fed7aa;">Dos números consecutivos</td><td style="padding: 10px; border: 1px solid #fed7aa; font-weight: bold;">x , x+1</td></tr>
                <tr><td style="padding: 10px; border: 1px solid #fed7aa;">El exceso de A sobre B es 10</td><td style="padding: 10px; border: 1px solid #fed7aa; font-weight: bold;">A - B = 10</td></tr>
            </tbody>
        </table>
    </div>

    <h3 style="color: #0f172a; font-size: 1.6rem; margin-bottom: 1.2rem;">Método de Resolución Maestro</h3>
    <ol style="margin-bottom: 2rem;">
        <li style="margin-bottom: 0.8rem;"><strong>Lectura Comprensiva:</strong> Identifica qué te piden (la incógnita).</li>
        <li style="margin-bottom: 0.8rem;"><strong>Identificación de Datos:</strong> Organiza la información.</li>
        <li style="margin-bottom: 0.8rem;"><strong>Planteo:</strong> Escribe la ecuación que relaciona los datos.</li>
        <li style="margin-bottom: 0.8rem;"><strong>Resolución:</strong> Despeja la X.</li>
        <li style="margin-bottom: 0.8rem;"><strong>Verificación:</strong> ¿Tiene sentido el resultado?</li>
    </ol>

    <div style="background: white; border: 5px solid #ffedd5; border-radius: 12px; padding: 1.5rem;">
        <p style="margin: 0; font-weight: 700;">Tip de Oro:</p>
        <p style="margin: 0.5rem 0;">"La coma (,) en el lenguaje verbal separa ideas. No es lo mismo 'El doble, de un número aumentado en 5' que 'El doble de un número aumentado en 5'."</p>
    </div>
</div>
`;

const SISTEMAS_W2C4_THEORY = `
<div style="font-family: 'Inter', sans-serif; color: #1e293b; line-height: 1.8;">
    <h2 style="color: #7c3aed; font-size: 2.2rem; margin-bottom: 1.5rem; border-bottom: 3px solid #ddd6fe; padding-bottom: 0.5rem;">
        Sistemas de Ecuaciones: Dos Incógnitas, Un Destino
    </h2>
    
    <p style="font-size: 1.1rem; margin-bottom: 2rem;">
        A veces, una sola variable no es suficiente. Cuando tenemos dos valores desconocidos y dos pistas (ecuaciones), estamos ante un <strong>Sistema de Ecuaciones Lineales 2x2</strong>.
    </p>

    <div style="background: #f5f3ff; border: 1px solid #ddd6fe; border-radius: 16px; padding: 2rem; margin-bottom: 2.5rem;">
        <h3 style="color: #5b21b6; margin-top: 0; font-size: 1.5rem;">🏛️ Leibniz y el Origen de las Matrices</h3>
        <p>
            Aunque los chinos ya resolvían sistemas hace 2000 años, fue <strong>Gottfried Wilhelm Leibniz</strong> (siglo XVII), uno de los creadores del cálculo, quien formalizó el uso de sistemas lineales para resolver problemas de física. Más tarde, **Gabriel Cramer** desarrolló su famosa regla basada en determinantes que hoy usamos en computación.
        </p>
    </div>

    <h3 style="color: #0f172a; font-size: 1.6rem; margin-bottom: 1.2rem;">Los 3 Métodos Clásicos</h3>
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1rem; margin-bottom: 2.5rem;">
        <div style="background: white; border: 2px solid #ddd6fe; padding: 1rem; border-radius: 12px;">
            <strong style="color: #7c3aed;">Sustitución:</strong> Despejas una letra en una ecuación y la "metes" en la otra.
        </div>
        <div style="background: white; border: 2px solid #ddd6fe; padding: 1rem; border-radius: 12px;">
            <strong style="color: #7c3aed;">Igualación:</strong> Despejas la misma letra en ambas y las igualas.
        </div>
        <div style="background: white; border: 2px solid #ddd6fe; padding: 1rem; border-radius: 12px;">
            <strong style="color: #7c3aed;">Reducción:</strong> Sumas o restas las ecuaciones para "eliminar" una letra. (El método más rápido).
        </div>
    </div>

    <div style="background: #1e293b; color: white; padding: 2rem; border-radius: 12px;">
        <p style="margin-top: 0; font-weight: 700; color: #a78bfa;">Visualización Gráfica:</p>
        <p>Resolver un sistema 2x2 es hallar el <strong>punto exacto donde dos rectas se cruzan</strong> en un mapa. Ese punto (x, y) es la única solución que satisface ambas leyes geométricas.</p>
    </div>
</div>
`;

const REPASO_W2C5_THEORY = `
<div style="font-family: 'Inter', sans-serif; color: #1e293b; line-height: 1.8;">
    <h2 style="color: #b91c1c; font-size: 2.2rem; margin-bottom: 1.5rem; border-bottom: 3px solid #fecaca; padding-bottom: 0.5rem;">
        Repaso Maestro de Álgebra: Consolidando el Poder
    </h2>
    
    <p style="font-size: 1.1rem; margin-bottom: 2rem;">
        ¡Has llegado al final de la Semana 2! Hemos pasado de entender qué es una variable a resolver complejos sistemas de ecuaciones. Esta clase es un resumen ejecutivo de las herramientas de alto nivel que has adquirido.
    </p>

    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; margin-bottom: 2.5rem;">
        <div style="background: #fff1f2; padding: 1.5rem; border-radius: 16px; border: 1px solid #fecaca;">
            <h4 style="color: #9f1239; margin-top: 0;">Resumen Teórico</h4>
            <ul style="padding-left: 1.2rem; font-size: 0.95rem;">
                <li><strong>Monomios:</strong> La unidad básica.</li>
                <li><strong>Ecuaciones:</strong> El equilibrio de la balanza.</li>
                <li><strong>Planteo:</strong> La traducción lógica.</li>
                <li><strong>Sistemas:</strong> La intersección de mundos.</li>
            </ul>
        </div>
        <div style="background: #f0f9ff; padding: 1.5rem; border-radius: 16px; border: 1px solid #bae6fd;">
            <h4 style="color: #0c4a6e; margin-top: 0;">Próximos Pasos</h4>
            <p style="font-size: 0.95rem;">En la Semana 3 nos adentraremos en la **Geometría y Trigonometría**, donde usaremos todo el álgebra aprendida para medir el espacio y las estrellas.</p>
        </div>
    </div>

    <div style="text-align: center; padding: 2rem; background: #fafafa; border: 2px dashed #ddd; border-radius: 12px;">
        <p style="font-size: 1.2rem; font-weight: 700; color: #334155;">"No te preocupes por tus dificultades en matemáticas; te aseguro que las mías son aún mayores."</p>
        <p style="color: #64748b;">— Albert Einstein</p>
    </div>
</div>
`;

// PREGUNTAS CLASE 3 (Planteo)
const W2C3_QUESTIONS = {
  ex: [
    { text: "Traduce: 'El triple de un número aumentado en 10'.", options: ["3(x+10)", "3x+10", "x³+10", "30x"], answer: "B", order: 1 },
    { text: "Traduce: 'La suma de tres números consecutivos'.", options: ["3x", "x + x + x", "x + (x+1) + (x+2)", "3(x+1)"], answer: "C", order: 2 },
    { text: "En planteo de ecuaciones, la palabra 'es' o 'equivale' significa:", options: ["Más (+)", "Menos (-)", "Igual (=)", "Por (x)"], answer: "C", order: 3 },
    { text: "Si el exceso de A sobre B es 5, la ecuación es:", options: ["A+B=5", "A-B=5", "A/B=5", "B-A=5"], answer: "B", order: 4 },
    { text: "Traduce: 'La mitad de un número disminuido en 8'.", options: ["x/2 - 8", "(x-8)/2", "x - 8/2", "x - 4"], answer: "A", order: 5 },
    { text: "¿Qué indica una coma en un enunciado matemático?", options: ["Multiplicación", "Una pausa que separa operaciones", "Indica potencia", "No significa nada"], answer: "B", order: 6 },
    { text: "Traduce: 'El doble, de un número aumentado en 4'.", options: ["2x + 4", "2(x + 4)", "x² + 4", "x/2 + 4"], answer: "B", order: 7 },
    { text: "Si x representa mi edad actual, ¿cómo represento mi edad hace 5 años?", options: ["x+5", "5x", "x-5", "x/5"], answer: "C", order: 8 },
    { text: "Traduce: 'Un número es a otro como 2 es a 3'.", options: ["x+y = 2/3", "x/y = 2/3", "2x = 3y", "x-y = 2/3"], answer: "B", order: 9 },
    { text: "Primer paso fundamental para resolver un problema de planteo:", options: ["Operar", "Leer y comprender", "Despejar X", "Verificar"], answer: "B", order: 10 }
  ],
  exam: [
    { text: "La suma de dos números es 40 y su diferencia es 10. Halla el mayor.", options: ["20", "25", "30", "15"], answer: "B", order: 1 },
    { text: "Tres cestos contienen 575 manzanas. El primero tiene 10 más que el segundo... ¿Qué tema es?", options: ["Aritmética simple", "Planteo de ecuaciones", "Fracciones", "Sistemas 2x2"], answer: "B", order: 2 },
    { text: "Si el doble de un número, más su triple, es igual a 100. ¿Cuál es el número?", options: ["20", "25", "10", "50"], answer: "A", order: 3 },
    { text: "La suma de tres números consecutivos es 33. ¿Cuál es el mayor?", options: ["10", "11", "12", "13"], answer: "C", order: 4 },
    { text: "Un padre tiene 40 años y su hijo 10. ¿Dentro de cuántos años el padre tendrá el triple que el hijo?", options: ["10", "2", "5", "15"], answer: "C", order: 5 },
    { text: "El perímetro de un rectángulo es 40m. Si el largo es el triple del ancho, ¿cuánto mide el ancho?", options: ["5m", "10m", "15m", "20m"], answer: "A", order: 6 },
    { text: "Un número excede a 20 tanto como es excedido por 50. Halla el número.", options: ["30", "35", "40", "45"], answer: "B", order: 7 },
    { text: "El lenguaje verbal 'El cuadrado de un número mas 1' es:", options: ["2x + 1", "x² + 1", "(x+1)²", "x/2 + 1"], answer: "B", order: 8 },
    { text: "¿Qué matemático antiguo registró problemas de distribución en el Papiro de Rhind?", options: ["Egipcios anónimos", "Euclides", "Newton", "Leibniz"], answer: "A", order: 9 },
    { text: "Dos números suman 15 y su producto es 56. ¿Cuáles son?", options: ["10 y 5", "8 y 7", "9 y 6", "11 y 4"], answer: "B", order: 10 }
  ]
};

// PREGUNTAS CLASE 4 (Sistemas 2x2)
const W2C4_QUESTIONS = {
  ex: [
    { text: "¿Qué significa resolver un sistema 2x2 gráficamente?", options: ["Dibujar una cara", "Hallar la intersección de dos rectas", "Sumar áreas", "Medir una pendiente"], answer: "B", order: 1 },
    { text: "En el método de Sustitución, ¿qué se hace primero?", options: ["Sumar ecuaciones", "Despejar una variable en una ecuación", "Igualar a cero", "Dibujar gráficas"], answer: "B", order: 2 },
    { text: "¿Cuál es el método de Leibniz y Cramer relacionado con sistemas?", options: ["Regla de Tres", "Matrices y Determinantes", "Derivadas", "Integrales"], answer: "B", order: 3 },
    { text: "Resuelve: x+y=10, x-y=2. ¿Cuánto vale x?", options: ["4", "5", "6", "8"], answer: "C", order: 4 },
    { text: "¿A qué autor se le asocia con la Regla de los Determinantes?", options: ["Leibniz", "Cramer", "Newton", "Descartes"], answer: "B", order: 5 },
    { text: "En x+y=5 y 2x+2y=10, el sistema tiene:", options: ["Una solución", "Cero soluciones", "Infinitas soluciones", "Solución negativa"], answer: "C", order: 6 },
    { text: "Método que consiste en multiplicar una ecuación para eliminar una variable:", options: ["Reducción", "Sustitución", "Igualación", "Tanteo"], answer: "A", order: 7 },
    { text: "Si x=2 en x+y=10, ¿cuánto vale y?", options: ["2", "12", "8", "5"], answer: "C", order: 8 },
    { text: "Un sistema sin solución se llama:", options: ["Compatible", "Inconsistente / Incompatible", "Determinado", "Trinómico"], answer: "B", order: 9 },
    { text: "Gottfried Leibniz vivió en el siglo:", options: ["XV", "XVI", "XVII", "XX"], answer: "C", order: 10 }
  ],
  exam: [
    { text: "Resuelve: 2x + y = 7, x - y = 2. Halla y:", options: ["3", "1", "2", "0"], answer: "B", order: 1 },
    { text: "En un corral hay 20 cabezas y 60 patas entre pollos y conejos. ¿Cuántos conejos hay?", options: ["10", "15", "5", "8"], answer: "A", order: 2 },
    { text: "Halla (x+y) si: x+2y=8, 2x+y=7", options: ["3", "5", "7", "6"], answer: "B", order: 3 },
    { text: "Resuelve por reducción: 3x+2y=12, 5x-2y=4. Halla x:", options: ["1", "2", "3", "4"], answer: "B", order: 4 },
    { text: "Si un sistema tiene una única solución, es un sistema:", options: ["Incompatible", "Compatible Determinado", "Compatible Indeterminado", "Cuadrático"], answer: "B", order: 5 },
    { text: "Halla x si: 10x+5y=50, 2x+y=10", options: ["5", "2", "Infinitas soluciones", "Ninguna"], answer: "C", order: 6 },
    { text: "La suma de dos números es 15 y el doble del primero menos el segundo es 3. Halla el primero.", options: ["6", "10", "5", "9"], answer: "A", order: 7 },
    { text: "En 2x-y=4, si x=3, ¿y vale?", options: ["2", "1", "-2", "10"], answer: "A", order: 8 },
    { text: "Un sistema 2x2 tiene este nombre porque tiene:", options: ["2 números", "2 ecuaciones y 2 incógnitas", "4 soluciones", "2 potencias"], answer: "B", order: 9 },
    { text: "Resuelve: y=x, x+y=10. ¿Cuánto vale x?", options: ["10", "5", "0", "2"], answer: "B", order: 10 }
  ]
};

// PREGUNTAS CLASE 5 (Repaso)
const W2C5_QUESTIONS = {
  ex: [
    { text: "Repaso: ¿Cuál es el grado de '3x²y'?", options: ["2", "3", "1", "6"], answer: "B", order: 1 },
    { text: "Si 5(x-1) = 20, x es:", options: ["4", "3", "5", "6"], answer: "C", order: 2 },
    { text: "¿Qué autor dijo que el álgebra era 'generosa'?", options: ["Einstein", "D'Alembert", "Gauss", "Newton"], answer: "B", order: 3 },
    { text: "Cero elevado a la cero es:", options: ["1", "0", "Indeterminado", "Infinito"], answer: "C", order: 4 },
    { text: "Si x/2 + x/3 = 5, ¿cuánto vale x?", options: ["6", "10", "5", "30"], answer: "A", order: 5 },
    { text: "¿Cómo se llama el resultado de una potencia?", options: ["Base", "Exponente", "Potencia", "Raíz"], answer: "C", order: 6 },
    { text: "Axioma: Si multiplico una igualdad por cero, ¿qué pasa?", options: ["Se mantiene", "Se vuelve 0=0", "Se invierte", "Error"], answer: "B", order: 7 },
    { text: "Reducir: -a - a - a", options: ["-3a", "a³", "-a³", "0"], answer: "A", order: 8 },
    { text: "¿Qué filósofo/matemático perfeccionó la notación exponencial?", options: ["Chuquet", "Descartes", "Pitágoras", "Platón"], answer: "B", order: 9 },
    { text: "El lenguaje matemático de 'El triple de un número' es:", options: ["x+3", "3x", "x³", "3/x"], answer: "B", order: 10 }
  ],
  exam: [
    { text: "Desafío: Halla x en √(2x + 1) = 5", options: ["12", "24", "13", "11"], answer: "A", order: 1 },
    { text: "¿Cuál es el valor numérico de x² + 2x + 1 si x = 9?", options: ["81", "100", "90", "121"], answer: "B", order: 2 },
    { text: "Resuelve el sistema: x+y=20, 2x+y=30. Halla (x·y)", options: ["100", "200", "50", "300"], answer: "A", order: 3 },
    { text: "La edad de Juan es el doble de la de Pedro y suman 45. ¿Edad de Juan?", options: ["15", "30", "20", "25"], answer: "B", order: 4 },
    { text: "Calcula el 20% del valor de x si 5x=100:", options: ["20", "4", "5", "2"], answer: "B", order: 5 },
    { text: "Un trinomio cuadrado perfecto es de grado:", options: ["1", "2", "3", "4"], answer: "B", order: 6 },
    { text: "Si 2ˣ = 32, ¿cuánto vale x?", options: ["4", "5", "6", "16"], answer: "B", order: 7 },
    { text: "La suma de dos números es S y su diferencia es D. El número menor es:", options: ["(S+D)/2", "(S-D)/2", "S-D", "2S-D"], answer: "B", order: 8 },
    { text: "Albert Einstein tenía dificultades en:", options: ["Física", "Matemáticas (según su cita)", "Idiomas", "Dibujo"], answer: "B", order: 9 },
    { text: "Si completas esta semana, ¿qué tema sigue en la Semana 3?", options: ["Más Álgebra", "Geometría y Trigonometría", "Historia", "Cocina"], answer: "B", order: 10 }
  ]
};

async function updateLesson(client, week, order, theory, title, questionsObj) {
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

    for (const q of questionsObj.ex) {
        await client.query(
          `INSERT INTO questions (id, lesson_id, type, question_text, option_a, option_b, option_c, option_d, correct_answer, order_num)
           VALUES (gen_random_uuid(), $1, $2, $3, $4, $5, $6, $7, $8, $9)`,
          [lessonId, 'exercise', q.text, q.options[0], q.options[1], q.options[2], q.options[3], q.answer, q.order]
        );
    }
    for (const q of questionsObj.exam) {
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
    console.log('🚀 Iniciando Cierre de Semana 2 Master...');
    
    await updateLesson(client, 2, 3, PLANTEO_W2C3_THEORY, 'Clase 3: Planteo de Ecuaciones - El Arte de Traducir el Mundo', W2C3_QUESTIONS);
    await updateLesson(client, 2, 4, SISTEMAS_W2C4_THEORY, 'Clase 4: Sistemas de Ecuaciones 2x2 - Intersección de Variables', W2C4_QUESTIONS);
    await updateLesson(client, 2, 5, REPASO_W2C5_THEORY, 'Clase 5: Repaso Maestro y Consolidación Semanal de Álgebra', W2C5_QUESTIONS);

    console.log('✅ SEMANA 2 COMPLETADA AL 100%.');
  } catch (err) {
    console.error('❌ Error:', err.message);
  } finally {
    client.release();
    await pool.end();
  }
}

populate();
