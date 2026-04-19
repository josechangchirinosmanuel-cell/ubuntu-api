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

const THEORIES = {
  c1: `
    <div style="font-family: 'Inter', sans-serif; color: #1e293b; line-height: 1.8;">
        <h2 style="color: #0ea5e9; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 3px solid #bae6fd; padding-bottom: 0.5rem;">
            Clase 1: El Sustantivo y el Adjetivo
        </h2>
        <p style="font-size: 1.1rem; margin-bottom: 2rem;">
            Los sustantivos nombran la realidad, mientras que los adjetivos la califican o determinan. Son los pilares del Sintagma Nominal.
        </p>

        <h3 style="color: #0369a1;">1. El Sustantivo (Nombre)</h3>
        <p>Es una categoría gramatical variable que designa seres, objetos o ideas. Tiene accidentes de <strong>género</strong> y <strong>número</strong>.</p>
        <div style="background: #f0f9ff; padding: 1rem; border-radius: 8px; margin-bottom: 1.5rem;">
            <strong>Ejemplos:</strong> Justicia (abstracto), Jauría (colectivo), Lima (propio).
        </div>

        <h3 style="color: #0369a1;">2. El Adjetivo Calificativo</h3>
        <p>Aporta características al sustantivo. Sus grados son:</p>
        <ul>
            <li><strong>Positivo:</strong> Casa grande.</li>
            <li><strong>Comparativo:</strong> Más grande que.</li>
            <li><strong>Superlativo:</strong> Grandísimo / Muy grande.</li>
        </ul>
    </div>
  `,
  c2: `
    <div style="font-family: 'Inter', sans-serif; color: #1e293b; line-height: 1.8;">
        <h2 style="color: #f43f5e; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 3px solid #fecdd3; padding-bottom: 0.5rem;">
            Clase 2: El Verbo y sus Accidentes
        </h2>
        <p style="font-size: 1.1rem; margin-bottom: 2rem;">
            El verbo es la palabra más dinámica de la lengua; indica acción, proceso o estado. Es el núcleo del predicado.
        </p>

        <h3 style="color: #be123c;">Accidentes Gramaticales del Verbo</h3>
        <ul style="list-style: none; padding-left: 0;">
            <li style="margin-bottom: 1rem; padding: 1rem; background: #fff1f2; border-radius: 8px;">
                <strong>Persona:</strong> 1ra, 2da, 3ra.
            </li>
            <li style="margin-bottom: 1rem; padding: 1rem; background: #fff1f2; border-radius: 8px;">
                <strong>Número:</strong> Singular o Plural.
            </li>
            <li style="margin-bottom: 1rem; padding: 1rem; background: #fff1f2; border-radius: 8px;">
                <strong>Tiempo:</strong> Pasado, Presente, Futuro.
            </li>
            <li style="margin-bottom: 1rem; padding: 1rem; background: #fff1f2; border-radius: 8px;">
                <strong>Modo:</strong> Indicativo (realidad), Subjuntivo (deseo/duda), Imperativo (orden).
            </li>
        </ul>
    </div>
  `,
  c3: `
    <div style="font-family: 'Inter', sans-serif; color: #1e293b; line-height: 1.8;">
        <h2 style="color: #6366f1; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 3px solid #e0e7ff; padding-bottom: 0.5rem;">
            Clase 3: Categorías Invariables: Adverbios y Preposiciones
        </h2>
        <p style="font-size: 1.1rem; margin-bottom: 2rem;">
            A diferencia del sustantivo o el verbo, estas palabras no cambian en género ni número. Son el pegamento lógico de la oración.
        </p>

        <h3 style="color: #4338ca;">1. El Adverbio</h3>
        <p>Modifica al verbo, al adjetivo o a otro adverbio. <strong>Ejemplos:</strong> Aquí (lugar), mañana (tiempo), muy (cantidad).</p>

        <h3 style="color: #4338ca;">2. La Preposición</h3>
        <p>Relaciona palabras. Son una lista cerrada: <em>a, ante, bajo, con, contra, de, desde...</em></p>
    </div>
  `,
  c4: `
    <div style="font-family: 'Inter', sans-serif; color: #1e293b; line-height: 1.8;">
        <h2 style="color: #15803d; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 3px solid #dcfce7; padding-bottom: 0.5rem;">
            Clase 4: La Estructura del Sujeto
        </h2>
        <p style="font-size: 1.1rem; margin-bottom: 2rem;">
            El sujeto es de quien se habla en la oración. No siempre está al principio.
        </p>

        <h3 style="color: #166534;">Partes del Sujeto:</h3>
        <ul>
            <li><strong>Núcleo (NS):</strong> La palabra más importante (sustantivo o pronombre).</li>
            <li><strong>Modificador Directo (MD):</strong> Adjetivos y artículos pegados al núcleo.</li>
            <li><strong>Modificador Indirecto (MI):</strong> Unido mediante una preposición.</li>
            <li><strong>Aposición (AP):</strong> Una aclaración entre comas.</li>
        </ul>
        <div style="background: #f0fdf4; padding: 1rem; border: 1px solid #bbf7d0; border-radius: 8px;">
            <strong>Ejemplo:</strong> [La niña de ojos verdes, María,] canta. <br/>MD=La, NS=niña, MI=de ojos verdes, AP=María.
        </div>
    </div>
  `,
  c5: `
    <div style="font-family: 'Inter', sans-serif; color: #1e293b; line-height: 1.8;">
        <h2 style="color: #334155; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 3px solid #e2e8f0; padding-bottom: 0.5rem;">
            Clase 5: Estructura del Predicado
        </h2>
        <p style="font-size: 1.1rem; margin-bottom: 2rem;">
            El predicado es lo que se dice del sujeto. Su corazón es el <strong>Núcleo del Predicado (NP)</strong>, que siempre es un verbo conjugado.
        </p>

        <h3 style="color: #0f172a;">Complementos del Predicado:</h3>
        <ul>
            <li><strong>Objeto Directo (OD):</strong> ¿Qué + verbo? Recibe la acción directa.</li>
            <li><strong>Objeto Indirecto (OI):</strong> ¿A quién / Para quién? Beneficiario.</li>
            <li><strong>Circunstancial (C):</strong> Indica tiempo, lugar, modo, causa.</li>
        </ul>
        <div style="background: white; border: 2px solid #e2e8f0; padding: 1.5rem; border-radius: 12px;">
            <strong>Analicemos:</strong> "Juan compró flores para su madre ayer". <br/>
            NP=compró, OD=flores, OI=para su madre, C.Tiempo=ayer.
        </div>
    </div>
  `
};

