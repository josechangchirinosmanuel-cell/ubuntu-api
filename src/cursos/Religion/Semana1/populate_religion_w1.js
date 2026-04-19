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
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #334155; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #b45309; font-size: 2.25rem; margin-bottom: 1.5rem; border-bottom: 4px solid #fcd34d; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">📖</span> Clase 1: La Biblia: La Palabra de Dios
        </h2>
        
        <p style="font-size: 1.2rem; margin-bottom: 2rem; color: #475569;">
            La Biblia no es solo un libro, es una biblioteca sagrada escrita por hombres inspirados por Dios para contarnos la historia de su amor por la humanidad.
        </p>

        <div style="background: linear-gradient(135deg, #fffbeb 0%, #fef3c7 100%); border-radius: 24px; padding: 2.5rem; margin-bottom: 3rem; border: 1px solid #fcd34d;">
            <h3 style="color: #78350f; margin-top: 0; font-size: 1.6rem;">Estructura de la Biblia</h3>
            <p>Se divide en dos grandes partes fundamentales:</p>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; margin-top: 1.5rem;">
                <div style="background: white; padding: 1.5rem; border-radius: 16px; border-left: 6px solid #d97706;">
                    <h4 style="color: #9a3412; margin: 0 0 0.5rem 0;">Antiguo Testamento</h4>
                    <p style="font-size: 0.95rem; margin: 0;">46 libros. Narra la creación y la historia del pueblo de Israel antes de la llegada de Jesús.</p>
                </div>
                <div style="background: white; padding: 1.5rem; border-radius: 16px; border-left: 6px solid #b45309;">
                    <h4 style="color: #9a3412; margin: 0 0 0.5rem 0;">Nuevo Testamento</h4>
                    <p style="font-size: 0.95rem; margin: 0;">27 libros. Narra la vida, muerte y resurrección de Jesús, y los inicios de la Iglesia.</p>
                </div>
            </div>
        </div>

        <h3 style="color: #451a03; font-size: 1.75rem;">¿Cómo se escribió?</h3>
        <p>Fue un proceso que duró más de <strong>1,000 años</strong>. Fue escrita por profetas, reyes, sabios y apóstoles. Decimos que es "Palabra de Dios" porque creemos que el Espíritu Santo guio sus mentes y corazones.</p>

        <div style="background: #1e293b; color: white; border-radius: 20px; padding: 2.5rem; margin-bottom: 3rem;">
            <h3 style="color: #fbbf24; margin-top: 0;">💡 ¿Cómo buscar una cita bíblica?</h3>
            <p>Ejemplo: <strong>Génesis 1, 26</strong></p>
            <ul>
                <li><strong>Génesis:</strong> Nombre del Libro.</li>
                <li><strong>1:</strong> Número del Capítulo (el número grande).</li>
                <li><strong>26:</strong> Número del Versículo (el número chiquito).</li>
            </ul>
        </div>

        <div style="border: 2px dashed #b45309; border-radius: 16px; padding: 2rem; background: #fffcf0;">
            <h4 style="color: #78350f; margin-top: 0;">🧘 Mensaje para hoy</h4>
            <p>La Biblia es como una carta de un padre a su hijo. No se lee solo para saber historia, sino para encontrar consuelo, esperanza y guía para ser mejores personas.</p>
        </div>
    </div>
  `,
  c2: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #334155; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #059669; font-size: 2.25rem; margin-bottom: 1.5rem; border-bottom: 4px solid #6ee7b7; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">🌍</span> Clase 2: La Creación y el Cuidado de la Naturaleza
        </h2>
        
        <p style="font-size: 1.2rem; margin-bottom: 2rem; color: #475569;">
            El mundo no es fruto del azar, sino un regalo de amor de Dios. Como seres humanos, se nos ha confiado la tarea de ser los "guardianes" de esta creación.
        </p>

        <div style="background: #f0fdf4; border-radius: 24px; padding: 2.5rem; margin-bottom: 3rem; border: 1px solid #6ee7b7;">
            <h3 style="color: #065f46; margin-top: 0; font-size: 1.6rem;">La Casa Común (Laudato Si')</h3>
            <p>El Papa Francisco nos enseña que el planeta es nuestra "casa común". Todo en ella está conectado: el agua, los animales, el aire y nosotros. Cuidar la naturaleza es una forma de alabar a Dios.</p>
        </div>

        <h3 style="color: #064e3b; font-size: 1.75rem;">¿Qué significa "Gobernar" la tierra?</h3>
        <p>En el Génesis, Dios le pide al hombre que "domine" la tierra. Esto no significa destruirla o usarla egoístamente, sino:</p>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; margin-bottom: 3rem;">
            <div style="background: white; border: 1px solid #e2e8f0; padding: 1.5rem; border-radius: 16px; border-top: 6px solid #10b981;">
                <h4 style="color: #059669; margin: 0 0 0.5rem 0;">Administrar</h4>
                <p style="font-size: 0.9rem;">Usar los recursos con inteligencia para que no se agoten.</p>
            </div>
            <div style="background: white; border: 1px solid #e2e8f0; padding: 1.5rem; border-radius: 16px; border-top: 6px solid #10b981;">
                <h4 style="color: #059669; margin: 0 0 0.5rem 0;">Cultivar</h4>
                <p style="font-size: 0.9rem;">Hacer que la tierra produzca frutos para alimentar a todos.</p>
            </div>
        </div>

        <div style="background: #0f172a; color: white; border-radius: 20px; padding: 2.5rem; margin-bottom: 3rem;">
            <h4 style="color: #4ade80; margin-top: 0;">🌱 Mi Compromiso Cristiano</h4>
            <p>Acciones sencillas como reciclar, no desperdiciar el agua y respetar a los animales son actos de fe. Dios nos dio un jardín, no nos dio un basurero. ¡Seamos sus mejores jardineros!</p>
        </div>
    </div>
  `,
  c3: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #334155; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #6366f1; font-size: 2.25rem; margin-bottom: 1.5rem; border-bottom: 4px solid #c7d2fe; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">✨</span> Clase 3: La Dignidad de la Persona Humana
        </h2>
        
        <p style="font-size: 1.2rem; margin-bottom: 2rem; color: #475569;">
            Eres valioso, único e irrepetible. No por lo que tienes o por lo que sabes, sino por lo que <strong>eres</strong>: un hijo amado de Dios.
        </p>

        <div style="background: #f5f3ff; border-radius: 24px; padding: 2.5rem; margin-bottom: 3rem; border: 1px solid #c7d2fe;">
            <h3 style="color: #4338ca; margin-top: 0; font-size: 1.6rem;">¿Qué es la Dignidad?</h3>
            <p>Es el valor infinito que tiene cada ser humano desde su concepción hasta su muerte natural. La Biblia dice que fuimos creados <strong>"a imagen y semejanza de Dios"</strong>.</p>
        </div>

        <h3 style="color: #1e1b4b; font-size: 1.75rem;">Capacidades Superiores del Ser Humano</h3>
        <p>A diferencia de otros seres de la creación, Dios nos dio dones especiales:</p>
        <ul style="list-style: none; padding: 0;">
            <li style="background: #fafafa; padding: 1.2rem; margin-bottom: 1rem; border-radius: 12px; border-left: 6px solid #818cf8;">🧠 <strong>Inteligencia:</strong> Para buscar la verdad y entender el mundo.</li>
            <li style="background: #fafafa; padding: 1.2rem; margin-bottom: 1rem; border-radius: 12px; border-left: 6px solid #818cf8;">🕊️ <strong>Libertad:</strong> Para elegir el bien y amar.</li>
            <li style="background: #fafafa; padding: 1.2rem; border-radius: 12px; border-left: 6px solid #818cf8;">💓 <strong>Corazón:</strong> Para sentir compasión y perdonar.</li>
        </ul>

        <div style="background: #111827; color: white; border-radius: 20px; padding: 2.5rem; margin-bottom: 3rem; border: 1px solid #4f46e5;">
            <h4 style="color: #a5b4fc; margin-top: 0;">Respetar la Dignidad es:</h4>
            <p style="margin-bottom: 0;">No discriminar a nadie, ayudar al que sufre, defender al que no tiene voz y tratarnos con caridad. Si todos somos hijos de Dios, entonces todos somos hermanos.</p>
        </div>
    </div>
  `,
  c4: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #334155; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #ec4899; font-size: 2.25rem; margin-bottom: 1.5rem; border-bottom: 4px solid #fbcfe8; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">🌟</span> Clase 4: Parábolas de Jesús
        </h2>
        
        <p style="font-size: 1.2rem; margin-bottom: 2rem; color: #475569;">
            Jesús era un gran maestro. No usaba palabras difíciles, sino que contaba historias sencillas de la vida diaria (el campo, la cocina, las ovejas) para enseñarnos grandes verdades sobre Reino de Dios.
        </p>

        <div style="background: #fdf2f8; border-radius: 24px; padding: 2.5rem; margin-bottom: 3rem; border: 1px solid #fbcfe8;">
            <h3 style="color: #9d174d; margin-top: 0; font-size: 1.6rem;">¿Qué es una Parábola?</h3>
            <p>Es una breve narración que utiliza una comparación para transmitir una enseñanza moral o espiritual. Jesús quería que la gente <strong>pensara</strong> y cambiara su forma de actuar.</p>
        </div>

        <h3 style="color: #831843; font-size: 1.75rem;">Dos Parábolas que transforman vidas</h3>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; margin-bottom: 3rem;">
            <div style="background: white; border: 1px solid #e2e8f0; padding: 2rem; border-radius: 20px;">
                <h4 style="color: #db2777; margin-top: 0;">El Buen Samaritano</h4>
                <p style="font-size: 0.9rem;">Enseña que nuestro "prójimo" es todo aquel que necesita ayuda, sin importar su país o religión. El amor es acción.</p>
            </div>
            <div style="background: white; border: 1px solid #e2e8f0; padding: 2rem; border-radius: 20px;">
                <h4 style="color: #db2777; margin-top: 0;">El Hijo Pródigo</h4>
                <p style="font-size: 0.9rem;">Muestra a un Dios que es un Padre misericordioso, siempre listo para perdonarnos y abrazarnos cuando regresamos a Él.</p>
            </div>
        </div>

        <div style="background: #1e293b; color: white; border-radius: 20px; padding: 2rem; border-left: 10px solid #f472b6;">
            <h4 style="color: #fbcfe8; margin-top: 0;">📝 Para reflexionar:</h4>
            <p style="margin-bottom: 0;">¿Quién ha sido un 'buen samaritano' contigo? ¿Cómo puedes ser tú un 'buen samaritano' para alguien de tu salón hoy mismo?</p>
        </div>
    </div>
  `,
  c5: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #334155; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #ea580c; font-size: 2.25rem; margin-bottom: 1.5rem; border-bottom: 4px solid #fed7aa; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">❤️</span> Clase 5: Los Valores Cristianos
        </h2>
        
        <p style="font-size: 1.2rem; margin-bottom: 2rem; color: #475569;">
            Seguir a Jesús no es solo ir a misa, es vivir como Él vivió. Los valores cristianos son la brújula que orienta nuestra conducta hacia el bien.
        </p>

        <div style="background: #fff7ed; border-radius: 24px; padding: 2.5rem; margin-bottom: 3rem; border: 1px solid #fed7aa;">
            <h3 style="color: #9a3412; margin-top: 0; font-size: 1.6rem;">Valores Fundamentales</h3>
            <ul style="list-style: none; padding: 0;">
                <li style="margin-bottom: 1.5rem;">
                    <strong style="color: #c2410c; font-size: 1.1rem;">La Caridad:</strong> El amor desinteresado. Hacer el bien sin esperar nada a cambio.
                </li>
                <li style="margin-bottom: 1.5rem;">
                    <strong style="color: #c2410c; font-size: 1.1rem;">La Honestidad:</strong> Vivir en la verdad. No mentir, no engañar y ser coherente entre lo que digo y hago.
                </li>
                <li style="margin-bottom: 1.5rem;">
                    <strong style="color: #c2410c; font-size: 1.1rem;">La Humildad:</strong> Reconocer que nuestros talentos vienen de Dios y no sentirnos superiores a los demás.
                </li>
                <li>
                    <strong style="color: #c2410c; font-size: 1.1rem;">El Respeto:</strong> Valorar a cada persona y a la creación por ser obra de Dios.
                </li>
            </ul>
        </div>

        <div style="background: #111827; color: white; border-radius: 20px; padding: 2.5rem; margin-bottom: 3rem;">
            <h4 style="color: #fdba74; margin-top: 0;">La Regla de Oro</h4>
            <p style="font-size: 1.4rem; font-style: italic; line-height: 1.5; text-align: center;">
                "Haz a los otros lo que quieras que te hagan a ti"
            </p>
            <p style="text-align: center; margin-top: 1rem; color: #94a3b8;">(Mateo 7, 12)</p>
        </div>
    </div>
  `
};

const QUESTIONS = {
  c1: {
    ex: [
      { text: "¿Qué significa la palabra 'Biblia'?", options: ["Un solo libro", "Conjunto de Libros (Biblioteca)", "Historias antiguas", "Palabras de fe"], answer: "B", order: 1 },
      { text: "¿En cuántas grandes partes se divide la Biblia?", options: ["Tres", "Dos (Antiguo y Nuevo Testamento)", "Cinco", "Diez"], answer: "B", order: 2 },
      { text: "El primer libro de la Biblia es:", options: ["Apocalipsis", "Mateo", "Génesis", "Salmos"], answer: "C", order: 3 },
      { text: "¿Cuántos libros tiene el Nuevo Testamento?", options: ["46", "27", "73", "12"], answer: "B", order: 4 },
      { text: "¿Quién es el autor principal (inspirador) de la Biblia?", options: ["Los apóstoles", "Dios (por el Espíritu Santo)", "Los reyes", "Los científicos"], answer: "B", order: 5 },
      { text: "El Nuevo Testamento trata principalmente sobre:", options: ["La creación del mundo", "La vida y enseñanzas de Jesús", "Las guerras de Israel", "Adán y Eva"], answer: "B", order: 6 },
      { text: "En una cita bíblica (Jn 3, 16), el número '3' representa:", options: ["El versículo", "La página", "El capítulo", "El año"], answer: "C", order: 7 },
      { text: "¿Cómo se llaman los 4 primeros libros del Nuevo Testamento?", options: ["Salmos", "Evangelios", "Epístolas", "Profecías"], answer: "B", order: 8 },
      { text: "La Biblia fue escrita originalmente en:", options: ["Español e Inglés", "Hebreo, Arameo y Griego", "Latín y Francés", "Chino"], answer: "B", order: 9 },
      { text: "Leer la Biblia ayuda al cristiano a:", options: ["Saber más datos", "Conocer a Dios y su voluntad", "Ser más rico", "No tener problemas"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "La Biblia católica tiene en total:", options: ["66 libros", "73 libros", "100 libros", "27 libros"], answer: "B", order: 1 },
      { text: "¿Qué libro narra la salida de los israelitas de Egipto?", options: ["Génesis", "Éxodo", "Levítico", "Mateo"], answer: "B", order: 2 },
      { text: "Los salmos son principalmente:", options: ["Historias", "Poemas y oraciones", "Leyes", "Biografías"], answer: "B", order: 3 },
      { text: "¿Qué significa que la Biblia es 'inspirada'?", options: ["Que es muy bonita", "Que Dios guio a los autores humanos", "Que fue un sueño", "Que no es real"], answer: "B", order: 4 },
      { text: "El último libro de la Biblia es:", options: ["Génesis", "Apocalipsis", "Juan", "Pedro"], answer: "B", order: 5 },
      { text: "Los Profetas del Antiguo Testamento hablaban de parte de:", options: ["Los reyes", "Dios", "El pueblo solamente", "De ellos mismos"], answer: "B", order: 6 },
      { text: "En la cita (Mt 5, 1-12), el '-' entre 1 y 12 significa:", options: ["Y", "De... hasta...", "Menos", "Capítulo"], answer: "B", order: 7 },
      { text: "Los evangelistas son Mateo, Marcos, Lucas y:", options: ["Pedro", "Juan", "Pablo", "Andrés"], answer: "B", order: 8 },
      { text: "El Antiguo Testamento prepara la llegada de:", options: ["Moisés", "Jesús (El Mesías)", "David", "Noé"], answer: "B", order: 9 },
      { text: "La Biblia debe leerse con:", options: ["Mucho orgullo", "Fe y actitud de oración", "Prisa", "Duda"], answer: "B", order: 10 }
    ]
  },
  c2: {
    ex: [
      { text: "Según el Génesis, Dios creó el mundo por:", options: ["Aburrimiento", "Amor", "Necesidad", "Azar"], answer: "B", order: 1 },
      { text: "¿De quién es la responsabilidad de cuidar la naturaleza?", options: ["Solo del Gobierno", "Solo de los científicos", "De todos los seres humanos", "De nadie"], answer: "C", order: 2 },
      { text: "El Papa Francisco llama al planeta:", options: ["El mundo azul", "Nuestra Casa Común", "El jardín de Dios", "La tierra sagrada"], answer: "B", order: 3 },
      { text: "¿Qué significa ser 'administradores' de la creación?", options: ["Ser dueños absolutos", "Cuidar y usar los recursos con responsabilidad", "Destruir lo que queremos", "Vender todo"], answer: "B", order: 4 },
      { text: "Dios descansó el séptimo día para enseñarnos la importancia de:", options: ["Dormir mucho", "La oración y el descanso (Día del Señor)", "No trabajar nunca", "Salir de paseo"], answer: "B", order: 5 },
      { text: "La encíclica del Papa Francisco sobre el medio ambiente se llama:", options: ["Génesis", "Laudato Si' (Alabado seas)", "Fe y Razón", "Paz en la tierra"], answer: "B", order: 6 },
      { text: "Un pecado contra la creación es:", options: ["Plantar árboles", "Contaminar el agua y el aire por egoísmo", "Reciclar", "Cuidar a los animales"], answer: "B", order: 7 },
      { text: "Todo en la creación refleja la gloria de:", options: ["Los hombres", "Dios", "La ciencia", "El dinero"], answer: "B", order: 8 },
      { text: "Cuidar el medio ambiente es una forma de:", options: ["Perder tiempo", "Amar al prójimo y al creador", "Ser moderno", "Gastar dinero"], answer: "B", order: 9 },
      { text: "El ser humano es la corona de la creación porque tiene:", options: ["Mucha fuerza", "Inteligencia, libertad y capacidad de amar", "Mucho dinero", "Mejor ropa"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "¿Qué frase describe mejor la creación según la Biblia?", options: ["Y Dios vio que era malo", "Y Dios vio que era muy bueno", "Dios no tuvo nada que ver", "Fue una explosión"], answer: "B", order: 1 },
      { text: "La 'ecología integral' propuesta por el Papa incluye:", options: ["Solo plantas", "Cuidado del ambiente y de los pobres", "Solo leyes", "No incluye nada"], answer: "B", order: 2 },
      { text: "Contaminar el planeta es una falta de [...] a las generaciones futuras:", options: ["Dinero", "Respeto y amor", "Tiempo", "Luz"], answer: "B", order: 3 },
      { text: "¿Qué pidió Dios al hombre en el Edén?", options: ["Que lo destruya", "Que lo cultive y lo guarde", "Que lo venda", "Que se vaya"], answer: "B", order: 4 },
      { text: "El agua es un regalo que debe ser:", options: ["Solo para los ricos", "Accesible para todos", "Desperdiciada", "Cobrada muy cara siempre"], answer: "B", order: 5 },
      { text: "Respetar la vida animal es parte del:", options: ["Deporte", "Respeto al plan de Dios", "Ocio", "Miedo"], answer: "B", order: 6 },
      { text: "Laudato Si' significa:", options: ["Hola a todos", "Alabado seas", "Cuiden el río", "Paz mundial"], answer: "B", order: 7 },
      { text: "El consumismo excesivo:", options: ["Ayuda al planeta", "Daña la casa común y genera basura", "Es bueno para la fe", "No tiene impacto"], answer: "B", order: 8 },
      { text: "El sol, la luna y las estrellas fueron creados para:", options: ["Darnos miedo", "Alumbrar y marcar los tiempos y estaciones", "Solo para fotos", "No sirven"], answer: "B", order: 9 },
      { text: "Podemos alabar a Dios en la naturaleza mediante:", options: ["La admiración y el cuidado", "El olvido", "La basura", "El ruido"], answer: "B", order: 10 }
    ]
  },
  c3: {
    ex: [
      { text: "¿Por qué el ser humano tiene una dignidad especial?", options: ["Porque es más fuerte", "Porque fue creado a imagen y semejanza de Dios", "Porque sabe hablar", "Porque tiene tecnología"], answer: "B", order: 1 },
      { text: "La dignidad humana es un valor:", options: ["Que se gana con el tiempo", "Que cada persona tiene desde su concepción", "Solo para los buenos", "Solo para los adultos"], answer: "B", order: 2 },
      { text: "Un don exclusivo del ser humano dado por Dios es:", options: ["La velocidad", "La libertad y el razonamiento", "El pelaje", "La vista"], answer: "B", order: 3 },
      { text: "Respetar la dignidad del prójimo significa tratarlos con:", options: ["Miedo", "Caridad, respeto y justicia", "Indiferencia", "Orgullo"], answer: "B", order: 4 },
      { text: "Ante Dios, todos los seres humanos somos:", options: ["Diferentes en valor", "Iguales en dignidad y derechos", "Competidores", "Extraños"], answer: "B", order: 5 },
      { text: "Dignidad significa que la persona es valiosa por:", options: ["Lo que tiene", "Lo que es (hijo de Dios)", "Lo que hace", "Su fama"], answer: "B", order: 6 },
      { text: "Vulnerar la dignidad es:", options: ["Saludar", "Insultar, discriminar o maltratar a alguien", "Ayudar", "Rezar"], answer: "B", order: 7 },
      { text: "La libertad nos permite:", options: ["Hacer lo que sea aunque dañe", "Elegir el bien y amar a Dios", "No tener reglas", "Estar dormidos"], answer: "B", order: 8 },
      { text: "¿Qué significa ser 'semejantes' a Dios?", options: ["Ser dioses nosotros", "Reflejar su amor, bondad y justicia", "Tener alas", "Ser invisibles"], answer: "B", order: 9 },
      { text: "El racismo y la discriminación van contra:", options: ["La moda", "La voluntad de Dios y la dignidad humana", "El clima", "Nada"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "Jesús defendió la dignidad de los más:", options: ["Ricos", "Pobres y marginados", "Poderosos", "Soldados"], answer: "B", order: 1 },
      { text: "El mandamiento 'Amarás a tu prójimo como a ti mismo' se basa en la:", options: ["Suerte", "Dignidad del otro", "Envidia", "Fuerza"], answer: "B", order: 2 },
      { text: "La vida humana debe protegerse desde:", options: ["Los 20 años", "La concepción hasta la muerte natural", "El colegio", "La jubilación"], answer: "B", order: 3 },
      { text: "El egoísmo es lo contrario de reconocer la:", options: ["Dignidad", "Riqueza", "Estatura", "Luz"], answer: "B", order: 4 },
      { text: "El perdón restaura la [...] de las relaciones:", options: ["Pelea", "Dignidad y paz", "Tristeza", "Venganza"], answer: "B", order: 5 },
      { text: "Ser imagen de Dios implica tener un alma:", options: ["Mortal", "Espiritual e inmortal", "De papel", "Invisible solamente"], answer: "B", order: 6 },
      { text: "¿Qué capacidad nos permite distinguir el bien del mal?", options: ["El hambre", "La conciencia moral", "La sed", "El sueño"], answer: "B", order: 7 },
      { text: "El servicio a los demás es una forma de honrar a:", options: ["Dios en el hermano", "Uno mismo", "Nadie", "La televisión"], answer: "A", order: 8 },
      { text: "Nadie es más o menos hombre por su:", options: ["Dinero o condición social", "Dignidad", "Alma", "Amor"], answer: "A", order: 9 },
      { text: "La verdadera libertad se usa para:", options: ["Pecar", "Servir y amar", "No hacer nada", "Enojarse"], answer: "B", order: 10 }
    ]
  },
  c4: {
    ex: [
      { text: "¿Qué es una parábola?", options: ["Una mentira", "Una historia corta con enseñanza (comparación)", "Un tipo de oración", "Un canto"], answer: "B", order: 1 },
      { text: "En la parábola del Buen Samaritano, ¿quién ayudó al herido?", options: ["El sacerdote", "El samaritano (considerado extranjero)", "El levita", "Nadie"], answer: "B", order: 2 },
      { text: "¿Qué enseña la parábola del Sembrador?", options: ["Cómo cocinar", "Cómo la Palabra de Dios crece según nuestro corazón", "A vender frutas", "A regar flores"], answer: "B", order: 3 },
      { text: "La parábola del Hijo Pródigo muestra el amor de Dios como un:", options: ["Rey severo", "Padre misericordioso", "Juez enojado", "Policía"], answer: "B", order: 4 },
      { text: "¿A quién consideraba Jesús como 'prójimo'?", options: ["Solo a su familia", "A cualquier persona que necesite ayuda", "Solo a sus amigos", "A nadie"], answer: "B", order: 5 },
      { text: "Jesús enseñaba en parábolas para que:", options: ["Nadie entienda", "Llegar al corazón de la gente sencilla", "Ser famoso", "Para que no le pregunten"], answer: "B", order: 6 },
      { text: "La parábola de la Oveja Perdida nos dice que Dios:", options: ["Nos deja si pecamos", "Nos busca con amor hasta encontrarnos", "Nos castiga", "Se olvida de nosotros"], answer: "B", order: 7 },
      { text: "En el Buen Samaritano, la enseñanza central es:", options: ["Viajar solo", "La misericordia y el amor al prójimo", "No ir por caminos peligrosos", "Cuidar el dinero"], answer: "B", order: 8 },
      { text: "El mensaje de las parábolas es para:", options: ["Solo los sabios", "Todos nosotros hoy en día", "Solo la gente antigua", "Nadie"], answer: "B", order: 9 },
      { text: "La 'semilla' en las parábolas representa:", options: ["El dinero", "La Palabra de Dios", "La comida", "La suerte"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "La parábola del Grano de Mostaza explica que el Reino de Dios:", options: ["Es muy grande siempre", "Empieza pequeño y crece inmensamente", "Es invisible", "No existe"], answer: "B", order: 1 },
      { text: "¿Qué valor resalta en el Buen Samaritano?", options: ["La valentía", "La compasión", "La fuerza", "La puntualidad"], answer: "B", order: 2 },
      { text: "El padre del hijo pródigo representa a:", options: ["Adán", "Dios Padre", "San Pedro", "Un vecino"], answer: "B", order: 3 },
      { text: "¿Qué representan las 'espinas' en la parábola del sembrador?", options: ["Las alegrías", "Las preocupaciones y riquezas que ahogan la fe", "Las flores", "La lluvia"], answer: "B", order: 4 },
      { text: "La parábola del Rico Epulón y Lázaro advierte sobre:", options: ["La falta de caridad", "Ser muy estudioso", "Ser muy rápido", "El clima"], answer: "A", order: 5 },
      { text: "¿Qué encontró el hombre en la parábola del Tesoro Escondido?", options: ["Piedras", "El Reino de Dios (su valor supremo)", "Ropa", "Agua"], answer: "B", order: 6 },
      { text: "Misericordia significa poner el [...] en la miseria del otro:", options: ["Pie", "Corazón", "Ojo", "Dinero"], answer: "B", order: 7 },
      { text: "Los que no ayudaron al herido en el Buen Samaritano tenían excusas:", options: ["Mecánicas", "Religiosas y de prisa", "De alegría", "De miedo"], answer: "B", order: 8 },
      { text: "Jesús es el [...] que da la vida por sus ovejas:", options: ["Lobo", "Buen Pastor", "Rey", "Camino"], answer: "B", order: 9 },
      { text: "Aprender del Hijo Pródigo nos ayuda a:", options: ["Irnos de casa", "Saber pedir perdón y volver a Dios", "Ser rebeldes", "Gastar dinero"], answer: "B", order: 10 }
    ]
  },
  c5: {
    ex: [
      { text: "¿Cuál es el valor más importante para un cristiano?", options: ["La fuerza", "El Amor (Caridad)", "La fama", "El dinero"], answer: "B", order: 1 },
      { text: "Ser honesto significa:", options: ["Decir la verdad siempre", "Mentir si es necesario", "Copiar en exámenes", "No devolver lo prestado"], answer: "A", order: 2 },
      { text: "La humildad consiste en:", options: ["Sentirse menos que todos", "Reconocer que Dios es la fuente de nuestros dones", "Pobreza extrema", "Tristeza"], answer: "B", order: 3 },
      { text: "Respetar a los padres es:", options: ["Aburrido", "Un mandamiento y un valor cristiano", "Innecesario", "Solo para niños"], answer: "B", order: 4 },
      { text: "La solidaridad es:", options: ["Solo dar propinas", "Colaborar y compartir con los que sufren", "Mirar de lejos", "Ignorar al pobre"], answer: "B", order: 5 },
      { text: "¿Qué es la 'Regla de Oro'?", options: ["Tener mucho oro", "Hacer a los demás lo que quieres que te hagan a ti", "Ser el primero siempre", "Ganar medallas"], answer: "B", order: 6 },
      { text: "La gratitud es:", options: ["No decir nada", "Saber dar gracias a Dios y a las personas", "Ser tacaño", "Olvido"], answer: "B", order: 7 },
      { text: "Vivir los valores nos hace más parecidos a:", options: ["Un famoso", "Jesús", "Un superhéroe", "Nadie"], answer: "B", order: 8 },
      { text: "La obediencia cristiana se basa en el:", options: ["Miedo", "Amor y confianza", "Castigo", "Poder"], answer: "B", order: 9 },
      { text: "Un cristiano debe ser constructor de:", options: ["Guerras", "Paz y fraternidad", "Odio", "Rascacielos"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "El cristiano 'luz del mundo' significa que:", options: ["Usa linternas", "Da buen ejemplo con sus acciones", "Sabe mucho de electricidad", "Es amarillo"], answer: "B", order: 1 },
      { text: "La paz es fruto de la:", options: ["Guerra", "Justicia y amor", "Suerte", "Fuerza"], answer: "B", order: 2 },
      { text: "La fe sin obras (acciones de amor) está:", options: ["Viva", "Muerta", "Muy bien", "Dormida"], answer: "B", order: 3 },
      { text: "El servicio desinteresado se llama también:", options: ["Negocio", "Gratuidad / Caridad", "Trabajo", "Ocio"], answer: "B", order: 4 },
      { text: "Perdonar a quienes nos ofenden es un valor de:", options: ["Debilidad", "Fortaleza cristiana", "Miedo", "Ignorancia"], answer: "B", order: 5 },
      { text: "La alegría cristiana nace de:", options: ["Tener muchas cosas", "Saberse amado por Dios", "Las fiestas", "La televisión"], answer: "B", order: 6 },
      { text: "Ser coherente es:", options: ["Decir una cosa y hacer otra", "Que mis acciones coincidan con mi fe", "Hacer lo que todos hacen", "No pensar"], answer: "B", order: 7 },
      { text: "La paciencia nos ayuda a:", options: ["Enojarnos rápido", "Saber esperar y confiar en Dios", "Ser lentos", "Perder tiempo"], answer: "B", order: 8 },
      { text: "El mayor mandamiento según Jesús es:", options: ["Estudiar mucho", "Amar a Dios y al prójimo", "Ser jefe", "Viajar"], answer: "B", order: 9 },
      { text: "Los valores cristianos sirven para:", options: ["Solo para la iglesia", "Construir un mundo más justo y humano", "Ser populares", "No sirven"], answer: "B", order: 10 }
    ]
  }
};

async function updateLesson(client, week, order, theory, title, questionsObj) {
    const lessonRes = await client.query(`
      SELECT l.id FROM lessons l JOIN courses c ON c.id = l.course_id 
      WHERE c.name = 'Religión' AND l.week = $1 AND l.order_index = $2 LIMIT 1
    `, [week, order]);

    if (lessonRes.rows.length === 0) {
      console.error(`❌ No se encontró la lección: Religión W${week}C${order}`);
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
    console.log(`✅ Religión W${week}C${order} Enriquecida.`);
}

async function populate() {
  const client = await pool.connect();
  try {
    console.log('🚀 Iniciando Carga de Religión Semana 1...');
    
    await updateLesson(client, 1, 1, THEORIES.c1, 'Clase 1: La Biblia: Nuestra Guía de Fe', QUESTIONS.c1);
    await updateLesson(client, 1, 2, THEORIES.c2, 'Clase 2: La Creación: Nuestro Hogar Sagrado', QUESTIONS.c2);
    await updateLesson(client, 1, 3, THEORIES.c3, 'Clase 3: La Dignidad Humana: Imagen de Dios', QUESTIONS.c3);
    await updateLesson(client, 1, 4, THEORIES.c4, 'Clase 4: Parábolas: Historias con corazón', QUESTIONS.c4);
    await updateLesson(client, 1, 5, THEORIES.c5, 'Clase 5: Viviendo los Valores Cristianos', QUESTIONS.c5);

    console.log('✅ RELIGIÓN SEMANA 1 COMPLETADA.');
  } catch (err) {
    console.error('❌ Error:', err.message);
  } finally {
    client.release();
    await pool.end();
  }
}

populate();
