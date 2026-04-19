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
        <h2 style="color: #ea580c; font-size: 2.25rem; margin-bottom: 1.5rem; border-bottom: 4px solid #fed7aa; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">✝️</span> Clase 1: La Vida de Jesús: Amor en Acción
        </h2>
        
        <p style="font-size: 1.2rem; margin-bottom: 2rem; color: #475569;">
            Jesús no solo habló de amor, él lo vivió en cada paso. Su vida es el ejemplo perfecto de cómo podemos transformar el mundo a través de la compasión y el servicio.
        </p>

        <div style="background: #fff7ed; border-radius: 24px; padding: 2.5rem; margin-bottom: 3rem; border: 1px solid #fed7aa;">
            <h3 style="color: #9a3412; margin-top: 0; font-size: 1.6rem;">Sentir con el otro: Misecordia</h3>
            <p>La palabra misericordia significa "poner el corazón en la miseria del otro". Jesús siempre se acercó a los que el mundo rechazaba: los enfermos, los pecadores, los pobres y los niños.</p>
        </div>

        <h3 style="color: #7c2d12; font-size: 1.75rem;">Momentos Clave de su Vida</h3>
        <ul style="list-style: none; padding: 0;">
            <li style="background: white; padding: 1.2rem; margin-bottom: 1rem; border-radius: 12px; border-left: 6px solid #f97316; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05);">💪 <strong>Servicio Humilde:</strong> Lavó los pies a sus discípulos para enseñarnos que el más grande es el que sirve.</li>
            <li style="background: white; padding: 1.2rem; margin-bottom: 1rem; border-radius: 12px; border-left: 6px solid #f97316; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05);">🙏 <strong>Oración Constante:</strong> Siempre buscaba momentos a solas con su Padre Dios para recobrar fuerzas.</li>
            <li style="background: white; padding: 1.2rem; border-radius: 12px; border-left: 6px solid #f97316; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05);">🕊️ <strong>Perdón en la Cruz:</strong> Incluso en su momento más difícil, rezó por quienes lo maltrataban: "Padre, perdónalos porque no saben lo que hacen".</li>
        </ul>

        <div style="background: #111827; color: white; border-radius: 20px; padding: 2.5rem; margin-top: 3rem;">
            <h4 style="color: #fdba74; margin-top: 0;">¿Cómo imitar a Jesús hoy?</h4>
            <p style="margin-bottom: 0;">No necesitas hacer milagros asombrosos. Sonreír al que está triste, ayudar a un compañero con la tarea o defender al que sufre injusticia son formas reales de vivir como Jesús.</p>
        </div>
    </div>
  `,
  c2: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #334155; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #1e40af; font-size: 2.25rem; margin-bottom: 1.5rem; border-bottom: 4px solid #bfdbfe; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">⛰️</span> Clase 2: Las Bienaventuranzas: Camino a la Felicidad
        </h2>
        
        <p style="font-size: 1.2rem; margin-bottom: 2rem; color: #475569;">
            En el "Sermón del Monte", Jesús dio vuelta a los valores del mundo. Nos enseñó que la verdadera felicidad no está en el dinero o el poder, sino en la sencillez del corazón.
        </p>

        <div style="background: #eff6ff; border-radius: 24px; padding: 2.5rem; margin-bottom: 3rem; border: 1px solid #bfdbfe;">
            <h3 style="color: #1e3a8a; margin-top: 0; font-size: 1.6rem;">¿Qué significa Bienaventurado?</h3>
            <p>Significa "Feliz", "Dichoso", "Afortunado ante los ojos de Dios". Jesús nos presenta un mapa para llegar al Reino de los Cielos.</p>
        </div>

        <h3 style="color: #1e3a8a; font-size: 1.75rem;">Algunas Bienaventuranzas explicadas</h3>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; margin-bottom: 3rem;">
            <div style="background: white; padding: 1.5rem; border-radius: 16px; border: 1px solid #e2e8f0; border-top: 6px solid #3b82f6;">
                <h4 style="color: #2563eb; margin: 0 0 0.5rem 0;">Los pobres de espíritu</h4>
                <p style="font-size: 0.9rem;">Son los que no confían solo en sus riquezas, sino que necesitan a Dios en su vida.</p>
            </div>
            <div style="background: white; padding: 1.5rem; border-radius: 16px; border: 1px solid #e2e8f0; border-top: 6px solid #3b82f6;">
                <h4 style="color: #2563eb; margin: 0 0 0.5rem 0;">Los que trabajan por la paz</h4>
                <p style="font-size: 0.9rem;">No son los que evitan problemas, sino los que activamente crean armonía y perdón.</p>
            </div>
            <div style="background: white; padding: 1.5rem; border-radius: 16px; border: 1px solid #e2e8f0; border-top: 6px solid #3b82f6;">
                <h4 style="color: #2563eb; margin: 0 0 0.5rem 0;">Los limpios de corazón</h4>
                <p style="font-size: 0.9rem;">Los que tienen intenciones sinceras y buscan el bien sin dobleces.</p>
            </div>
            <div style="background: white; padding: 1.5rem; border-radius: 16px; border: 1px solid #e2e8f0; border-top: 6px solid #3b82f6;">
                <h4 style="color: #2563eb; margin: 0 0 0.5rem 0;">Los hambrientos de justicia</h4>
                <p style="font-size: 0.9rem;">Aquellos que no se conforman con un mundo injusto y actúan para cambiarlo.</p>
            </div>
        </div>

        <div style="background: #1e293b; color: white; border-radius: 20px; padding: 2rem; border-left: 10px solid #2563eb;">
            <h4 style="color: #60a5fa; margin-top: 0;">Un reto a contracorriente</h4>
            <p style="margin-bottom: 0;">Mientras el mundo dice "sé el primero y pisa a los demás", Jesús dice "sé humilde y sirve". ¿Cuál camino eliges hoy?</p>
        </div>
    </div>
  `,
  c3: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #334155; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #7c2d12; font-size: 2.25rem; margin-bottom: 1.5rem; border-bottom: 4px solid #fdba74; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">🤝</span> Clase 3: El Perdón y la Reconciliación
        </h2>
        
        <p style="font-size: 1.2rem; margin-bottom: 2rem; color: #475569;">
            El perdón no es un sentimiento, es una decisión. Sanar las heridas causadas por el rencor nos permite vivir en la paz que Jesús nos prometió.
        </p>

        <div style="background: #fdf2f8; border-radius: 24px; padding: 2.5rem; margin-bottom: 3rem; border: 1px solid #fbcfe8;">
            <h3 style="color: #9d174d; margin-top: 0; font-size: 1.6rem;">¿Por qué perdonar?</h3>
            <p>Jesús nos enseñó en el Padre Nuestro: <strong>"Perdona nuestras deudas así como nosotros perdonamos a los que nos deben"</strong>. Perdonar nos libera del peso de la amargura y nos hace más humanos.</p>
        </div>

        <h3 style="color: #831843; font-size: 1.75rem;">Pasos para una Reconciliación verdadera</h3>
        <ol style="padding-left: 1.5rem;">
            <li style="margin-bottom: 1rem;"><strong>Reconocer el error:</strong> Ser valientes para admitir cuando hemos lastimado a alguien.</li>
            <li style="margin-bottom: 1rem;"><strong>Pedir perdón sinceramente:</strong> No por obligación, sino por amor.</li>
            <li style="margin-bottom: 1rem;"><strong>Reparar el daño:</strong> Si rompí algo, lo arreglo; si mentí, digo la verdad; si insulté, pido disculpas y trato mejor.</li>
            <li><strong>Decididr no guardar rencor:</strong> Soltar el deseo de venganza.</li>
        </ol>

        <div style="background: #111827; color: white; border-radius: 20px; padding: 2.5rem; margin-top: 3rem; border: 2px dashed #ec4899;">
            <h4 style="color: #fbcfe8; margin-top: 0;">💡 La fuerza del perdón</h4>
            <p style="margin-bottom: 0;">Perdonar no significa decir "lo que hiciste está bien", significa decir "no voy a dejar que tu error destruya mi paz y mi capacidad de amar".</p>
        </div>
    </div>
  `,
  c4: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #334155; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #166534; font-size: 2.25rem; margin-bottom: 1.5rem; border-bottom: 4px solid #86efac; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">✨</span> Clase 4: Santos de Hoy: Modelos de Fe
        </h2>
        
        <p style="font-size: 1.2rem; margin-bottom: 2rem; color: #475569;">
            Los santos no son personas perfectas de otra época, son personas que amaron mucho a Dios y a los demás en su tiempo. ¡Hoy también hay santos entre nosotros!
        </p>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; margin-bottom: 3rem;">
            <div style="background: #f0fdf4; padding: 2rem; border-radius: 24px; border-top: 8px solid #22c55e;">
                <h4 style="color: #15803d; margin-top: 0; font-size: 1.4rem;">Santa Teresa de Calcuta</h4>
                <p>Dedicó su vida a cuidar a "los más pobres entre los pobres" en la India. Nos enseñó que "la paz comienza con una sonrisa".</p>
            </div>
            <div style="background: #f0fdf4; padding: 2rem; border-radius: 24px; border-top: 8px solid #16a34a;">
                <h4 style="color: #15803d; margin-top: 0; font-size: 1.4rem;">San Juan Pablo II</h4>
                <p>El Papa viajero que promovió la paz en el mundo y el perdón. Nos dijo: "No tengan miedo de ser santos".</p>
            </div>
        </div>

        <h3 style="color: #14532d; font-size: 1.75rem;">¿Qué es la Santidad?</h3>
        <p>No es hacer cosas raras o estar siempre en la iglesia. La santidad es hacer las cosas ordinarias (estudiar, jugar, ayudar en casa) con un amor <strong>extraordinario</strong>.</p>

        <div style="background: #0f172a; color: white; border-radius: 20px; padding: 2.5rem; border-left: 10px solid #10b981;">
            <h4 style="color: #4ade80; margin-top: 0;">Llamados a ser Luz</h4>
            <p style="margin-bottom: 0;">Dios te llama a ser santo en tu propia vida. Puedes ser el "santo" de tu barrio siendo honesto, o el "santo" de tu salón integrando al que está solo. ¡Atrévete!</p>
        </div>
    </div>
  `,
  c5: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #334155; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #b91c1c; font-size: 2.25rem; margin-bottom: 1.5rem; border-bottom: 4px solid #fecaca; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">❤️</span> Clase 5: El Mandamiento del Amor
        </h2>
        
        <p style="font-size: 1.2rem; margin-bottom: 2rem; color: #475569;">
            Llegamos al final de nuestro camino. Todo lo que hemos aprendido se resume en una sola palabra: <strong>Amar</strong>. Es el sello que identifica a un verdadero amigo de Jesús.
        </p>

        <div style="background: #fff1f2; border-radius: 24px; padding: 2.5rem; margin-bottom: 3rem; border: 1px solid #fecaca;">
            <h3 style="color: #991b1b; margin-top: 0; font-size: 1.6rem; text-align: center;">El Mandamiento Nuevo</h3>
            <p style="font-size: 1.4rem; font-style: italic; text-align: center; color: #be123c;">
                "Les doy un mandamiento nuevo: que se amen los unos a los otros como Yo los he amado"
            </p>
            <p style="text-align: right; color: #9f1239;">(Juan 13, 34)</p>
        </div>

        <h3 style="color: #881337; font-size: 1.75rem;">¿Cómo amó Jesús?</h3>
        <ul>
            <li><strong>Sin fronteras:</strong> Amó incluso a sus enemigos.</li>
            <li><strong>Hasta el extremo:</strong> Dio su vida por nosotros.</li>
            <li><strong>Totalmente gratuito:</strong> No pidió nada a cambio.</li>
        </ul>

        <div style="background: #111827; color: white; border-radius: 20px; padding: 2.5rem; border: 2px solid #ef4444;">
            <h4 style="color: #fca5a5; margin-top: 0;">Tu misión ahora</h4>
            <p style="margin-bottom: 0;">El curso de Religión no termina aquí, empieza afuera. Lleva lo que has aprendido a tu familia, tus amigos y tu comunidad. Recuerda: Don de Dios hemos recibido, don de Dios debemos dar. ¡Ve y ama!</p>
        </div>
    </div>
  `
};

const QUESTIONS = {
  c1: {
    ex: [
      { text: "¿A quiénes prefería Jesús en su misión?", options: ["A los ricos", "A los pobres, enfermos y pecadores", "A los soldados", "A nadie"], answer: "B", order: 1 },
      { text: "¿Qué significa el gesto de Jesús de lavar los pies a sus apóstoles?", options: ["Que le gustaba la limpieza", "Humildad y servicio a los demás", "Que era un esclavo", "Que tenía prisa"], answer: "B", order: 2 },
      { text: "En la cruz, Jesús pidió perdón por:", options: ["Él mismo", "Quienes lo estaban matando", "Solo sus amigos", "Solo por los buenos"], answer: "B", order: 3 },
      { text: "¿Qué significa tener misericordia?", options: ["Tener miedo", "Sentir compasión y ayudar al que sufre", "Enojarse", "Ignorar"], answer: "B", order: 4 },
      { text: "Jesús siempre buscaba momentos a solas para:", options: ["Dormir", "Orar a su Padre Dios", "Planear guerras", "Escapar"], answer: "B", order: 5 },
      { text: "¿Cómo llamó Jesús a Dios?", options: ["Rey", "Abba (Papá)", "Juez", "Señor"], answer: "B", order: 6 },
      { text: "Un milagro de Jesús es un signo de su:", options: ["Poder mágico", "Amor y del Reino de Dios", "Orgullo", "Fama"], answer: "B", order: 7 },
      { text: "Jesús nos enseñó que el más grande es el que:", options: ["Más manda", "Más sirve", "Más dinero tiene", "Más grita"], answer: "B", order: 8 },
      { text: "La vida de Jesús se narra en los:", options: ["Salmos", "Evangelios", "Leyes", "Cuentos"], answer: "B", order: 9 },
      { text: "La resurrección de Jesús significa que el Amor es más fuerte que:", options: ["El viento", "La muerte y el pecado", "El sol", "El dinero"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "¿Cuál fue el principal mensaje de Jesús?", options: ["Tengan miedo", "El Reino de Dios está cerca, conviértanse y crean", "Sean ricos", "No hagan nada"], answer: "B", order: 1 },
      { text: "Jesús nació en un lugar humilde para enseñarnos la:", options: ["Riqueza", "Sencillez", "Pobreza extrema", "Tristeza"], answer: "B", order: 2 },
      { text: "Seguimos a Jesús porque Él es 'El Camino, la Verdad y la [...]':", options: ["Luz", "Vida", "Fuerza", "Gloria"], answer: "B", order: 3 },
      { text: "La Última Cena fue el momento en que Jesús instituyó la:", options: ["Iglesia", "Eucaristía", "Confirmación", "Navidad"], answer: "B", order: 4 },
      { text: "Jesús curaba a los enfermos movido por la:", options: ["Curiosidad", "Compasión", "Ganancia", "Obligación"], answer: "B", order: 5 },
      { text: "Las enseñanzas de Jesús se encuentran en el:", options: ["Antiguo Testamento", "Nuevo Testamento", "Libro de actas", "Cine"], answer: "B", order: 6 },
      { text: "Para Jesús, los niños son importantes porque de ellos es el:", options: ["Colegio", "Reino de los Cielos", "Juguete", "Mundo"], answer: "B", order: 7 },
      { text: "Jesús nos enseña a llamar a Dios nuestro:", options: ["Jefe", "Padre", "Rey", "Creador distante"], answer: "B", order: 8 },
      { text: "El sacrificio de Jesús en la cruz fue por:", options: ["Solo unos pocos", "Toda la humanidad por amor", "Nadie", "Él mismo"], answer: "B", order: 9 },
      { text: "Ser discípulo de Jesús significa:", options: ["Saber mucha biblia", "Vivir como Él vivió amando a todos", "No tener amigos", "Solo ir a misa"], answer: "B", order: 10 }
    ]
  },
  c2: {
    ex: [
      { text: "¿Dónde dio Jesús el sermón de las Bienaventuranzas?", options: ["En la ciudad", "En el Monte", "En el templo", "En un barco"], answer: "B", order: 1 },
      { text: "¿Qué significa ser 'bienaventurado'?", options: ["Ser rico", "Ser feliz ante Dios", "Tener suerte", "Ser famoso"], answer: "B", order: 2 },
      { text: "¿Quiénes verán a Dios según las bienaventuranzas?", options: ["Los más inteligentes", "Los limpios de corazón", "Los más fuertes", "Los reyes"], answer: "B", order: 3 },
      { text: "Los que trabajan por la paz serán llamados:", options: ["Policías", "Hijos de Dios", "Diplomáticos", "Soldados"], answer: "B", order: 4 },
      { text: "Los hambrientos de justicia serán:", options: ["Castigados", "Saciados", "Olvidados", "Ricos"], answer: "B", order: 5 },
      { text: "Las bienaventuranzas son el carne de identidad del:", options: ["Ciudadano", "Cristiano", "Político", "Estudiante"], answer: "B", order: 6 },
      { text: "Jesús dice que son felices los que lloran porque serán:", options: ["Burlados", "Consolados", "Ignorados", "Mojados"], answer: "B", order: 7 },
      { text: "Ser 'pobre de espíritu' significa:", options: ["No tener dinero", "Poner la confianza en Dios y no en las cosas", "Ser triste", "No pensar"], answer: "B", order: 8 },
      { text: "¿Qué bienaventuranza se refiere a ser amables y pacientes?", options: ["Los ricos", "Los mansos", "Los fuertes", "Los alegres"], answer: "B", order: 9 },
      { text: "Las bienaventuranzas nos invitan a un cambio de:", options: ["Ropa", "Corazón y mentalidad", "Colegio", "Nombre"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "Las bienaventuranzas son la [...] de la nueva ley de Jesús:", options: ["Cárcel", "Estructura / Resumen", "Opción", "Olvido"], answer: "B", order: 1 },
      { text: "Sufrir persecución por causa de la justicia lleva al:", options: ["Miedo", "Reino de los Cielos", "Olvido", "Enojo"], answer: "B", order: 2 },
      { text: "La 'mansedumbre' no es debilidad, sino [...] bajo control:", options: ["Fuerza", "Amor y paciencia", "Pereza", "Miedo"], answer: "B", order: 3 },
      { text: "Los bienaventurados son los que el mundo a veces considera:", options: ["Los mejores", "Los últimos o perdedores", "Los reyes", "Los jefes"], answer: "B", order: 4 },
      { text: "Tener 'limpio el corazón' es no tener:", options: ["Sangre", "Malas intenciones ni egoísmo", "Agua", "Comida"], answer: "B", order: 5 },
      { text: "Las bienaventuranzas prometen una felicidad:", options: ["Pasajera", "Eterna y profunda", "De un momento", "Solo material"], answer: "B", order: 6 },
      { text: "¿Cuántas son las bienaventuranzas principales?", options: ["Tres", "Ocho", "Doce", "Cinco"], answer: "B", order: 7 },
      { text: "¿Qué mandamiento nuevo refuerzan las bienaventuranzas?", options: ["El del amor", "El del miedo", "El de la fuerza", "Ninguno"], answer: "A", order: 8 },
      { text: "Ser misericordioso trae como promesa recibir:", options: ["Dinero", "Misericordia de Dios", "Fama", "Poder"], answer: "B", order: 9 },
      { text: "Las bienaventuranzas orientan nuestras acciones hacia el:", options: ["Mal", "Bien y el Reino", "Negocio", "Ocio"], answer: "B", order: 10 }
    ]
  },
  c3: {
    ex: [
      { text: "¿Qué es el perdón cristiano?", options: ["Un sentimiento", "Una decisión de amar y sanar", "Un olvido completo", "Una debilidad"], answer: "B", order: 1 },
      { text: "En el Padre Nuestro decimos: 'Perdona nuestras deudas así como...'", options: ["Nosotros no perdonamos", "Nosotros perdonamos a los que nos deben", "Dios quiera", "Pague la gente"], answer: "B", order: 2 },
      { text: "¿Cuántas veces dijo Jesús que debemos perdonar?", options: ["Una sola", "Siete veces setenta (siempre)", "Tres veces", "Nunca"], answer: "B", order: 3 },
      { text: "Perdonar nos ayuda a vivir con:", options: ["Rencor", "Paz y libertad", "Enojo", "Tristeza"], answer: "B", order: 4 },
      { text: "La reconciliación es volver a ser [...] después de una pelea:", options: ["Enemigos", "Hermanos / Amigos", "Extraños", "Jefes"], answer: "B", order: 5 },
      { text: "Si yo lastimo a alguien, lo primero que debo hacer es:", options: ["Escapar", "Pedir perdón y reparar el daño", "Mentir", "Ignorar"], answer: "B", order: 6 },
      { text: "Reparar el daño significa:", options: ["No hacer nada", "Hacer algo bueno para compensar la falta", "Reírse", "Comprar otra cosa igual"], answer: "B", order: 7 },
      { text: "Dios siempre está listo para perdonarnos si tenemos un corazón:", options: ["Orgulloso", "Arrepentido", "Duro", "Falso"], answer: "B", order: 8 },
      { text: "El rencor es como un [...] que nos hace daño a nosotros mismos:", options: ["Regalo", "Veneno / Carga", "Juguete", "Escudo"], answer: "B", order: 9 },
      { text: "Jesús perdonó desde la cruz a:", options: ["Nadie", "Sus verdugos", "Solo a Juan", "Solo a María"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "El perdón es imitar la [...] de Dios:", options: ["Fuerza", "Misericordia", "Riqueza", "Estatura"], answer: "B", order: 1 },
      { text: "La parábola del Siervo Despiadado enseña que debemos perdonar porque:", options: ["Es ley", "Dios nos ha perdonado primero mucho más", "Nos pagan", "Da suerte"], answer: "B", order: 2 },
      { text: "La confesión es el sacramento de la:", options: ["Muerte", "Reconciliación", "Música", "Luz"], answer: "B", order: 3 },
      { text: "Sentir paz después de perdonar es un signo del:", options: ["Viento", "Espíritu Santo", "Miedo", "Olvido"], answer: "B", order: 4 },
      { text: "¿Perdonar significa que lo que el otro hizo está bien?", options: ["Sí", "No, significa que decido no guardar rencor", "Tal vez", "Solo si pide dinero"], answer: "B", order: 5 },
      { text: "La humildad es necesaria para pedir:", options: ["Comida", "Perdón", "Ropa", "Permiso"], answer: "B", order: 6 },
      { text: "Un conflicto se soluciona mejor con la:", options: ["Violencia", "Comunicación y perdón", "Mentira", "Huida"], answer: "B", order: 7 },
      { text: "Jesús es nuestra [...] con el Padre:", options: ["Guerra", "Paz y Reconciliación", "Duda", "Distancia"], answer: "B", order: 8 },
      { text: "El saludo de Jesús resucitado fue: '[...] a ustedes':", options: ["Hola", "Paz", "Miedo", "Venganza"], answer: "B", order: 9 },
      { text: "Vivir en reconciliación hace que la comunidad sea más:", options: ["Débil", "Cercana al Reino de Dios", "Triste", "Competitiva"], answer: "B", order: 10 }
    ]
  },
  c4: {
    ex: [
      { text: "¿Qué es un santo?", options: ["Un ángel con alas", "Una persona que amó mucho a Dios y al prójimo", "Un fantasma", "Un personaje de cuento"], answer: "B", order: 1 },
      { text: "Santa Teresa de Calcuta es famosa por ayudar a los:", options: ["Más ricos", "Más pobres entre los pobres", "Más famosos", "Soldados"], answer: "B", order: 2 },
      { text: "San Juan Pablo II fue un Papa que promovió el:", options: ["Odio", "Perdón y la paz entre naciones", "Dinero", "Deporte solamente"], answer: "B", order: 3 },
      { text: "San Francisco de Asís amaba especialmente a la:", options: ["Guerra", "Naturaleza y los animales", "Comida cara", "Tecnología"], answer: "B", order: 4 },
      { text: "La santidad consiste en hacer las cosas ordinarias con amor:", options: ["Normal", "Extraordinario", "Poco", "Nada"], answer: "B", order: 5 },
      { text: "¿Quién nos llama a todos a ser santos?", options: ["Los hombres", "Dios", "Los maestros", "Nadie"], answer: "B", order: 6 },
      { text: "Un santo es un [...] entre Dios y nosotros:", options: ["Muro", "Puente / Modelo", "Extraño", "Juez"], answer: "B", order: 7 },
      { text: "¿Dónde podemos ser santos hoy?", options: ["Solo en el cielo", "En nuestra casa, colegio y barrio", "Solo en la iglesia", "En ningún lado"], answer: "B", order: 8 },
      { text: "Los santos son 'Luz del mundo' porque reflejan la luz de:", options: ["El sol", "Cristo", "La luna", "Las velas"], answer: "B", order: 9 },
      { text: "La Iglesia celebra a todos los santos el:", options: ["25 de diciembre", "1 de noviembre", "28 de julio", "1 de enero"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "La canonización es un proceso de la Iglesia para:", options: ["Hacer socios", "Reconocer oficialmente que alguien es santo", "Pedir dinero", "Dar premios"], answer: "B", order: 1 },
      { text: "San Martín de Porres es conocido como el santo del:", options: ["Oro", "Escobillón (humildad y servicio)", "Espada", "Libro"], answer: "B", order: 2 },
      { text: "Los santos nos enseñan que la fe es para vivirla en:", options: ["Secreto", "La vida diaria con alegría", "Tristeza", "Miedo"], answer: "B", order: 3 },
      { text: "Santa Rosa de Lima es patrona de:", options: ["España", "Perú, América y las Filipinas", "Francia", "Brasil"], answer: "B", order: 4 },
      { text: "La principal característica de un santo es su unión con:", options: ["El dinero", "Dios por la oración y el amor", "La televisión", "Los poderosos"], answer: "B", order: 5 },
      { text: "San José es modelo de:", options: ["Padre y trabajador fiel", "Guerrero", "Reyes", "Aventureros"], answer: "A", order: 6 },
      { text: "Ser santo significa seguir las [...] de Jesús:", options: ["Ropas", "Huellas / Enseñanzas", "Zapatillas", "Palabras falsas"], answer: "B", order: 7 },
      { text: "Un santo moderno que amaba la tecnología y el internet fue:", options: ["San Pedro", "Beato Carlo Acutis", "San Pablo", "San Agustín"], answer: "B", order: 8 },
      { text: "El martirio es dar la vida por:", options: ["Dinero", "Amor a Cristo y la verdad", "Fama", "Accidente"], answer: "B", order: 9 },
      { text: "Todos podemos ser santos si dejamos que Dios actúe en nuestro:", options: ["Cuerpo", "Corazón", "Dinero", "Pelo"], answer: "B", order: 10 }
    ]
  },
  c5: {
    ex: [
      { text: "¿Cuál es el mandamiento nuevo de Jesús?", options: ["Saber mucha biblia", "Ámense los unos a los otros como Yo los he amado", "Vayan de viaje", "Sean famosos"], answer: "B", order: 1 },
      { text: "El amor cristiano debe ser:", options: ["Solo para amigos", "Universal (para todos, hasta enemigos)", "Por interés", "Con miedo"], answer: "B", order: 2 },
      { text: "¿En qué se resume toda la ley de Dios según Jesús?", options: ["En el miedo", "En el Amor a Dios y al Prójimo", "En el dinero", "En las reglas"], answer: "D", order: 2 },
      { text: "¿Quién nos dio el ejemplo supremo de amor?", options: ["Un actor", "Jesús en la Cruz", "Un deportista", "Nadie"], answer: "B", order: 4 },
      { text: "El amor se demuestra con [...] y no solo palabras:", options: ["Gritos", "Obras / Acciones", "Páginas", "Dinero"], answer: "B", order: 5 },
      { text: "Amar al prójimo es amar a:", options: ["Solo a Dios", "Dios presente en el hermano", "Uno mismo solamente", "Nadie"], answer: "B", order: 6 },
      { text: "El mandamiento del amor es el centro de nuestra:", options: ["Política", "Fe cristiana", "Ciencia", "Riqueza"], answer: "B", order: 7 },
      { text: "Ser amigo de Jesús significa cumplir su mandamiento del:", options: ["Miedo", "Amor", "Poder", "Olvido"], answer: "B", order: 8 },
      { text: "El amor cristiano es un amor de:", options: ["Servicio desinteresado", "Intercambio", "Egoísmo", "Curiosidad"], answer: "A", order: 9 },
      { text: "Lo que identifica a un cristiano es su capacidad de:", options: ["Gritar", "Amar como Jesús", "Tener dinero", "Saber mucho"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "El mandamiento del amor es la plenitud de los:", options: ["Reyes", "Diez Mandamientos", "Libros", "Viajes"], answer: "B", order: 1 },
      { text: "Amar a Dios sobre todas las cosas es el mandamiento:", options: ["Segundo", "Primero", "Quinto", "Décimo"], answer: "B", order: 2 },
      { text: "¿Cómo debemos amar al prójimo?", options: ["Como nos convenga", "Como a nosotros mismos", "Solo si nos cae bien", "De lejos"], answer: "B", order: 3 },
      { text: "La caridad es el nombre cristiano del:", options: ["Miedo", "Amor", "Poder", "Interés"], answer: "B", order: 4 },
      { text: "Sin amor, nuestras mejores acciones no tienen:", options: ["Valor ante Dios", "Precio", "Páginas", "Sonido"], answer: "A", order: 5 },
      { text: "El Espíritu Santo es quien pone el [...] de Dios en nosotros:", options: ["Dinero", "Amor", "Miedo", "Fuego"], answer: "B", order: 6 },
      { text: "La Eucaristía es el sacramento del:", options: ["Olvido", "Amor y la unidad", "Miedo", "Poder"], answer: "B", order: 7 },
      { text: "Jesús amó 'hasta el extremo', lo que significa que:", options: ["Estaba cansado", "Dio su vida por amor", "Llegó lejos", "No amó a todos"], answer: "B", order: 8 },
      { text: "El perdón es una de las expresiones más altas del:", options: ["Egoísmo", "Amor", "Miedo", "Orgullo"], answer: "B", order: 9 },
      { text: "Nuestra meta final es el Reino de Dios, que es el Reino del:", options: ["Dinero", "Amor eterno", "Poder", "Silencio"], answer: "B", order: 10 }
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
    console.log('🚀 Iniciando Carga de Religión Semana 4...');
    
    await updateLesson(client, 4, 1, THEORIES.c1, 'Clase 1: Vida de Jesús: Compasión en Acción', QUESTIONS.c1);
    await updateLesson(client, 4, 2, THEORIES.c2, 'Clase 2: Las Bienaventuranzas: Camino de Felicidad', QUESTIONS.c2);
    await updateLesson(client, 4, 3, THEORIES.c3, 'Clase 3: El Perdón y la Reconciliación Cristiana', QUESTIONS.c3);
    await updateLesson(client, 4, 4, THEORIES.c4, 'Clase 4: Santos de Hoy: Modelos de Fe y Vida', QUESTIONS.c4);
    await updateLesson(client, 4, 5, THEORIES.c5, 'Clase 5: El Mandamiento del Amor: Nuestro Centro', QUESTIONS.c5);

    console.log('✅ RELIGIÓN SEMANA 4 COMPLETADA.');
  } catch (err) {
    console.error('❌ Error:', err.message);
  } finally {
    client.release();
    await pool.end();
  }
}

populate();
