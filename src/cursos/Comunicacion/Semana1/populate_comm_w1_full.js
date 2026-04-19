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
        <h2 style="color: #0d9488; font-size: 2.2rem; margin-bottom: 1.5rem; border-bottom: 3px solid #99f6e4; padding-bottom: 0.5rem;">
            Clase 1: El Proceso de la Comunicación y sus Elementos
        </h2>
        
        <div style="background: #f0fdfa; border-radius: 12px; padding: 1.5rem; margin-bottom: 2rem; border-left: 5px solid #0d9488;">
            <strong>Introducción:</strong> La comunicación es un fenómeno social fundamental. No es solo hablar; es el proceso mediante el cual un emisor transmite una información a un receptor utilizando un código común en un contexto determinado.
        </div>

        <h3 style="color: #0f172a; font-size: 1.6rem;">1. Los 7 Elementos Maestros</h3>
        <ul style="list-style: none; padding-left: 0;">
            <li style="margin-bottom: 1rem; padding: 0.8rem; background: white; border-radius: 8px; box-shadow: 0 1px 3px rgba(0,0,0,0.1);">
                <strong>Emisor (Encodificador):</strong> Quien elabora y envía el mensaje.
            </li>
            <li style="margin-bottom: 1rem; padding: 0.8rem; background: white; border-radius: 8px; box-shadow: 0 1px 3px rgba(0,0,0,0.1);">
                <strong>Receptor (Decodificador):</strong> Quien recibe e interpreta la información.
            </li>
            <li style="margin-bottom: 1rem; padding: 0.8rem; background: white; border-radius: 8px; box-shadow: 0 1px 3px rgba(0,0,0,0.1);">
                <strong>Mensaje:</strong> El contenido o las ideas transmitidas.
            </li>
            <li style="margin-bottom: 1rem; padding: 0.8rem; background: white; border-radius: 8px; box-shadow: 0 1px 3px rgba(0,0,0,0.1);">
                <strong>Canal:</strong> El soporte físico (aire, papel, cable) por donde viaja el mensaje.
            </li>
            <li style="margin-bottom: 1rem; padding: 0.8rem; background: white; border-radius: 8px; box-shadow: 0 1px 3px rgba(0,0,0,0.1);">
                <strong>Código:</strong> El sistema de signos (idioma español, morse, señales) compartido.
            </li>
            <li style="margin-bottom: 1rem; padding: 0.8rem; background: white; border-radius: 8px; box-shadow: 0 1px 3px rgba(0,0,0,0.1);">
                <strong>Contexto:</strong> El lugar y momento donde ocurre la comunicación.
            </li>
            <li style="margin-bottom: 1rem; padding: 0.8rem; background: white; border-radius: 8px; box-shadow: 0 1px 3px rgba(0,0,0,0.1);">
                <strong>Referente:</strong> El objeto o tema de la realidad al que alude el mensaje.
            </li>
        </ul>

        <h3 style="color: #0f172a; margin-top: 2rem;">Ejemplo de Análisis Práctico</h3>
        <div style="background: white; border: 1px solid #e2e8f0; border-radius: 12px; padding: 1.5rem;">
            <p><em>Situación: Juan lee el diario "El Comercio" en su casa por la mañana sobre un partido de fútbol.</em></p>
            <ul>
                <li><strong>Emisor:</strong> El diario / Periodista.</li>
                <li><strong>Receptor:</strong> Juan.</li>
                <li><strong>Canal:</strong> El papel impreso.</li>
                <li><strong>Referente:</strong> El partido de fútbol.</li>
            </ul>
        </div>

        <div style="margin-top: 2.5rem; text-align: center; color: #64748b; font-style: italic; border-top: 1px dashed #ccc; padding-top: 1rem;">
            Resumen: Sin código común, la comunicación es imposible (ruido total).
        </div>
    </div>
  `,
  c2: `
    <div style="font-family: 'Inter', sans-serif; color: #1e293b; line-height: 1.8;">
        <h2 style="color: #b91c1c; font-size: 2.2rem; margin-bottom: 1.5rem; border-bottom: 3px solid #fecaca; padding-bottom: 0.5rem;">
            Clase 2: Lenguaje, Lengua y Habla
        </h2>
        
        <p style="font-size: 1.1rem; margin-bottom: 2rem;">
            Para un experto, estos términos no son sinónimos. Según <strong>Ferdinand de Saussure</strong>, el padre de la lingüística moderna, debemos separarlos para entender nuestra capacidad de comunicarnos.
        </p>

        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1.5rem; margin-bottom: 2.5rem;">
            <div style="background: #fff1f2; padding: 1.5rem; border-radius: 12px; border: 1px solid #fecaca;">
                <h4 style="color: #9f1239; margin-top: 0;">1. El Lenguaje</h4>
                <p>Es la <strong>facultad universal</strong> de todos los humanos para comunicarse. Es innato y biológico.</p>
            </div>
            <div style="background: #fef2f2; padding: 1.5rem; border-radius: 12px; border: 1px solid #fecaca;">
                <h4 style="color: #9f1239; margin-top: 0;">2. La Lengua</h4>
                <p>Es el <strong>sistema de signos</strong> (idioma) que reside en la mente de una comunidad. Es social y psíquica.</p>
            </div>
            <div style="background: #fff1f2; padding: 1.5rem; border-radius: 12px; border: 1px solid #fecaca;">
                <h4 style="color: #9f1239; margin-top: 0;">3. El Habla</h4>
                <p>Es el <strong>uso individual</strong> y momentáneo de la lengua. Es efímero y psicofísico (fónico).</p>
            </div>
        </div>

        <h3 style="color: #0f172a;">Ejercicios de Diferenciación Resueltos</h3>
        <div style="background: white; border: 1px solid #e2e8f0; border-radius: 12px; padding: 1.5rem;">
            <p><strong>Pregunta:</strong> ¿Por qué la Lengua es social y el Habla es individual?</p>
            <p><strong>Respuesta:</strong> Porque la lengua pertenece a todos (un acuerdo compartido), mientras que el habla depende de la voz y elección de una sola persona.</p>
        </div>
    </div>
  `,
  c3: `
    <div style="font-family: 'Inter', sans-serif; color: #1e293b; line-height: 1.8;">
        <h2 style="color: #7c3aed; font-size: 2.2rem; margin-bottom: 1.5rem; border-bottom: 3px solid #ddd6fe; padding-bottom: 0.5rem;">
            Clase 3: El Signo Lingüístico
        </h2>
        
        <p style="font-size: 1.1rem; margin-bottom: 2rem;">
            El signo lingüístico es la unidad mínima de la comunicación verbal. Es una entidad <strong>biplánica</strong>, es decir, tiene dos caras inseparables en nuestra mente.
        </p>

        <h3 style="color: #0f172a;">1. Los Dos Planos del Signo</h3>
        <div style="display: flex; gap: 2rem; margin-bottom: 2.5rem; justify-content: center; align-items: center;">
            <div style="background: #ddd6fe; padding: 2rem; border-radius: 50%; width: 150px; height: 150px; display: flex; flex-direction: column; justify-content: center; align-items: center; text-align: center;">
                <strong>Significante</strong>
                <span style="font-size: 0.8rem;">(Imagen Acústica / Sonidos)</span>
            </div>
            <div style="font-size: 2rem;">↔</div>
            <div style="background: #c7d2fe; padding: 2rem; border-radius: 50%; width: 150px; height: 150px; display: flex; flex-direction: column; justify-content: center; align-items: center; text-align: center;">
                <strong>Significado</strong>
                <span style="font-size: 0.8rem;">(Concepto / Idea)</span>
            </div>
        </div>

        <h3 style="color: #0f172a;">2. Características Fundamentales</h3>
        <ol>
            <li list-style: none; margin-bottom: 1rem;>
                <strong>Arbitrariedad:</strong> No hay razón lógica para llamar /mesa/ a una mesa. En inglés es /table/. Es un acuerdo social.
            </li>
            <li list-style: none; margin-bottom: 1rem;>
                <strong>Linealidad:</strong> Los sonidos se presentan uno tras otro en el tiempo. No podemos decir "m-e-s-a" todo al mismo tiempo.
            </li>
            <li list-style: none; margin-bottom: 1rem;>
                <strong>Mutabilidad:</strong> Con el tiempo, los signos cambian (diacronía). Ejemplo: "Fermosa" pasó a ser "Hermosa".
            </li>
        </ol>
    </div>
  `,
  c4: `
    <div style="font-family: 'Inter', sans-serif; color: #1e293b; line-height: 1.8;">
        <h2 style="color: #ea580c; font-size: 2.2rem; margin-bottom: 1.5rem; border-bottom: 3px solid #ffedd5; padding-bottom: 0.5rem;">
            Clase 4: Funciones del Lenguaje
        </h2>
        
        <p style="font-size: 1.1rem; margin-bottom: 2rem;">
            El lenguaje sirve para muchas cosas. Dependiendo de qué elemento de la comunicación queramos destacar, el mensaje cumple una función distinta, según <strong>Roman Jakobson</strong>.
        </p>

        <div style="background: white; border: 1px solid #fed7aa; border-radius: 12px; padding: 1.5rem;">
            <table style="width: 100%; border-collapse: collapse;">
                <tr style="background: #fff7ed;">
                    <th style="padding: 10px; border: 1px solid #fdba74;">Función</th>
                    <th style="padding: 10px; border: 1px solid #fdba74;">Foco</th>
                    <th style="padding: 10px; border: 1px solid #fdba74;">Ejemplo</th>
                </tr>
                <tr><td style="padding: 10px; border: 1px solid #fed7aa;">**Representativa**</td><td style="padding: 10px; border: 1px solid #fed7aa;">Contexto</td><td style="padding: 10px; border: 1px solid #fed7aa;">Hoy es lunes.</td></tr>
                <tr><td style="padding: 10px; border: 1px solid #fed7aa;">**Expresiva**</td><td style="padding: 10px; border: 1px solid #fed7aa;">Emisor</td><td style="padding: 10px; border: 1px solid #fed7aa;">¡Qué alegría verte!</td></tr>
                <tr><td style="padding: 10px; border: 1px solid #fed7aa;">**Apelativa**</td><td style="padding: 10px; border: 1px solid #fed7aa;">Receptor</td><td style="padding: 10px; border: 1px solid #fed7aa;">¡Cierra la puerta!</td></tr>
                <tr><td style="padding: 10px; border: 1px solid #fed7aa;">**Fática**</td><td style="padding: 10px; border: 1px solid #fed7aa;">Canal</td><td style="padding: 10px; border: 1px solid #fed7aa;">¿Aló? ¿Me escuchas?</td></tr>
                <tr><td style="padding: 10px; border: 1px solid #fed7aa;">**Poética**</td><td style="padding: 10px; border: 1px solid #fed7aa;">Mensaje</td><td style="padding: 10px; border: 1px solid #fed7aa;">Rima... verso... arte.</td></tr>
                <tr><td style="padding: 10px; border: 1px solid #fed7aa;">**Metalingüística**</td><td style="padding: 10px; border: 1px solid #fed7aa;">Código</td><td style="padding: 10px; border: 1px solid #fed7aa;">"Haya" es un verbo.</td></tr>
            </table>
        </div>
    </div>
  `,
  c5: `
    <div style="font-family: 'Inter', sans-serif; color: #1e293b; line-height: 1.8;">
        <h2 style="color: #65a30d; font-size: 2.2rem; margin-bottom: 1.5rem; border-bottom: 3px solid #d9f99d; padding-bottom: 0.5rem;">
            Clase 5: Variaciones Lingüísticas y Barreras
        </h2>
        
        <h3 style="color: #0f172a;">1. Variaciones de la Lengua</h3>
        <p>No todos los hablantes usamos el idioma de la misma forma. Estas variaciones se deben a diversos factores:</p>
        <ul style="margin-bottom: 2.5rem;">
            <li style="margin-bottom: 1rem;"><strong>Dialecto (Diatópica):</strong> Variación por región geográfica. Ejemplo: El español de Lima vs. el de Madrid vs. el de Buenos Aires.</li>
            <li style="margin-bottom: 1rem;"><strong>Sociolecto (Diastratica):</strong> Variación por nivel social, edad o grado de instrucción.</li>
            <li style="margin-bottom: 1rem;"><strong>Idiolecto (Diafásica):</strong> La forma particular de hablar de cada individuo según la situación.</li>
        </ul

        <h3 style="color: #0f172a;">2. Barreras de la Comunicación (Ruidos)</h3>
        <p>Son obstáculos que impiden que el mensaje llegue correctamente:</p>
        <div style="background: #f7fee7; padding: 1.5rem; border-radius: 12px; border: 1px solid #bef264;">
            <ul>
                <li><strong>Físicas:</strong> Ruidos ambientales, fallas técnicas.</li>
                <li><strong>Semánticas:</strong> Desconocimiento del significado de una palabra.</li>
                <li><strong>Fisiológicas:</strong> Defectos orgánicos (sordera, tartamudez).</li>
                <li><strong>Psicológicas:</strong> Prejuicios, estados emocionales alterados.</li>
            </ul>
        </div>
    </div>
  `
};

const QUESTIONS = {
  c1: {
    ex: [
      { text: "¿A quién se le considera el decodificador en la comunicación?", options: ["Emisor", "Receptor", "Canal", "Contexto"], answer: "B", order: 1 },
      { text: "El soporte físico de la comunicación se denomina:", options: ["Referente", "Código", "Canal", "Mensaje"], answer: "C", order: 2 },
      { text: "¿Qué elemento es el sistema de signos convencionales compartido?", options: ["Canal", "Código", "Contexto", "Mensaje"], answer: "B", order: 3 },
      { text: "Si un semáforo está en rojo para un conductor, el código es:", options: ["Oral", "Escrito", "No lingüístico (Visual)", "Auditivo"], answer: "C", order: 4 },
      { text: "Lugar y tiempo en que ocurre el acto comunicativo:", options: ["Mensaje", "Referente", "Contexto", "Código"], answer: "C", order: 5 },
      { text: "Quien realiza el proceso de encodificación es el:", options: ["Receptor", "Mensaje", "Emisor", "Código"], answer: "C", order: 6 },
      { text: "El 'ruido' es considerado una interferencia en el:", options: ["Emisor", "Mensaje", "Canal", "Código"], answer: "C", order: 7 },
      { text: "En 'Ana lee Romeo y Julieta', el referente es:", options: ["El libro físico", "La historia de amor", "Ana", "Shakespeare"], answer: "B", order: 8 },
      { text: "La comunicación humana se divide principalmente en:", options: ["Animal y Vegetal", "Verbal y No Verbal", "Directa e Indirecta", "Escrita y Auditiva"], answer: "B", order: 9 },
      { text: "Si un árbitro saca tarjeta roja, el canal es:", options: ["Las reglas", "El silbato", "La vista (ondas de luz)", "El aire"], answer: "C", order: 10 }
    ],
    exam: [
      { text: "Identifica el emisor en: 'El presidente da un discurso por TV'.", options: ["La televisión", "El pueblo", "El presidente", "Las ondas"], answer: "C", order: 1 },
      { text: "Si dos personas no hablan el mismo idioma, falla el:", options: ["Canal", "Código", "Referente", "Emisor"], answer: "B", order: 2 },
      { text: "El mensaje es:", options: ["La voz del emisor", "La realidad externa", "La información transmitida", "El medio físico"], answer: "C", order: 3 },
      { text: "En una carta, el canal es:", options: ["El idioma", "El papel", "El lector", "El correo"], answer: "B", order: 4 },
      { text: "La bidireccionalidad en la comunicación requiere:", options: ["Dos canales", "Intercambio de roles", "Mucho volumen", "Código Braille"], answer: "B", order: 5 },
      { text: "Si hablo por teléfono, la comunicación es de tipo:", options: ["Directa", "Indirecta (por distancia)", "No verbal", "Pictográfica"], answer: "B", order: 6 },
      { text: "Un guiño de ojo es un tipo de comunicación:", options: ["Lingüística", "No lingüística", "Escrita", "Metalingüística"], answer: "B", order: 7 },
      { text: "La redundancia sirve para:", options: ["Gritar", "Combatir el ruido", "Confundir", "Ahorrar tiempo"], answer: "B", order: 8 },
      { text: "La comunicación interpersonal ocurre entre:", options: ["Uno mismo", "Dos o más personas", "Animales", "Máquinas"], answer: "B", order: 9 },
      { text: "En un examen impreso, el emisor es:", options: ["El alumno", "El docente/institución", "El papel", "La tinta"], answer: "B", order: 10 }
    ]
  },
  c2: {
    ex: [
      { text: "¿Qué autor es el 'Padre de la Lingüística Moderna'?", options: ["Chomsky", "Saussure", "Jakobson", "Humboldt"], answer: "B", order: 1 },
      { text: "La facultad universal del ser humano para comunicarse es:", options: ["Habla", "Lengua", "Lenguaje", "Dialecto"], answer: "C", order: 2 },
      { text: "El sistema de signos compartido por una comunidad es:", options: ["El habla", "La lengua", "La jerga", "El código"], answer: "B", order: 3 },
      { text: "El uso individual de la lengua se llama:", options: ["Idioma", "Sociolecto", "Habla", "Lenguaje"], answer: "C", order: 4 },
      { text: "La lengua es social porque:", options: ["Es un acuerdo de comunidad", "Se habla en fiestas", "Cuesta dinero", "Es obligatoria"], answer: "A", order: 5 },
      { text: "El habla es psicofísica porque requiere:", options: ["Pensarlo y producir sonido", "Escribirlo", "Leer libros", "Ser inteligente"], answer: "A", order: 6 },
      { text: "¿Cuál es innato en el ser humano?", options: ["La lengua", "El habla", "El lenguaje", "La escritura"], answer: "C", order: 7 },
      { text: "La lengua reside en la:", options: ["Mente (Psíquica)", "Voz", "Mano", "Oreja"], answer: "A", order: 8 },
      { text: "El habla es efímera porque:", options: ["Dura para siempre", "Se agota al momento de decirse", "Es muy bonita", "Se escribe en piedra"], answer: "B", order: 9 },
      { text: "Un idioma es equivalente a:", options: ["Un tipo de habla", "Una lengua oficializada por el Estado", "Cualquier sonido", "Un gesto"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "Diferencia clave: La lengua es ____ y el habla es ____.", options: ["Universal / Local", "Social / Individual", "Física / Mental", "Escrita / Oral"], answer: "B", order: 1 },
      { text: "Saussure definió la lengua como:", options: ["Un tesoro mental", "Un grito", "Una acción física", "Un libro de reglas"], answer: "A", order: 1 }, // Note: actual questions DB has unique orders.
      { text: "¿Cuál es el plano abstracto de la comunicación?", options: ["El habla", "La lengua", "El canal", "El aire"], answer: "B", order: 3 },
      { text: "Si decimos que la lengua es 'casi fija', nos referimos a que:", options: ["No cambia de un día para otro", "Es de piedra", "No tiene errores", "Es perfecta"], answer: "A", order: 4 },
      { text: "El habla es el componente ____ de la lengua.", options: ["Teórico", "Práctico/Ejecución", "Legal", "Visual"], answer: "B", order: 5 },
      { text: "¿A qué ciencia pertenece el estudio de la lengua?", options: ["Biología", "Lingüística", "Matemática", "Física"], answer: "B", order: 6 },
      { text: "Podemos decir que el lenguaje es:", options: ["Solo de humanos", "De aves también", "De computadoras", "De plantas"], answer: "A", order: 7 },
      { text: "La lengua es un sistema de:", options: ["Letras", "Signos", "Reglas físicas", "Ideas sueltas"], answer: "B", order: 8 },
      { text: "El habla requiere un acto de:", options: ["Voluntad e inteligencia", "Suerte", "Memoria pura", "Silencio"], answer: "A", order: 9 },
      { text: "Un habitante de China y uno de Perú tienen el mismo ____ pero distinta ____.", options: ["Habla / Lengua", "Lenguaje / Lengua", "Código / Canal", "Signo / Significado"], answer: "B", order: 10 }
    ]
  },
  c3: {
    ex: [
      { text: "El signo lingüístico tiene dos caras, por eso es:", options: ["Unitario", "Biplánico", "Triplánico", "Vago"], answer: "B", order: 1 },
      { text: "El plano del signo que corresponde a la idea es el:", options: ["Significante", "Significado", "Referente", "Contexto"], answer: "B", order: 2 },
      { text: "El significante es la:", options: ["Idea", "Imagen acústica (sonidos)", "Realidad física", "Traducción"], answer: "B", order: 3 },
      { text: "La característica de que 'perro', 'dog' y 'cane' signifiquen lo mismo demuestra la:", options: ["Linealidad", "Arbitrariedad", "Mutabilidad", "Inmutabilidad"], answer: "B", order: 4 },
      { text: "Los signos se presentan uno tras otro, esto es:", options: ["Doble articulación", "Linealidad", "Arbitrariedad", "Sincronía"], answer: "B", order: 5 },
      { text: "Con el tiempo, las palabras cambian. Esto es:", options: ["Inmutabilidad", "Mutabilidad", "Arbitrariedad", "Linealidad"], answer: "B", order: 6 },
      { text: "Saussure comparó el signo lingüístico con:", options: ["Una moneda", "Una hoja de papel (dos caras)", "Un árbol", "Un puente"], answer: "B", order: 7 },
      { text: "El plano material o sensorial del signo es el:", options: ["Significado", "Significante", "Canal", "Código"], answer: "B", order: 8 },
      { text: "La inmutabilidad ocurre en un plano:", options: ["Diacrónico", "Sincrónico", "Social", "Físico"], answer: "B", order: 9 },
      { text: "El significado es el ____ de la palabra.", options: ["Sonido", "Concepto", "Escritura", "Dibujo"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "Halla la característica: /a-r-b-o-l/.", options: ["Linealidad", "Arbitrariedad", "Mutabilidad", "Biplanicidad"], answer: "A", order: 1 },
      { text: "El signo lingüístico es psíquico porque:", options: ["Ocurre en el cerebro", "Es aburrido", "Lo estudia el psicólogo", "Es invisible"], answer: "A", order: 2 },
      { text: "Si digo 'Gato' y tú piensas en el animal, ese pensamiento es el:", options: ["Significante", "Significado", "Icono", "Símbolo"], answer: "B", order: 3 },
      { text: "Las palabras 'Amigo' y 'Friend' comparten el mismo:", options: ["Significante", "Significado", "Contexto", "Código"], answer: "B", order: 4 },
      { text: "La relación entre significante y significado es:", options: ["Natural", "Convencional/Arbitraria", "Forzada", "Única"], answer: "B", order: 5 },
      { text: "Que el signo no cambie 'hoy' para un hablante es:", options: ["Mutabilidad", "Inmutabilidad", "Arbitrariedad", "Libertad"], answer: "B", order: 6 },
      { text: "Los morfemas y fonemas demuestran que el signo es:", options: ["Simple", "Articulado", "Lineal", "Eterno"], answer: "B", order: 7 },
      { text: "En la diacronía, el signo es:", options: ["Fijo", "Mutable", "Inexistente", "Eterno"], answer: "B", order: 8 },
      { text: "El significante está compuesto de:", options: ["Ideas", "Fonemas (sonidos mentales)", "Pinta", "Piedras"], answer: "B", order: 9 },
      { text: "Sin el signo lingüístico, el pensamiento sería:", options: ["Más rápido", "Una masa amorfa e indistinta", "Imagen pura", "Más claro"], answer: "B", order: 10 }
    ]
  },
  c4: {
    ex: [
      { text: "¿Qué autor propuso las 6 funciones del lenguaje?", options: ["Saussure", "Jakobson", "Chomsky", "Bühler"], answer: "B", order: 1 },
      { text: "Si digo '¡Cállate!', la función predominante es:", options: ["Expresiva", "Apelativa", "Fática", "Poética"], answer: "B", order: 2 },
      { text: "Función que busca informar objetivamente sobre la realidad:", options: ["Referencial/Representativa", "Sintomática", "Estética", "Metalingüística"], answer: "A", order: 3 },
      { text: "Cuando el lenguaje habla de sí mismo, es función:", options: ["Fática", "Poética", "Metalingüística", "Emotiva"], answer: "C", order: 4 },
      { text: "'¿Me oyes?' sirve para verificar el canal, es función:", options: ["Estética", "Fática", "Apelativa", "Referencial"], answer: "B", order: 5 },
      { text: "Si expreso mis sentimientos: '¡Te amo!', es función:", options: ["Expresiva/Emotiva", "Metalingüística", "Fática", "Representativa"], answer: "A", order: 6 },
      { text: "La función poética se centra en el:", options: ["Emisor", "Receptor", "Mensaje", "Código"], answer: "C", order: 7 },
      { text: "La función referencial se centra en el:", options: ["Canal", "Contexto", "Código", "Emisor"], answer: "B", order: 8 },
      { text: "Función relacionada con el Receptor para influir en su conducta:", options: ["Fática", "Apelativa", "Poética", "Referencial"], answer: "B", order: 9 },
      { text: "Función relacionada con el Código:", options: ["Metalingüística", "Expresiva", "Fática", "Poética"], answer: "A", order: 10 }
    ],
    exam: [
      { text: "'El verbo es núcleo del predicado'. ¿Qué función es?", options: ["Referencial", "Metalingüística", "Poética", "Fática"], answer: "B", order: 1 },
      { text: "En un poema, la función dominante es:", options: ["Fática", "Poética", "Apelativa", "Metalingüística"], answer: "B", order: 2 },
      { text: "¡Ojalá llueva mañana!. ¿Qué función es?", options: ["Expresiva", "Apelativa", "Fática", "Referencial"], answer: "A", order: 3 },
      { text: "Las noticias en el diario cumplen función:", options: ["Expresiva", "Poética", "Referencial", "Fática"], answer: "C", order: 4 },
      { text: "Función que busca abrir, cerrar o mantener el canal:", options: ["Representativa", "Fática", "Poética", "Metalingüística"], answer: "B", order: 5 },
      { text: "Un manual de gramática usa principalmente la función:", options: ["Metalingüística", "Apelativa", "Estética", "Expresiva"], answer: "A", order: 6 },
      { text: "Los avisos publicitarios usan mayormente la función:", options: ["Referencial", "Expresiva", "Apelativa (Compren!)", "Poética"], answer: "C", order: 7 },
      { text: "En '¡Qué asco!', el emisor destaca su estado, es función:", options: ["Expresiva", "Representativa", "Fática", "Metalingüística"], answer: "A", order: 8 },
      { text: "Aló... aló... probando micro. Es función:", options: ["Poética", "Referencial", "Fática", "Apelativa"], answer: "C", order: 9 },
      { text: "Las funciones del lenguaje pueden aparecer mezcladas, pero suele haber una:", options: ["Única", "Dominante/Predominante", "Equivocada", "Inútil"], answer: "B", order: 10 }
    ]
  },
  c5: {
    ex: [
      { text: "La variación regional de una lengua se llama:", options: ["Sociolecto", "Idiolecto", "Dialecto", "Lenguaje"], answer: "C", order: 1 },
      { text: "La variación de la lengua por nivel social o de instrucción es:", options: ["Dialecto", "Sociolecto", "Idiolecto", "Jerga"], answer: "B", order: 2 },
      { text: "¿Qué barrera ocurre cuando hay mucho ruido en la calle?", options: ["Semántica", "Psicológica", "Física", "Fisiológica"], answer: "C", order: 3 },
      { text: "La barrera semántica ocurre por:", options: ["Sordera", "Prejuicios", "Desconocer el significado de palabras", "Fallas eléctricas"], answer: "C", order: 4 },
      { text: "La forma de hablar de un médico con sus colegas es:", options: ["Dialecto", "Tecnolecto (Sociolecto)", "Idiolecto", "Hablar mal"], answer: "B", order: 5 },
      { text: "Si un receptor está triste y no entiende el mensaje, es barrera:", options: ["Física", "Sicológica", "Semántica", "Fisiológica"], answer: "B", order: 6 },
      { text: "El habla particular de un individuo se llama:", options: ["Sociolecto", "Dialecto", "Idiolecto", "Idioma"], answer: "C", order: 7 },
      { text: "Un peruano dice 'choclo' y un mexicano 'elote'. Esto es:", options: ["Idiolecto", "Sociolecto", "Dialecto (Variación regional)", "Error lingüístico"], answer: "C", order: 8 },
      { text: "La jerga es una variante de tipo:", options: ["Diatópica", "Diastrática (Social)", "Diafásica", "Física"], answer: "B", order: 9 },
      { text: "Barrera por defectos en el habla o audición:", options: ["Fisiológica", "Psicológica", "Física", "Semántica"], answer: "A", order: 10 }
    ],
    exam: [
      { text: "Si uso 'palabras difíciles' para impresionar, estoy variando mi:", options: ["Sociolecto (Acrontecto)", "Dialecto", "Idiolecto", "Facultad"], answer: "A", order: 1 },
      { text: "Las variaciones lingüísticas demuestran que la lengua es:", options: ["Estática", "Dinámica y heterogénea", "Muerta", "Perfecta"], answer: "B", order: 2 },
      { text: "Un ruido de estática en la radio es una barrera:", options: ["Fisiológica", "Física", "Semántica", "Psicológica"], answer: "B", order: 3 },
      { text: "Si un niño dice 'mami' y un adulto 'madre', varían por:", options: ["Geografía", "Edad (Sociolecto)", "Sordera", "Lugar"], answer: "B", order: 4 },
      { text: "¿Qué nombre recibe el español hablado en la selva peruana?", options: ["Idioma selvático", "Dialecto amazónico", "Lengua nativa", "Idiolecto"], answer: "B", order: 5 },
      { text: "La adecuación a la situación comunicativa es el:", options: ["Sociolecto", "Dialecto", "Registro / Idiolecto", "Código"], answer: "C", order: 6 },
      { text: "Si alguien usa términos vulgares, se encuentra en el nivel sociolectal:", options: ["Superestándar", "Estándar", "Subestándar", "Técnico"], answer: "C", order: 7 },
      { text: "Una gafa que distorsiona la vista del lector es barrera:", options: ["Psicológica", "Física", "Fisiológica", "Semántica"], answer: "B", order: 8 },
      { text: "El 'replana' peruano es una forma de:", options: ["Dialecto", "Jerga delincuencial", "Idiolecto culto", "Idioma"], answer: "B", order: 9 },
      { text: "Resumen: La comunicación exitosa requiere superar las ____.", options: ["Reglas", "Palabras", "Barreras", "Clases"], answer: "C", order: 10 }
    ]
  }
};

async function updateLesson(client, week, order, theory, title, questionsObj) {
    const lessonRes = await client.query(`
      SELECT l.id FROM lessons l JOIN courses c ON c.id = l.course_id 
      WHERE c.name = 'Comunicación' AND l.week = $1 AND l.order_index = $2 LIMIT 1
    `, [week, order]);

    if (lessonRes.rows.length === 0) {
      console.error(`❌ No se encontró la lección: Comunicación W${week}C${order}`);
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
    console.log(`✅ Comunicación W${week}C${order} Enriquecida.`);
}

async function populate() {
  const client = await pool.connect();
  try {
    console.log('🚀 Iniciando Enriquecimiento Experto: Comunicación Semana 1...');
    
    await updateLesson(client, 1, 1, THEORIES.c1, 'Clase 1: El Proceso Comunicativo y sus Elementos', QUESTIONS.c1);
    await updateLesson(client, 1, 2, THEORIES.c2, 'Clase 2: El Lenguaje, la Lengua y el Habla - Mentes en Contacto', QUESTIONS.c2);
    await updateLesson(client, 1, 3, THEORIES.c3, 'Clase 3: El Signo Lingüístico - La Estructura de la Idea', QUESTIONS.c3);
    await updateLesson(client, 1, 4, THEORIES.c4, 'Clase 4: Las Funciones del Lenguaje según Jakobson', QUESTIONS.c4);
    await updateLesson(client, 1, 5, THEORIES.c5, 'Clase 5: Variaciones de la Lengua y Barreras Comunicativas', QUESTIONS.c5);

    console.log('✅ SEMANA 1 DE COMUNICACIÓN AL 100%!');
  } catch (err) {
    console.error('❌ Error:', err.message);
  } finally {
    client.release();
    await pool.end();
  }
}

populate();
