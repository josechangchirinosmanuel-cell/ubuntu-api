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
        <h2 style="color: #7c3aed; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 3px solid #ddd6fe; padding-bottom: 0.5rem;">
            Clase 1: Los Géneros Literarios
        </h2>
        <p style="font-size: 1.1rem; margin-bottom: 2rem;">
            La literatura es el arte de la palabra. Para estudiarla, clasificamos las obras en géneros según su estructura y propósito.
        </p>

        <div style="background: #f5f3ff; border: 1px solid #ddd6fe; border-radius: 12px; padding: 1.5rem;">
            <ul>
                <li style="margin-bottom: 1rem;"><strong>Género Épico/Narrativo:</strong> Relata hechos reales o imaginarios. Usa personajes, tiempo y espacio. Ejemplo: <em>Tradiciones Peruanas</em> de Ricardo Palma.</li>
                <li style="margin-bottom: 1rem;"><strong>Género Lírico:</strong> Expresa el mundo interior del autor (sentimientos). Escrito generalmente en verso. Ejemplo: <em>Los Heraldos Negros</em> de César Vallejo.</li>
                <li style="margin-bottom: 1rem;"><strong>Género Dramático:</strong> Obras creadas para ser representadas en un escenario (teatro). Usa diálogos. Ejemplo: <em>Ollantay</em>.</li>
            </ul>
        </div>
    </div>
  `,
  c2: `
    <div style="font-family: 'Inter', sans-serif; color: #1e293b; line-height: 1.8;">
        <h2 style="color: #db2777; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 3px solid #fbcfe8; padding-bottom: 0.5rem;">
            Clase 2: Figuras Literarias: El Arte de Embellecer
        </h2>
        <p style="font-size: 1.1rem; margin-bottom: 2rem;">
            Los escritores usan recursos especiales para dar mayor expresividad a sus textos. Estas son las figuras literarias.
        </p>

        <h3 style="color: #9d174d;">Recursos Fundamentales:</h3>
        <ul style="list-style: none; padding-left: 0;">
            <li style="margin-bottom: 1rem; padding: 1rem; background: white; border-radius: 8px; border-left: 5px solid #db2777;">
                <strong>Metáfora:</strong> Identificación de un objeto con otro por semejanza. EJ: "Tus dientes son perlas".
            </li>
            <li style="margin-bottom: 1rem; padding: 1rem; background: white; border-radius: 8px; border-left: 5px solid #db2777;">
                <strong>Símil:</strong> Comparación explícita usando "como". EJ: "Fuerte como un roble".
            </li>
            <li style="margin-bottom: 1rem; padding: 1rem; background: white; border-radius: 8px; border-left: 5px solid #db2777;">
                <strong>Hipérbole:</strong> Exageración de la realidad. EJ: "Te lloré todo un río".
            </li>
            <li style="margin-bottom: 1rem; padding: 1rem; background: white; border-radius: 8px; border-left: 5px solid #db2777;">
                <strong>Anáfora:</strong> Repetición de una palabra al inicio de versos.
            </li>
        </ul>
    </div>
  `,
  c3: `
    <div style="font-family: 'Inter', sans-serif; color: #1e293b; line-height: 1.8;">
        <h2 style="color: #059669; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 3px solid #d1fae5; padding-bottom: 0.5rem;">
            Clase 3: El Texto: Idea Principal y Secundarias
        </h2>
        <p style="font-size: 1.1rem; margin-bottom: 2rem;">
            Comprender un texto es saber qué nos quiere decir realmente. Todo texto tiene una estructura jerárquica.
        </p>

        <div style="background: #ecfdf5; border: 1px solid #a7f3d0; border-radius: 12px; padding: 1.5rem; margin-bottom: 2rem;">
            <h4 style="color: #065f46; margin-top: 0;">1. El Tema</h4>
            <p>Es el asunto general. ¿De qué trata el texto? (Frase nominal).</p>
            
            <h4 style="color: #065f46;">2. La Idea Principal</h4>
            <p>Es lo más importante que se dice del tema. Se expresa en una oración.</p>
            
            <h4 style="color: #065f46;">3. Ideas Secundarias</h4>
            <p>Complementan, ejemplifican o amplían la idea principal.</p>
        </div>
    </div>
  `,
  c4: `
    <div style="font-family: 'Inter', sans-serif; color: #1e293b; line-height: 1.8;">
        <h2 style="color: #ea580c; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 3px solid #ffedd5; padding-bottom: 0.5rem;">
            Clase 4: Niveles de Comprensión Lectora
        </h2>
        <p style="font-size: 1.1rem; margin-bottom: 2rem;">
            No todos leemos igual. Existen tres niveles de profundidad al procesar un texto:
        </p>

        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem;">
            <div style="background: white; border: 1px solid #fdba74; padding: 1rem; border-radius: 8px;">
                <strong>Nivel Literal:</strong> Información explícita en el texto. ¿Qué pasó? ¿Quiénes están?
            </div>
            <div style="background: white; border: 1px solid #fdba74; padding: 1rem; border-radius: 8px;">
                <strong>Nivel Inferencial:</strong> Información implícita. "Leer entre líneas". ¿Qué quiso decir el autor?
            </div>
            <div style="background: white; border: 1px solid #fdba74; padding: 1rem; border-radius: 8px;">
                <strong>Nivel Crítico:</strong> Valoración y opinión personal. ¿Estás de acuerdo?
            </div>
        </div>
    </div>
  `,
  c5: `
    <div style="font-family: 'Inter', sans-serif; color: #1e293b; line-height: 1.8;">
        <h2 style="color: #1e293b; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 3px solid #e2e8f0; padding-bottom: 0.5rem;">
            Clase 5: Repaso Integral y Desafíos Literarios
        </h2>
        <p style="font-size: 1.1rem; margin-bottom: 2rem;">
            ¡Felicidades! Has completado el primer mes de Comunicación Master. En esta clase cerramos las brechas de conocimiento y aplicamos todo lo aprendido en un gran reto final.
        </p>

        <div style="background: #f8fafc; border: 2px dashed #cbd5e1; padding: 2rem; border-radius: 12px;">
            <p style="font-style: italic; text-align: center;">
                "Hay golpes en la vida, tan fuertes... ¡Yo no sé!"
            </p>
            <p style="text-align: center; color: #64748b;">— César Vallejo</p>
        </div>
        
        <p style="margin-top: 2rem;">
            Repasaremos: Ortografía (Tildes), Gramática (Sujeto y Predicado) y Literatura (Géneros y Figuras). Prepárate para el examen de consolidación.
        </p>
    </div>
  `
};

const QUESTIONS = {
  c1: {
    ex: [
      { text: "¿Qué género literario usa diálogos y se crea para el teatro?", options: ["Épico", "Lírico", "Dramático", "Narrativo"], answer: "C", order: 1 },
      { text: "El género que expresa el mundo subjetivo del autor es el:", options: ["Lírico", "Épico", "Didáctico", "Dramático"], answer: "A", order: 2 },
      { text: "'Canto de esperanza' pertenece al género:", options: ["Dramático", "Lírico", "Épico", "Informativo"], answer: "B", order: 3 },
      { text: "Autor de 'Tradiciones Peruanas':", options: ["César Vallejo", "Ricardo Palma", "Abraham Valdelomar", "Mario Vargas Llosa"], answer: "B", order: 4 },
      { text: "La unidad métrica del género lírico por excelencia es:", options: ["El párrafo", "El verso", "La escena", "El acto"], answer: "B", order: 5 },
      { text: "¿Cuál no es un género literario clásico?", options: ["Lírico", "Épico", "Dramático", "Científico"], answer: "D", order: 6 },
      { text: "El género narrativo es una evolución del género:", options: ["Lírico", "Épico", "Dramático", "Oratorio"], answer: "B", order: 7 },
      { text: "En el género dramático, las indicaciones del autor se llaman:", options: ["Diálogos", "Acotaciones", "Versos", "Poemas"], answer: "B", order: 8 },
      { text: "Obra lírica de César Vallejo:", options: ["Trilce", "Ollantay", "Matalaché", "Blasón"], answer: "A", order: 9 },
      { text: "El género que narra hazañas heroicas y luchas de pueblos:", options: ["Lírico", "Épico", "Dramático", "Periodístico"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "Diferencia principal: El lírico es ____ y el épico es ____.", options: ["Subjetivo / Objetivo", "Triste / Alegre", "Falso / Real", "Actuado / Cantado"], answer: "A", order: 1 },
      { text: "Aristóteles dividió los géneros en:", options: ["2", "3", "4", "5"], answer: "B", order: 2 },
      { text: "Ollantay es un ejemplo de género:", options: ["Narrativo", "Dramático", "Lírico", "Expositivo"], answer: "B", order: 3 },
      { text: "La especie lírica que expresa lamento por la muerte de alguien:", options: ["Oda", "Elegía", "Égloga", "Sátira"], answer: "B", order: 4 },
      { text: "La epopeya pertenece al género:", options: ["Lírico", "Épico", "Dramático", "Ensayo"], answer: "B", order: 5 },
      { text: "Especie narrativa breve que deja una enseñanza:", options: ["Cuento", "Fábula", "Novela", "Mito"], answer: "B", order: 6 },
      { text: "Ricardo Palma creó la especie llamada:", options: ["Cuento", "Novela corta", "Tradición", "Leyenda"], answer: "C", order: 7 },
      { text: "El drama es una mezcla de:", options: ["Comedia y Tragedia", "Poema y Cuento", "Canto y Baile", "Novela y Obra"], answer: "A", order: 8 },
      { text: "Autor de 'Los Heraldos Negros':", options: ["Neruda", "Vallejo", "Palma", "Arguedas"], answer: "B", order: 9 },
      { text: "¿Cuál es la especie épica más antigua?", options: ["Novela", "Cuento", "Epopeya", "Mito"], answer: "C", order: 10 }
    ]
  },
  c2: {
    ex: [
      { text: "'Tus ojos son dos luceros'. Es una:", options: ["Símil", "Metáfora", "Hipérbole", "Anáfora"], answer: "B", order: 1 },
      { text: "'Eres frío como el hielo'. Es un:", options: ["Metáfora", "Símil", "Hipérbole", "Epíteto"], answer: "B", order: 2 },
      { text: "Figura que exagera las cosas aumentándolas o disminuyéndolas:", options: ["Símil", "Metáfora", "Hipérbole", "Anáfora"], answer: "C", order: 3 },
      { text: "Tanto dolor se agrupa en mi costado / que por doler me duele hasta el aliento. Es:", options: ["Metáfora", "Hipérbole", "Anáfora", "Símil"], answer: "B", order: 4 },
      { text: "Consiste en repetir una palabra al inicio de los versos:", options: ["Anáfora", "Hipérbaton", "Símil", "Hipérbole"], answer: "A", order: 5 },
      { text: "Modificar el orden lógico de las palabras en una oración:", options: ["Anáfora", "Hipérbaton", "Metáfora", "Epíteto"], answer: "B", order: 6 },
      { text: "El adjetivo inherente (EJ: Blanca nieve, verde prado):", options: ["Símil", "Epíteto", "Metáfora", "Hipérbole"], answer: "B", order: 7 },
      { text: "Dar cualidades humanas a objetos o animales:", options: ["Metáfora", "Personificación / Prosopopeya", "Epíteto", "Anáfora"], answer: "B", order: 8 },
      { text: "Halla la figura: 'Mil gracias por venir'.", options: ["Símil", "Metáfora", "Hipérbole", "Anáfora"], answer: "C", order: 9 },
      { text: "Consiste en la comparación mediante nexos (como, tal cual):", options: ["Metáfora", "Símil", "Hipérbole", "Epíteto"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "Identifica la Metáfora:", options: ["Vuela como un ave", "Las perlas de tu boca", "¡Oh, gran desierto!", "Nada de nada"], answer: "B", order: 1 },
      { text: "En 'Volverán las oscuras golondrinas...', hay:", options: ["Hipérbaton", "Anáfora", "Símil", "Ninguna"], answer: "A", order: 2 },
      { text: "¿Qué figura usa César Vallejo en 'Hay golpes en la vida... ¡Yo no sé!'?", options: ["Símil", "Sustitución", "Hipérbole", "Personificación"], answer: "C", order: 3 },
      { text: "La figura que contradice dos ideas (EJ: Fuego helado):", options: ["Metáfora", "Antítesis / Oxímoron", "Símil", "Anáfora"], answer: "B", order: 4 },
      { text: "Figura que usa sonidos iguales (EJ: El ruido de las ramas):", options: ["Anáfora", "Aliteración", "Hipérbole", "Símil"], answer: "B", order: 5 },
      { text: "Identifica el Epíteto:", options: ["Frialdad de mármol", "Negra noche", "Canto de ave", "Dientes de oro"], answer: "B", order: 6 },
      { text: "¿Cuál es la función primordial de las figuras literarias?", options: ["Confundir", "Embellecer y dar expresividad", "Ahorrar papel", "Solo rimar"], answer: "B", order: 7 },
      { text: "Relación por semejanza indirecta sin nexos:", options: ["Símil", "Metáfora", "Hipérbole", "Anáfora"], answer: "B", order: 8 },
      { text: "Halla la anáfora en: 'Besa el aura, besa el río, besa el mar'.", options: ["Besa", "aura", "río", "mar"], answer: "A", order: 9 },
      { text: "La hipérbole es una figura de:", options: ["Pensamiento", "Sonido", "Dicción", "Lógica"], answer: "A", order: 10 }
    ]
  },
  c3: {
    ex: [
      { text: "La idea principal de un texto se presenta en forma de:", options: ["Frase nominal", "Oración", "Palabra suelta", "Pregunta"], answer: "B", order: 1 },
      { text: "El tema responde a la pregunta:", options: ["¿De qué trata el texto?", "¿Qué es lo más importante?", "¿Cómo termina?", "¿Quién lo escribió?"], answer: "A", order: 2 },
      { text: "Las ideas secundarias sirven para:", options: ["Resumir", "Ejemplificar y ampliar", "Confundir al lector", "Ser eliminadas"], answer: "B", order: 3 },
      { text: "El resumen de un texto debe contener:", options: ["Solo ejemplos", "La idea principal", "Todo el texto", "La opinión del lector"], answer: "B", order: 4 },
      { text: "Un texto con la idea principal al inicio es:", options: ["Sintetizante", "Analizante", "Encuadrado", "Paralelo"], answer: "B", order: 5 },
      { text: "El título suele ser una:", options: ["Frase nominal", "Oración larga", "Pregunta", "Referencia"], answer: "A", order: 6 },
      { text: "¿Dónde se ubica la idea principal en un texto sintetizante?", options: ["Al inicio", "Al final", "En el centro", "No tiene"], answer: "B", order: 7 },
      { text: "Las ideas que se pueden omitir sin perder el sentido general son:", options: ["Principales", "Secundarias", "Temáticas", "Ninguna"], answer: "B", order: 8 },
      { text: "El tema se diferencia de la idea principal en que el tema:", options: ["No afirma ni niega", "Es una oración completa", "Es muy largo", "Es el final"], answer: "A", order: 9 },
      { text: "Análisis de texto: Proceso de separar las partes para entender el todo.", options: ["Sustratis", "Análisis", "Sínteis", "Lectura"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "Un texto con la IP al inicio y al final es:", options: ["Analizante", "Sintetizante", "Encuadrado", "Paralelo"], answer: "C", order: 1 },
      { text: "Identifica el Tema de un texto sobre leones:", options: ["El león caza de noche", "El león", "La ferocidad del león es única", "Leonino"], answer: "B", order: 2 },
      { text: "¿Cuál es la IP de un texto sobre el agua?", options: ["El agua", "El agua es indispensable para la vida", "H2O", "Ríos y mares"], answer: "B", order: 3 },
      { text: "Los detalles y fechas son generalmente:", options: ["Ideas principales", "Ideas secundarias", "Temas", "Títulos"], answer: "B", order: 4 },
      { text: "La macroestructura de un texto se refiere a:", options: ["La ortografía", "El contenido semántico global", "Las letras", "El papel"], answer: "B", order: 5 },
      { text: "La idea principal puede ser explícita o:", options: ["Inexistente", "Implícita (tácita)", "Larga", "Falsa"], answer: "B", order: 6 },
      { text: "Un texto paralelo tiene:", options: ["Ideas de igual jerarquía", "Una idea arriba y otra abajo", "Solo una idea", "Dos temas"], answer: "A", order: 7 },
      { text: "La coherencia se refiere a la unión de:", options: ["Letras", "Ideas y sentido", "Párrafos físicos", "Hojas"], answer: "B", order: 8 },
      { text: "La cohesión usa para unir ideas:", options: ["Lápices", "Conectores y signos", "Colores", "Dureza"], answer: "B", order: 9 },
      { text: "Resumen: El título debe ser atractivo pero sobre todo...", options: ["Largo", "Preciso y relacionado al tema", "Gracioso", "Difícil"], answer: "B", order: 10 }
    ]
  },
  c4: {
    ex: [
      { text: "¿Qué nivel de lectura busca datos explícitos (fechas, nombres)?", options: ["Literal", "Inferencial", "Crítico", "Vago"], answer: "A", order: 1 },
      { text: "Nivel que requiere deducir lo que no está escrito:", options: ["Literal", "Inferencial", "Crítico", "Avanzado"], answer: "B", order: 2 },
      { text: "Hacer un juicio de valor sobre el texto es nivel:", options: ["Literal", "Inferencial", "Crítico", "Superior"], answer: "C", order: 3 },
      { text: "Si el texto dice 'Ana está llorando', inferimos que:", options: ["Está feliz", "Está triste o le duele algo", "No tiene sueño", "Es mentira"], answer: "B", order: 4 },
      { text: "¿En qué nivel se encuentran los resúmenes literales?", options: ["Literal", "Inferencial", "Crítico", "Básico"], answer: "A", order: 5 },
      { text: "Deducir el significado de una palabra por contexto es:", options: ["Inferencia", "Literalidad", "Crítica", "Adivinanza"], answer: "A", order: 6 },
      { text: "Opinar sobre la conducta de un personaje es nivel:", options: ["Literal", "Inferencial", "Crítico", "Social"], answer: "C", order: 7 },
      { text: "Ordenar la secuencia de hechos de una historia es nivel:", options: ["Literal", "Inferencial", "Crítico", "Cronológico"], answer: "A", order: 8 },
      { text: "Los pronósticos sobre el final de una obra son:", options: ["Inferencias", "Hechos", "Críticas", "Mentiras"], answer: "A", order: 9 },
      { text: "El nivel de mayor profundidad es el:", options: ["Literal", "Inferencial", "Crítico", "Físico"], answer: "C", order: 10 }
    ],
    exam: [
      { text: "Pregunta literal: ¿Quién es el protagonista?", options: ["Literal", "Inferencial", "Crítico", "Teórico"], answer: "A", order: 1 },
      { text: "Pregunta inferencial: ¿Por qué crees que el protagonista huyó?", options: ["Literal", "Inferencial", "Crítico", "Abierto"], answer: "B", order: 2 },
      { text: "Pregunta crítica: ¿Qué te parece el final de la historia?", options: ["Literal", "Inferencial", "Crítico", "Derrado"], answer: "C", order: 3 },
      { text: "Un buen lector domina los:", options: ["1 nivel", "2 niveles", "3 niveles", "Solo el literal"], answer: "C", order: 4 },
      { text: "Encontrar la idea principal implícita es un proceso:", options: ["Literal", "Inferencial", "Fácil", "Aburrido"], answer: "B", order: 5 },
      { text: "La lectura comprensiva es un proceso:", options: ["Pasivo", "Activo y mental", "Lento", "Solo escolar"], answer: "B", order: 6 },
      { text: "Las causas y consecuencias no escritas son:", options: ["Datos literales", "Inferencias", "Opiniones", "Ruidos"], answer: "B", order: 7 },
      { text: "Saber si el autor es irónico requiere nivel:", options: ["Literal", "Inferencial", "Crítico", "Superior"], answer: "B", order: 8 },
      { text: "Relacionar el texto con otros conocimientos previos es:", options: ["Inferencia", "Crítica", "Intertextualidad (Crítico)", "Literalidad"], answer: "C", order: 9 },
      { text: "Resumen: Leer es comprender y ____.", options: ["Cantar", "Interpretar", "Escribir", "Copiar"], answer: "B", order: 10 }
    ]
  },
  c5: {
    ex: [
      { text: "Repaso: ¿Qué categoría gramatical indica acción?", options: ["Sustantivo", "Verbo", "Adjetivo", "Adverbio"], answer: "B", order: 1 },
      { text: "Repaso: El núcleo del sujeto es un:", options: ["Sustantivo", "Verbo", "Adjetivo", "Preposición"], answer: "A", order: 2 },
      { text: "Figura: 'Tus labios de fresa'.", options: ["Metáfora", "Símil", "Anáfora", "Hiperbatón"], answer: "A", order: 3 },
      { text: "Signo que se tilda cuando es pronombre:", options: ["El", "Él", "Tu", "Cierto es B y C"], answer: "D", order: 4 },
      { text: "La sílaba tónica en esdrújulas es la:", options: ["Última", "Penúltima", "Antepenúltima", "Ninguna"], answer: "C", order: 5 },
      { text: "Un hiato separa vocales.", options: ["Verdadero", "Falso", "Nunca", "A veces"], answer: "A", order: 6 },
      { text: "Género literario de 'Paco Yunque' (Cuento):", options: ["Lírico", "Narrativo/Épico", "Dramático", "Ensayo"], answer: "B", order: 7 },
      { text: "El prefijo es una parte que va:", options: ["Antes de la raíz", "Después de la raíz", "En medio", "Al final"], answer: "A", order: 8 },
      { text: "La coma enumerativa sirve para:", options: ["Dudar", "Listar elementos", "Llamar a alguien", "Reemplazar verbos"], answer: "B", order: 9 },
      { text: "Monosílabo que nunca lleva tilde:", options: ["Fe", "Fue", "Vio", "Todas las anteriores"], answer: "D", order: 10 }
    ],
    exam: [
      { text: "Desafío Final: Analiza 'Vallejo escribió Trilce'. Sujeto:", options: ["Vallejo", "Trilce", "escribió", "Tácito"], answer: "A", order: 1 },
      { text: "Análisis: Predicado de 'Vallejo escribió Trilce':", options: ["Vallejo", "Trilce", "escribió Trilce", "escribió"], answer: "C", order: 2 },
      { text: "Halla el OD en: 'Vallejo escribió Trilce'.", options: ["Vallejo", "Trilce", "escribió", "No hay"], answer: "B", order: 3 },
      { text: "Tildación: 'Ojala el de su aprobación'.", options: ["Ojalá / dé", "Ojala / de", "Ojalá / de", "Ojala / dé"], answer: "A", order: 4 },
      { text: "¿Qué figura es 'Dormir es morir un poco'?", options: ["Metáfora", "Símil", "Hipérbole", "Anáfora"], answer: "A", order: 5 },
      { text: "La función que busca convencer al lector es:", options: ["Informativa", "Apelativa", "Estética", "Fática"], answer: "B", order: 6 },
      { text: "Signo para citar a un autor:", options: ["Comitas", "Comillas", "Guiones", "Puntos"], answer: "B", order: 7 },
      { text: "El sociolecto depende de:", options: ["El lugar", "El grupo social/edad", "La voz", "El país"], answer: "B", order: 8 },
      { text: "Nivel de lectura que valora el estilo del autor:", options: ["Literal", "Inferencial", "Crítico", "Bajo"], answer: "C", order: 9 },
      { text: "¡Felicidades! Has completado el Mes 1. ¿Cuál es la clave del éxito?", options: ["Saber", "Practicar y leer constantemente", "Dormir", "Ninguna"], answer: "B", order: 10 }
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
    console.log('🚀 Iniciando Carga Final: Literatura y Comprensión Master...');
    await updateLesson(client, 4, 1, THEORIES.c1, 'Clase 1: Los Géneros Literarios - Estructuras del Arte', QUESTIONS.c1);
    await updateLesson(client, 4, 2, THEORIES.c2, 'Clase 2: Figuras Literarias - El Arte de Embellecer el Mensaje', QUESTIONS.c2);
    await updateLesson(client, 4, 3, THEORIES.c3, 'Clase 3: El Texto y su Anatomía: Idea Principal y Secundarias', QUESTIONS.c3);
    await updateLesson(client, 4, 4, THEORIES.c4, 'Clase 4: Niveles de Comprensión Lectora: Literal, Inferencial y Crítico', QUESTIONS.c4);
    await updateLesson(client, 4, 5, THEORIES.c5, 'Clase 5: Repaso Integral del Mes y Desafíos de Comunicación Master', QUESTIONS.c5);
    console.log('✅ SEMANA 4 LISTA.');
  } finally {
    client.release();
    await pool.end();
  }
}
populate();