const QUESTIONS = {
  c1: {
    ex: [
      { text: "El sustantivo que nombra a un grupo de seres se llama:", options: ["Individual", "Colectivo", "Propio", "Abstracto"], answer: "B", order: 1 },
      { text: "Accidentes gramaticales del sustantivo:", options: ["Tiempo y modo", "Género y número", "Persona y número", "Caso y voz"], answer: "B", order: 2 },
      { text: "¿Cuál es un sustantivo propio?", options: ["País", "Amazonas", "Río", "Montaña"], answer: "B", order: 3 },
      { text: "Grado del adjetivo en 'buenísimo':", options: ["Positivo", "Comparativo", "Superlativo absoluto", "Superlativo relativo"], answer: "C", order: 4 },
      { text: "Sustantivo abstracto:", options: ["Mesa", "Paz", "Humo", "Piedra"], answer: "B", order: 5 },
      { text: "El colectivo de 'perro' es:", options: ["Perros", "Jauría", "Manada", "Rebaño"], answer: "B", order: 6 },
      { text: "Sustantivo derivado de 'flor':", options: ["Florero", "Planta", "Jardín", "Hoja"], answer: "A", order: 7 },
      { text: "Adjetivo en grado comparativo de superioridad:", options: ["Tan alto como", "Más alto que", "Menos alto que", "Altísimo"], answer: "B", order: 8 },
      { text: "El sustantivo 'público' es:", options: ["Propio", "Común", "Indivisible", "Vertical"], answer: "B", order: 9 },
      { text: "¿Qué palabra es un adjetivo?", options: ["Correr", "Veloz", "Rapidez", "Pronto"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "En 'La blanca nieve', el adjetivo es:", options: ["Especificativo", "Epíteto", "Positivo", "Relacional"], answer: "B", order: 1 },
      { text: "Identifica el sustantivo común, concreto e individual:", options: ["Odio", "Ejército", "Lápiz", "Lima"], answer: "C", order: 2 },
      { text: "Femenino de 'poeta':", options: ["Poetisa", "Poeta", "Poetina", "Poeta mujer"], answer: "A", order: 3 },
      { text: "Sustantivo colectivo de 'pez':", options: ["Peces", "Cardumen", "Enjambre", "Piara"], answer: "B", order: 4 },
      { text: "El adjetivo 'fuerte' en grado superlativo culto es:", options: ["Fuertísimo", "Fortísimo", "Muy fuerte", "El más fuerte"], answer: "B", order: 5 },
      { text: "¿Cuál no es accidente del sustantivo?", options: ["Género", "Número", "Persona", "Ninguno"], answer: "C", order: 6 },
      { text: "Sustantivo gentilicio:", options: ["Peruano", "Perú", "Limense", "A y C"], answer: "D", order: 7 },
      { text: "En 'Es el más inteligente del salón', el grado es:", options: ["Comparativo", "Superlativo relativo", "Superlativo absoluto", "Positivo"], answer: "B", order: 8 },
      { text: "Sustantivo patronímico deriva de un:", options: ["Lugar", "Nombre", "Animal", "Oficio"], answer: "B", order: 9 },
      { text: "Función principal del adjetivo:", options: ["Nombrar", "Modificar al sustantivo", "Indicar acción", "Relacionar"], answer: "B", order: 10 }
    ]
  },
  c2: {
    ex: [
      { text: "¿Qué palabra indica acción, estado o proceso?", options: ["Sustantivo", "Verbo", "Adjetivo", "Adverbio"], answer: "B", order: 1 },
      { text: "El modo que indica orden o mandato es:", options: ["Indicativo", "Subjuntivo", "Imperativo", "Potencial"], answer: "C", order: 2 },
      { text: "Persona y número de 'estudiamos':", options: ["1ra plural", "2da plural", "3ra singular", "1ra singular"], answer: "A", order: 3 },
      { text: "El infinitivo de 'leyendo' es:", options: ["Leído", "Leer", "Leyera", "Lee"], answer: "B", order: 4 },
      { text: "Verbo en tiempo futuro:", options: ["Canté", "Canto", "Cantaré", "Cantaba"], answer: "C", order: 5 },
      { text: "Accidente gramatical que no tiene el verbo:", options: ["Tiempo", "Modo", "Género", "Persona"], answer: "C", order: 6 },
      { text: "El modo que indica deseo o duda es:", options: ["Indicativo", "Subjuntivo", "Imperativo", "Ninguno"], answer: "B", order: 7 },
      { text: "¿Cuál es un verboide gerundio?", options: ["Comer", "Comido", "Comiendo", "Comas"], answer: "C", order: 8 },
      { text: "Verbo en 3ra persona plural:", options: ["Corro", "Corres", "Corren", "Corremos"], answer: "C", order: 9 },
      { text: "El núcleo del sintagma verbal es el:", options: ["Sustantivo", "Verbo", "Adjetivo", "Pronombre"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "Identifica el verbo en modo subjuntivo:", options: ["Estudia hoy", "Quizá estudie", "Él estudia", "Estudió ayer"], answer: "B", order: 1 },
      { text: "Verbo copulativo principal:", options: ["Correr", "Ser", "Saltar", "Hablar"], answer: "B", order: 2 },
      { text: "Accidente relativo a la actitud del hablante:", options: ["Tiempo", "Aspecto", "Modo", "Número"], answer: "C", order: 3 },
      { text: "El gerundio de 'morir' es:", options: ["Morido", "Muerto", "Muriendo", "Moriré"], answer: "C", order: 4 },
      { text: "Verbo en aspecto perfectivo indica acción:", options: ["Terminada", "No terminada", "Futura", "Ordenada"], answer: "A", order: 5 },
      { text: "En 'Había llegado', el verbo es:", options: ["Simple", "Compuesto", "Auxiliar", "Defectivo"], answer: "B", order: 6 },
      { text: "Verbo en 2da persona singular:", options: ["Cantas", "Canto", "Cantan", "Cantamos"], answer: "A", order: 7 },
      { text: "El participio pasivo irregular de 'escribir' es:", options: ["Escribido", "Escrito", "Escribiendo", "Escribir"], answer: "B", order: 8 },
      { text: "¿Qué verbo es intransitivo?", options: ["Comer pan", "Dormir", "Lavar ropa", "Leer un libro"], answer: "B", order: 9 },
      { text: "Tiempo pretérito significa:", options: ["Presente", "Pasado", "Futuro", "Duda"], answer: "B", order: 10 }
    ]
  },
  c3: {
    ex: [
      { text: "¿Cuál es una categoría gramatical invariable?", options: ["Verbo", "Sustantivo", "Adverbio", "Pronombre"], answer: "C", order: 1 },
      { text: "El adverbio 'hoy' es de:", options: ["Lugar", "Tiempo", "Modo", "Cantidad"], answer: "B", order: 2 },
      { text: "La preposición 'bajo' indica:", options: ["Lugar/Relación", "Tiempo", "Persona", "Acción"], answer: "A", order: 3 },
      { text: "Adverbio de modo:", options: ["Mucho", "Bien", "Allá", "Nunca"], answer: "B", order: 4 },
      { text: "¿Cuántas preposiciones hay en 'Voy a casa de mi tía'?", options: ["1", "2", "3", "0"], answer: "B", order: 5 },
      { text: "Modificador que no varía su forma:", options: ["Adverbio", "Adjetivo", "Participio", "Artículo"], answer: "A", order: 6 },
      { text: "Adverbio de duda:", options: ["Sí", "No", "Quizá", "Siempre"], answer: "C", order: 7 },
      { text: "La palabra 'con' es una:", options: ["Conjunción", "Preposición", "Interjección", "Adverbio"], answer: "B", order: 8 },
      { text: "Adverbio de cantidad:", options: ["Cerca", "Bastante", "Temprano", "Lentamente"], answer: "B", order: 9 },
      { text: "Las conjunciones sirven para:", options: ["Calificar", "Enlazar palabras/oraciones", "Indicar acción", "Llorar"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "Identifica la preposición:", options: ["Y", "Pero", "Desde", "Bien"], answer: "C", order: 1 },
      { text: "'Mañana' es un adverbio de:", options: ["Tiempo", "Lugar", "Duda", "Afirmación"], answer: "A", order: 2 },
      { text: "La categoría que funciona como enlace subordinante es:", options: ["Conjunción", "Preposición", "Adverbio", "Verbo"], answer: "B", order: 3 },
      { text: "En 'Muy inteligente', 'muy' es un adverbio que modifica a un:", options: ["Sustantivo", "Adjetivo", "Verbo", "Artículo"], answer: "B", order: 4 },
      { text: "Conjunción adversativa:", options: ["Y", "O", "Pero", "Porque"], answer: "C", order: 5 },
      { text: "¿Qué palabra no es preposición según la RAE?", options: ["Cabe", "So", "Hacia", "Incluso"], answer: "D", order: 6 },
      { text: "A diferencia del adjetivo, el adverbio no tiene:", options: ["Significado", "Género ni número", "Uso", "Letras"], answer: "B", order: 7 },
      { text: "'Despacio' es un adverbio de:", options: ["Tiempo", "Modo", "Cantidad", "Negación"], answer: "B", order: 8 },
      { text: "Las preposiciones son de inventario:", options: ["Abierto", "Cerrado", "Infinito", "Vocal"], answer: "B", order: 9 },
      { text: "Resumen: El adverbio modifica a ____ categorías.", options: ["1", "2", "3", "Todas"], answer: "C", order: 10 }
    ]
  },
  c4: {
    ex: [
      { text: "¿Cuál es el núcleo del sujeto?", options: ["Adjetivo", "Sustantivo/Pronombre", "Verbo", "Preposición"], answer: "B", order: 1 },
      { text: "Sujeto que no aparece escrito pero se sobreentiende:", options: ["Expreso", "Tácito", "Simple", "Compuesto"], answer: "B", order: 2 },
      { text: "Modificador unido al núcleo mediante preposición:", options: ["Directo", "Indirecto", "Aposición", "Núcleo"], answer: "B", order: 3 },
      { text: "En 'El niño juega', 'El' es un:", options: ["Núcleo", "Modificador Directo", "Modificador Indirecto", "Predicado"], answer: "B", order: 4 },
      { text: "La aclaración que va entre comas en el sujeto es:", options: ["MD", "MI", "Aposición", "Verbo"], answer: "C", order: 5 },
      { text: "Sujeto con dos o más núcleos:", options: ["Simple", "Compuesto", "Complejo", "Pasivo"], answer: "B", order: 6 },
      { text: "En 'Juan y María bailan', el sujeto es:", options: ["Simple", "Compuesto", "Tácito", "Inexistente"], answer: "B", order: 7 },
      { text: "Palabra que funciona como MD:", options: ["Verbo", "Adjetivo", "Adverbio", "Preposición"], answer: "B", order: 8 },
      { text: "¿Cómo se halla el sujeto?", options: ["¿Qué hace?", "¿Quién + verbo?", "¿Dónde?", "¿Cuándo?"], answer: "B", order: 9 },
      { text: "El artículo 'La' en el sujeto siempre es:", options: ["NS", "MD", "MI", "AP"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "Halla el NS en: 'La capital del Perú es Lima'.", options: ["La", "capital", "Perú", "Lima"], answer: "B", order: 1 },
      { text: "Identifica el MI en: 'El libro de lengua se perdió'.", options: ["El libro", "de lengua", "se perdió", "lengua"], answer: "B", order: 2 },
      { text: "Sujeto expreso es aquel que:", options: ["No está", "Está presente en la oración", "Es muy rápido", "Es un pronombre"], answer: "B", order: 3 },
      { text: "En 'Grau, el Caballero de los Mares, murió en Angamos', la parte entre comas es:", options: ["MD", "MI", "Aposición", "NS"], answer: "C", order: 4 },
      { text: "Un sujeto paciente es aquel que:", options: ["Realiza la acción", "Recibe la acción (Voz Pasiva)", "Es muy tranquilo", "No tiene núcleo"], answer: "B", order: 5 },
      { text: "En 'Las flores hermosas huelen bien', el MD es:", options: ["Las", "hermosas", "Las y hermosas", "flores"], answer: "C", order: 6 },
      { text: "El núcleo del sujeto nunca puede ser un verbo.", options: ["Verdadero", "Falso", "A veces", "Solo en infinitivo"], answer: "A", order: 7 },
      { text: "Halla el sujeto tácito en 'Compré pan':", options: ["Él", "Tú", "Yo", "Nosotros"], answer: "C", order: 8 },
      { text: "El MI siempre empieza con una:", options: ["Vocal", "Preposición", "Mayúscula", "Coma"], answer: "B", order: 9 },
      { text: "Sujeto simple tiene ____ núcleo(s).", options: ["0", "1", "2", "Varios"], answer: "B", order: 10 }
    ]
  },
  c5: {
    ex: [
      { text: "¿Qué es el predicado?", options: ["De quien se habla", "Lo que se dice del sujeto", "Un tipo de verbo", "El final del libro"], answer: "B", order: 1 },
      { text: "Núcleo del predicado (NP) es siempre un:", options: ["Sustantivo", "Adjetivo", "Verbo conjugado", "Adverbio"], answer: "C", order: 2 },
      { text: "Pregunta para hallar el Objeto Directo (OD):", options: ["¿Cómo?", "¿A quién?", "¿Qué + verbo?", "¿Dónde?"], answer: "C", order: 3 },
      { text: "En 'Pedro lee un libro', el OD es:", options: ["Pedro", "lee", "un libro", "libro"], answer: "C", order: 4 },
      { text: "Complemento que indica el lugar de la acción:", options: ["OD", "OI", "Circunstancial de lugar", "Atributo"], answer: "C", order: 5 },
      { text: "El Objeto Indirecto (OI) se beneficia o perjudica por la acción.", options: ["Verdadero", "Falso", "Solo a veces", "Depende del OD"], answer: "A", order: 6 },
      { text: "En 'Traje flores para ti', el OI es:", options: ["Traje", "flores", "para ti", "ti"], answer: "C", order: 7 },
      { text: "El Circunstancial de tiempo responde a:", options: ["¿Dónde?", "¿Cuándo?", "¿Cuánto?", "¿Por qué?"], answer: "B", order: 8 },
      { text: "Si el verbo es copulativo (ser, estar), el complemento es un:", options: ["OD", "OI", "Atributo", "Agente"], answer: "C", order: 9 },
      { text: "En 'Ellos están felices', 'felices' es:", options: ["OD", "Atributo", "C. Modo", "NP"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "Halla el OD en: 'Mi madre cocina una rica sopa'.", options: ["Mi madre", "cocina", "una rica sopa", "sopa"], answer: "C", order: 1 },
      { text: "Halla el OI en: 'Entregué el premio al ganador'.", options: ["el premio", "al ganador", "Entregué", "ganador"], answer: "B", order: 2 },
      { text: "Los pronombres 'lo, la, los, las' pueden reemplazar al:", options: ["Sujeto", "OD", "OI", "NP"], answer: "B", order: 3 },
      { text: "Los pronombres 'le, les' pueden reemplazar al:", options: ["OD", "OI", "Atributo", "Agente"], answer: "B", order: 4 },
      { text: "En 'Murió valientemente', 'valientemente' es:", options: ["C. Tiempo", "C. Modo", "OD", "OI"], answer: "B", order: 5 },
      { text: "En voz pasiva, quien realiza la acción es el:", options: ["Sujeto", "OD", "Agente", "OI"], answer: "C", order: 6 },
      { text: "NP de 'Nosotros hemos ganado el partido':", options: ["Nosotros", "partido", "hemos ganado", "ganado"], answer: "C", order: 7 },
      { text: "Objeto que acepta la pregunta ¿Para quién?:", options: ["OD", "OI", "Agente", "Atributo"], answer: "B", order: 8 },
      { text: "Circunstancial de cantidad responde a:", options: ["¿Cómo?", "¿Cuánto?", "¿Cuándo?", "¿Para qué?"], answer: "B", order: 9 },
      { text: "Resumen: El predicado se divide en ____ y ____.", options: ["Sujeto / Verbo", "Núcleo / Complementos", "Principio / Fin", "OD / OI"], answer: "B", order: 10 }
    ]
  }
};

async function updateLesson(client, week, order, theory, title, questionsObj) {
    const lessonRes = await client.query(`
      SELECT l.id FROM lessons l JOIN courses c ON c.id = l.course_id 
      WHERE c.name = 'Comunicación' AND l.week = $1 AND l.order_index = $2 LIMIT 1
    `, [week, order]);

    if (lessonRes.rows.length === 0) return;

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
    console.log(`✅ Comunicación W${week}C${order} Enriquecida.`);
}

async function populate() {
  const client = await pool.connect();
  try {
    console.log('🚀 Iniciando Carga Semana 3: Gramática Master...');
    await updateLesson(client, 3, 1, THEORIES.c1, 'Clase 1: El Sustantivo y el Adjetivo - Columnas de la Oración', QUESTIONS.c1);
    await updateLesson(client, 3, 2, THEORIES.c2, 'Clase 2: El Verbo: Motor de la Acción y sus Accidentes', QUESTIONS.c2);
    await updateLesson(client, 3, 3, THEORIES.c3, 'Clase 3: Categorías Invariables: El Adverbio y la Preposición', QUESTIONS.c3);
    await updateLesson(client, 3, 4, THEORIES.c4, 'Clase 4: El Sujeto y su Estructura Interna (NS, MD, MI, AP)', QUESTIONS.c4);
    await updateLesson(client, 3, 5, THEORIES.c5, 'Clase 5: El Predicado y sus Complementos (OD, OI, CC)', QUESTIONS.c5);
    console.log('✅ SEMANA 3 LISTA.');
  } finally {
    client.release();
    await pool.end();
  }
}
populate();
