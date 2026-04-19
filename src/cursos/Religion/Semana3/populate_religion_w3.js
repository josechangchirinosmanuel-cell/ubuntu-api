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
            <span style="font-size: 2.5rem;">🌟</span> Clase 1: Abraham: El Padre de la Fe
        </h2>
        
        <p style="font-size: 1.2rem; margin-bottom: 2rem; color: #475569;">
            Abraham es una de las figuras más importantes de la Biblia. Su historia nos enseña qué significa confiar plenamente en Dios, incluso cuando no entendemos el camino.
        </p>

        <div style="background: linear-gradient(135deg, #fffbeb 0%, #fef3c7 100%); border-radius: 24px; padding: 2.5rem; margin-bottom: 3rem; border: 1px solid #fcd34d;">
            <h3 style="color: #78350f; margin-top: 0; font-size: 1.6rem;">La Llamada de Abraham</h3>
            <p>Dios le dijo a Abraham: <strong>"Deja tu tierra, tus parientes y la casa de tu padre, y vete a la tierra que yo te mostraré"</strong> (Génesis 12). A pesar de su avanzada edad, Abraham obedeció sin dudar.</p>
        </div>

        <h3 style="color: #451a03; font-size: 1.75rem;">Las Promesas de Dios</h3>
        <p>Dios hizo tres grandes promesas a Abraham por su fidelidad:</p>
        <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 1rem; margin-bottom: 3rem;">
            <div style="background: white; border: 1px solid #e2e8f0; padding: 1.5rem; border-radius: 12px; border-top: 6px solid #d97706;">
                <h4 style="color: #b45309; margin: 0;">Una Tierra</h4>
                <p style="font-size: 0.85rem;">La tierra de Canaán, hoy conocida como Tierra Santa.</p>
            </div>
            <div style="background: white; border: 1px solid #e2e8f0; padding: 1.5rem; border-radius: 12px; border-top: 6px solid #d97706;">
                <h4 style="color: #b45309; margin: 0;">Una Descendencia</h4>
                <p style="font-size: 0.85rem;">Tan numerosa como las estrellas del cielo (Pueblo de Israel).</p>
            </div>
            <div style="background: white; border: 1px solid #e2e8f0; padding: 1.5rem; border-radius: 12px; border-top: 6px solid #d97706;">
                <h4 style="color: #b45309; margin: 0;">Una Bendición</h4>
                <p style="font-size: 0.85rem;">En él serían bendecidas todas las familias del mundo.</p>
            </div>
        </div>

        <div style="background: #1e293b; color: white; border-radius: 20px; padding: 2.5rem; margin-bottom: 3rem;">
            <h4 style="color: #fbbf24; margin-top: 0;">¿Qué es la Fe?</h4>
            <p style="margin-bottom: 0;">Según la vida de Abraham, la fe no es solo creer que Dios existe, sino <strong>confiar</strong> en que sus planes para nosotros son siempre mejores que los nuestros, aunque el camino parezca difícil.</p>
        </div>
    </div>
  `,
  c2: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #334155; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #1e40af; font-size: 2.25rem; margin-bottom: 1.5rem; border-bottom: 4px solid #bfdbfe; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">📜</span> Clase 2: Moisés y la Ley de Amor
        </h2>
        
        <p style="font-size: 1.2rem; margin-bottom: 2rem; color: #475569;">
            Moisés fue el libertador del pueblo de Israel. A través de él, Dios nos entregó los Diez Mandamientos, que no son prohibiciones, sino un camino hacia la libertad.
        </p>

        <div style="background: #eff6ff; border-radius: 24px; padding: 2.5rem; margin-bottom: 3rem; border: 1px solid #bfdbfe;">
            <h3 style="color: #1e3a8a; margin-top: 0; font-size: 1.6rem;">El Éxodo: De la esclavitud a la libertad</h3>
            <p>El pueblo de Israel sufría en Egipto. Dios llamó a Moisés desde una <strong>zarza ardiente</strong> para que guiara a su pueblo a través del Mar Rojo hacia la Tierra Prometida.</p>
        </div>

        <h3 style="color: #1e3a8a; font-size: 1.75rem;">Los Diez Mandamientos (Decálogo)</h3>
        <p>Entregados en el Monte Sinaí, se dividen en dos grupos:</p>
        <div style="display: flex; gap: 2rem; margin-bottom: 3rem;">
            <div style="flex: 1; padding: 2rem; background: #f8fafc; border-radius: 20px; border: 1px solid #cbd5e1;">
                <h4 style="color: #2563eb; margin-top: 0;">Hacia Dios (1-3)</h4>
                <p style="font-size: 0.9rem;">Amar a Dios sobre todas las cosas, no tomar su nombre en vano y santificar las fiestas.</p>
            </div>
            <div style="flex: 1; padding: 2rem; background: #f8fafc; border-radius: 20px; border: 1px solid #cbd5e1;">
                <h4 style="color: #2563eb; margin-top: 0;">Hacia el Prójimo (4-10)</h4>
                <p style="font-size: 0.9rem;">Honrar a los padres, no matar, no mentir, no robar, etc. ¡Es el ABC de la convivencia!</p>
            </div>
        </div>

        <div style="background: #0f172a; color: white; border-radius: 20px; padding: 2.5rem; border: 2px solid #3b82f6;">
            <h4 style="color: #60a5fa; margin-top: 0;">La Plenitud de la Ley</h4>
            <p style="margin-bottom: 0;">Jesús resumió todos estos mandamientos en uno solo: <strong>"Amarás al Señor tu Dios con todo tu corazón y al prójimo como a ti mismo"</strong>. El amor es el motor de las reglas.</p>
        </div>
    </div>
  `,
  c3: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #334155; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #4338ca; font-size: 2.25rem; margin-bottom: 1.5rem; border-bottom: 4px solid #c7d2fe; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">👑</span> Clase 3: David y Salomón: Fortaleza y Sabiduría
        </h2>
        
        <p style="font-size: 1.2rem; margin-bottom: 2rem; color: #475569;">
            Israel llegó a ser un gran reino bajo el mando de David y su hijo Salomón. Dos reyes que nos enseñan que el verdadero poder reside en un corazón humilde ante Dios.
        </p>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; margin-bottom: 3rem;">
            <div style="background: #f5f3ff; padding: 2rem; border-radius: 24px; border-top: 8px solid #6366f1;">
                <h4 style="color: #4338ca; margin-top: 0; font-size: 1.4rem;">David: El Rey Pastor</h4>
                <p>Pasó de ser un humilde pastor a derrotar al gigante <strong>Goliat</strong>. A pesar de cometer errores, siempre sabía pedir perdón de corazón. Escribió muchos de los Salmos.</p>
            </div>
            <div style="background: #f5f3ff; padding: 2rem; border-radius: 24px; border-top: 8px solid #818cf8;">
                <h4 style="color: #4338ca; margin-top: 0; font-size: 1.4rem;">Salomón: El Rey Sabio</h4>
                <p>Cuando Dios le ofreció darle lo que pidiera, él no pidió riquezas ni poder, sino <strong>sabiduría para gobernar bien</strong>. Construyó el Primer Templo de Jerusalén.</p>
            </div>
        </div>

        <div style="background: #111827; color: white; border-radius: 20px; padding: 2.5rem;">
            <h4 style="color: #a5b4fc; margin-top: 0;">Enseñanza para hoy</h4>
            <p style="margin-bottom: 0;">Como David, debemos enfrentar nuestros "gigantes" (miedos, pereza, egoísmo) con fe. Como Salomón, debemos buscar siempre la sabiduría de Dios para tomar las mejores decisiones en nuestra vida.</p>
        </div>
    </div>
  `,
  c4: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #334155; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #b91c1c; font-size: 2.25rem; margin-bottom: 1.5rem; border-bottom: 4px solid #fecaca; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">📢</span> Clase 4: Los Profetas: Voces de Esperanza
        </h2>
        
        <p style="font-size: 1.2rem; margin-bottom: 2rem; color: #475569;">
            ¿Qué hace un profeta? No es alguien que lee el futuro como una adivina, sino alguien que habla de parte de Dios al presente para corregir el camino y dar esperanza.
        </p>

        <div style="background: #fef2f2; border-radius: 24px; padding: 2.5rem; margin-bottom: 3rem; border: 1px solid #fecaca;">
            <h3 style="color: #991b1b; margin-top: 0; font-size: 1.6rem;">La Misión del Profeta</h3>
            <p>Los profetas aparecían cuando el pueblo se olvidaba de Dios o los poderosos maltrataban a los pobres. Tenían dos tareas:</p>
            <ol>
                <li><strong>Denunciar:</strong> Señalar el pecado, la injusticia y la mentira.</li>
                <li><strong>Anunciar:</strong> La misericordia de Dios y la llegada de una nueva era de paz.</li>
            </ol>
        </div>

        <h3 style="color: #7f1d1d; font-size: 1.75rem;">Grandes Profetas</h3>
        <ul>
            <li><strong>Isaías:</strong> El profeta de la santidad y de la venida de Jesús (El Emmanuel).</li>
            <li><strong>Jeremías:</strong> El profeta del corazón nuevo y del nuevo pacto de amor.</li>
            <li><strong>Elías:</strong> El profeta del fuego y la defensa de la fe en el único Dios.</li>
        </ul>

        <div style="background: #1e293b; color: white; border-radius: 20px; padding: 2rem; border-left: 10px solid #ef4444;">
            <h4 style="color: #fca5a5; margin-top: 0;">¿Cómo ser profetas hoy?</h4>
            <p style="margin-bottom: 0;">Tú puedes ser profeta cuando defiendes a un compañero que sufre bullying (denuncias) o cuando llevas palabras de ánimo a alguien que está triste (anuncias).</p>
        </div>
    </div>
  `,
  c5: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #334155; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #0c4a6e; font-size: 2.25rem; margin-bottom: 1.5rem; border-bottom: 4px solid #7dd3fc; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">📜</span> Clase 5: La Promesa del Mesías
        </h2>
        
        <p style="font-size: 1.2rem; margin-bottom: 2rem; color: #475569;">
            Todo el Antiguo Testamento es una larga espera. Dios prometió enviar un Salvador que sanaría las heridas de la humanidad y nos devolvería la amistad con Él.
        </p>

        <div style="background: #f0f9ff; border-radius: 24px; padding: 2.5rem; margin-bottom: 3rem; border: 1px solid #7dd3fc;">
            <h3 style="color: #0369a1; margin-top: 0; font-size: 1.6rem;">El "Emmanuel": Dios con nosotros</h3>
            <p>Los profetas describieron al Mesías con nombres como: "Consejero Admirable", "Dios Fuerte", "Príncipe de la Paz". Dijeron que vendría humildemente para servir a todos.</p>
        </div>

        <h3 style="color: #075985; font-size: 1.75rem;">¿Cómo se cumplió la promesa?</h3>
        <p>A pesar de las guerras y los siglos de espera, Dios nunca olvidó su palabra. La promesa se hizo carne en una pequeña aldea llamada Nazaret, a través del "Sí" de una joven llamada <strong>María</strong>.</p>

        <div style="background: #0f172a; color: white; border-radius: 20px; padding: 2.5rem; border: 2px solid #0ea5e9;">
            <h4 style="color: #7dd3fc; margin-top: 0;">Un Dios Fiel</h4>
            <p style="margin-bottom: 0;">La historia de la salvación nos enseña que Dios siempre cumple sus promesas, aunque sus tiempos no sean los nuestros. Él es fiel incluso cuando nosotros fallamos.</p>
        </div>
    </div>
  `
};

const QUESTIONS = {
  c1: {
    ex: [
      { text: "¿A quién se le conoce como el 'Padre de la Fe'?", options: ["Moisés", "Abraham", "David", "Noé"], answer: "B", order: 1 },
      { text: "¿Qué le prometió Dios a Abraham sobre su descendencia?", options: ["Que tendrían mucho oro", "Que sería tan numerosa como las estrellas", "Que serían todos reyes", "Que vivirían siempre"], answer: "B", order: 2 },
      { text: "¿Cómo se llamaba el hijo de Abraham y Sara?", options: ["José", "Isaac", "Jacob", "Judá"], answer: "B", order: 3 },
      { text: "¿Hacia qué tierra Dios guió a Abraham?", options: ["Egipto", "Canaán (Tierra Santa)", "Roma", "Grecia"], answer: "B", order: 4 },
      { text: "Tener fe significa [..] plenamente en Dios:", options: ["Dudar", "Confiar", "Temer", "Reclamar"], answer: "B", order: 5 },
      { text: "¿Qué dejó Abraham para seguir la llamada de Dios?", options: ["Nada", "Su tierra, parientes y casa", "Solo su ropa", "Su nombre"], answer: "B", order: 6 },
      { text: "Dios le pidió a Abraham que sacrifique a Isaac para probar su:", options: ["Fuerza", "Fe y obediencia", "Saber", "Rapidez"], answer: "B", order: 7 },
      { text: "¿Por qué decimos que Abraham es padre de los creyentes?", options: ["Porque fue muy anciano", "Porque fue el primero en creer y obedecer al Dios único", "Porque era muy rico", "Porque viajó mucho"], answer: "B", order: 8 },
      { text: "La esposa de Abraham se llamaba:", options: ["María", "Sara", "Eva", "Raquel"], answer: "B", order: 9 },
      { text: "Abraham vivió hace aproximadamente:", options: ["100 años", "4,000 años", "500 años", "2,000 años"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "La historia de Abraham se encuentra en el libro del:", options: ["Génesis", "Éxodo", "Salmos", "Mateo"], answer: "A", order: 1 },
      { text: "¿Cuál fue la respuesta de Abraham a Dios?", options: ["'No puedo'", "'Deme pruebas'", "Obedeció y partió (El 'Sí' de la fe)", "'Es muy lejos'"], answer: "C", order: 2 },
      { text: "Dios bendijo a Abraham para que él fuera una [...] para todos:", options: ["Carga", "Bendición", "Regla", "Historia"], answer: "B", order: 3 },
      { text: "La ciudad de donde salió Abraham se llamaba:", options: ["Cusco", "Ur de Caldea", "Jerusalén", "Nazaret"], answer: "B", order: 4 },
      { text: "El sacrificio de Isaac prefigura (anuncia) el sacrificio de:", options: ["Moisés", "Jesús", "Pablo", "San Francisco"], answer: "B", order: 5 },
      { text: "La fe de Abraham fue contada como:", options: ["Suerte", "Justicia ante Dios", "Error", "Miedo"], answer: "B", order: 6 },
      { text: "Abraham recibió a tres visitantes que representaban a:", options: ["Los reyes magos", "Dios (Santísima Trinidad)", "Sus vecinos", "Espías"], answer: "B", order: 7 },
      { text: "¿Qué animal se sacrificó en lugar de Isaac?", options: ["Una vaca", "Un cordero/carnero", "Un pájaro", "Nada"], answer: "B", order: 8 },
      { text: "Abraham es un modelo de:", options: ["Avaricia", "Hospitalidad y obediencia", "Pereza", "Orgullo"], answer: "B", order: 9 },
      { text: "Dios cambió su nombre de Abram a Abraham, que significa:", options: ["El alto", "Padre de multitudes", "El fuerte", "El elegido"], answer: "B", order: 10 }
    ]
  },
  c2: {
    ex: [
      { text: "¿Cómo llamó Dios a Moisés por primera vez?", options: ["Por una carta", "Desde una zarza ardiente", "En un sueño", "En el mercado"], answer: "B", order: 1 },
      { text: "¿Qué misión le encomendó Dios a Moisés?", options: ["Ser faraón", "Liberar al pueblo de Israel de la esclavitud en Egipto", "Pescar mucho", "Hacer pirámides"], answer: "B", order: 2 },
      { text: "¿A través de qué mar pasó el pueblo de Israel a pie en seco?", options: ["Mar Muerto", "Mar Rojo", "Océano Pacífico", "Mar Mediterráneo"], answer: "B", order: 3 },
      { text: "¿Dónde recibió Moisés las Tablas de la Ley?", options: ["En el desierto", "En el Monte Sinaí", "En el río Nilo", "En su casa"], answer: "B", order: 4 },
      { text: "¿Cuántos mandamientos entregó Dios?", options: ["Cinco", "Diez", "Veinte", "Siete"], answer: "B", order: 5 },
      { text: "El mandamiento 'Honrarás a tu padre y a tu madre' es el:", options: ["Segundo", "Cuarto", "Primero", "Octavo"], answer: "B", order: 6 },
      { text: "'No dirás falso testimonio ni mentirás' protege el valor de la:", options: ["Velocidad", "Verdad", "Fuerza", "Riqueza"], answer: "B", order: 7 },
      { text: "¿Cómo alimentó Dios a su pueblo en el desierto?", options: ["Con hamburguesas", "Con el Maná (pan del cielo)", "No comieron", "Con solo agua"], answer: "B", order: 8 },
      { text: "El nombre de Dios revelado a Moisés fue:", options: ["Yo soy el que soy (Yahvé)", "Rey del mundo", "Creador", "Señor de Egipto"], answer: "A", order: 9 },
      { text: "El sucesor de Moisés que entró a la tierra prometida fue:", options: ["Isaac", "Josué", "David", "Aarón"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "Los mandamientos son un camino de:", options: ["Esclavitud", "Libertad y vida", "Tristeza", "Solo leyes aburridas"], answer: "B", order: 1 },
      { text: "El primer mandamiento es:", options: ["No matar", "Amar a Dios sobre todas las cosas", "No robar", "Ir a misa"], answer: "B", order: 2 },
      { text: "Santificar las fiestas significa dedicar tiempo a:", options: ["Dormir", "La oración y la comunidad (Domingo)", "Ir de compras", "Trabajar más"], answer: "B", order: 3 },
      { text: "Jesús resumió los mandamientos en el Mandamiento del:", options: ["Miedo", "Amor", "Cumplimiento", "Favor"], answer: "B", order: 4 },
      { text: "Moisés significa:", options: ["El fuerte", "Salvado de las aguas", "El elegido", "Líder"], answer: "B", order: 5 },
      { text: "Las 10 plagas de Egipto sirvieron para que el faraón:", options: ["Sea más rico", "Deje ir al pueblo de Dios", "Aprenda a nadar", "Se ría"], answer: "B", order: 6 },
      { text: "La Alianza en el Sinaí convirtió a Israel en el [...] de Dios:", options: ["Esclavo", "Pueblo elegido", "Enemigo", "Socio"], answer: "B", order: 7 },
      { text: "El Arca de la Alianza contenía:", options: ["Oro", "Las Tablas de la Ley", "Comida", "Armas"], answer: "B", order: 8 },
      { text: "Los mandamientos son válidos para:", options: ["Solo para Moisés", "Todos los tiempos y personas", "Solo para niños", "Para nadie hoy"], answer: "B", order: 9 },
      { text: "Moisés no pudo entrar a la Tierra Prometida por su:", options: ["Edad", "Falta de confianza total en un momento", "Pobreza", "Enfermedad"], answer: "B", order: 10 }
    ]
  },
  c3: {
    ex: [
      { text: "¿A qué gigante derrotó el joven David?", options: ["Atila", "Goliat", "Cíclope", "Faraón"], answer: "B", order: 1 },
      { text: "¿Qué usó David para vencer a Goliat?", options: ["Una espada gigante", "Una honda y cinco piedras lisas", "Un arco", "Magia"], answer: "B", order: 2 },
      { text: "¿Qué oficio tenía David antes de ser rey?", options: ["Carpintero", "Pastor de ovejas", "Soldado", "Escritor"], answer: "B", order: 3 },
      { text: "¿Quién fue el padre de Salomón?", options: ["Moisés", "David", "Saúl", "Abraham"], answer: "B", order: 4 },
      { text: "¿Qué le pidió Salomón a Dios?", options: ["Dinero", "Sabiduría para gobernar bien", "Larga vida", "Venganza"], answer: "B", order: 5 },
      { text: "David compuso la mayoría de los:", options: ["Evangelios", "Salmos (canciones de alabanza)", "Leyes", "Cuentos"], answer: "B", order: 6 },
      { text: "¿Cuál fue la obra principal de Salomón?", options: ["Una pirámide", "El Templo de Jerusalén", "Un barco", "Una muralla"], answer: "B", order: 7 },
      { text: "A pesar de ser rey, David pecó pero supo:", options: ["Mentir siempre", "Pedir perdón de corazón a Dios", "Escapar", "Culpar a otros"], answer: "B", order: 8 },
      { text: "David tocaba el [..] para calmar al rey Saúl:", options: ["Tambor", "Arpa", "Flauta", "Piano"], answer: "B", order: 9 },
      { text: "La capital de Israel que David eligió fue:", options: ["Nazaret", "Jerusalén", "Jericó", "Belén"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "David era de la ciudad de:", options: ["Cusco", "Belén", "Lima", "Cairo"], answer: "B", order: 1 },
      { text: "A David se le conoce como el hombre conforme al [...] de Dios:", options: ["Pensamiento", "Corazón", "Deseo", "Plan"], answer: "B", order: 2 },
      { text: "Salomón fue famoso en todo el mundo por sus:", options: ["Guerras", "Juicios sabios y riquezas", "Viajes", "Deportes"], answer: "B", order: 3 },
      { text: "La frase 'El Señor es mi pastor, nada me faltará' es del Salmo:", options: ["91", "23", "1", "100"], answer: "B", order: 4 },
      { text: "Jesús es llamado frecuentemente 'Hijo de [...]' en honor a este rey:", options: ["Abraham", "David", "Moisés", "José"], answer: "B", order: 5 },
      { text: "El pecado de David nos enseña que Dios siempre nos da una:", options: ["Multa", "Segunda oportunidad cuando nos arrepentimos", "Espalda", "Pelea"], answer: "B", order: 6 },
      { text: "El Templo de Salomón guardaba el:", options: ["Trono", "Arca de la Alianza", "Tesoro del rey", "Cuerpo del rey"], answer: "B", order: 7 },
      { text: "¿Cuál de estos libros se atribuye a Salomón?", options: ["Génesis", "Proverbios y el Cantar de los Cantares", "Mateo", "Apocalipsis"], answer: "B", order: 8 },
      { text: "La sabiduría de Salomón venía de:", options: ["Leer mucho", "Un don de Dios", "Sus consejeros", "Internet"], answer: "B", order: 9 },
      { text: "David derrotó a Goliat en el nombre de:", options: ["Sus hermanos", "El Señor de los Ejércitos", "Su propio nombre", "La suerte"], answer: "B", order: 10 }
    ]
  },
  c4: {
    ex: [
      { text: "¿Qué significa ser un Profeta?", options: ["Derrumbar casas", "Hablar de parte de Dios", "Ser un mago", "Gobernar el país"], answer: "B", order: 1 },
      { text: "¿Cuál es el profeta de la santidad?", options: ["Jonás", "Isaías", "Samuel", "Noé"], answer: "B", order: 2 },
      { text: "Los profetas defendían principalmente a los:", options: ["Ricos", "Pobres e indefensos de las injusticias", "Ejércitos", "Reyes malos"], answer: "B", order: 3 },
      { text: "¿Qué profeta fue tragado por un gran pez?", options: ["Elías", "Jonás", "Jeremías", "Ezequiel"], answer: "B", order: 4 },
      { text: "Los profetas anunciaron que vendría un:", options: ["Diluvio nuevo", "Mesías (Salvador)", "Fin del mundo", "Guerra eterna"], answer: "B", order: 5 },
      { text: "Ser profeta requiere mucha:", options: ["Dinero", "Valentía y fe", "Fuerza física", "Ropa bonita"], answer: "B", order: 6 },
      { text: "¿A quién eligió Dios para ungir a los primeros reyes de Israel?", options: ["Isaías", "Samuel", "Moisés", "Daniel"], answer: "B", order: 7 },
      { text: "El profeta Elías fue llevado al cielo en un:", options: ["Barco", "Carro de fuego", "Avión", "Nube"], answer: "B", order: 8 },
      { text: "La palabra de los profetas venía de:", options: ["Los libros", "La inspiración de Dios", "Sus sueños", "La gente"], answer: "B", order: 9 },
      { text: "Un mensaje común de los profetas era 'Conviértanse', que significa:", options: ["Cambien de religión", "Cambien su corazón y vuelvan a Dios", "Corran rápido", "Den dinero"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "El profeta que anunció que el Mesías nacería de una mujer joven fue:", options: ["Amós", "Isaías", "Miqueas", "Malaquías"], answer: "B", order: 1 },
      { text: "Jeremías sentía que era muy [..] para ser profeta:", options: ["Viejo", "Joven", "Pobre", "Enfermo"], answer: "B", order: 2 },
      { text: "El profeta que tuvo la visión de los huesos secos que reviven fue:", options: ["Daniel", "Ezequiel", "Oseas", "Habacuc"], answer: "B", order: 3 },
      { text: "Daniel fue salvado por Dios de un foso de:", options: ["Serpientes", "Leones", "Fuego", "Agua"], answer: "B", order: 4 },
      { text: "¿Por qué los reyes se enojaban con los profetas?", options: ["Porque hablaban mucho", "Porque denunciaban sus injusticias y pecados", "Porque comían mucho", "Porque eran pobres"], answer: "B", order: 5 },
      { text: "Juan el Bautista es considerado el [...] de los profetas:", options: ["Primero", "Último (el que señala a Jesús)", "Peor", "Rey"], answer: "B", order: 6 },
      { text: "El mensaje profético siempre busca la:", options: ["Venganza", "Justicia y la conversión", "Fama", "Destrucción"], answer: "B", order: 7 },
      { text: "Ser profeta hoy significa ser testigo de la:", options: ["Mentira", "Verdad de Dios", "Televisión", "Moda"], answer: "B", order: 8 },
      { text: "Miqueas anunció que el Salvador nacería en:", options: ["Cusco", "Belén", "Lima", "Jerusalén"], answer: "B", order: 9 },
      { text: "Los profetas sufrían persecución por ser:", options: ["Mentirosos", "Fieles a la palabra de Dios", "Ladrones", "Orgullosos"], answer: "B", order: 10 }
    ]
  },
  c5: {
    ex: [
      { text: "¿Qué significa el nombre 'Emmanuel'?", options: ["Dios castiga", "Dios con nosotros", "Hombre fuerte", "Hijo del rey"], answer: "B", order: 1 },
      { text: "¿A quién le prometió Dios enviar un Salvador?", options: ["Solo a Moisés", "A toda la humanidad desde Adán y Eva", "Solo a David", "A nadie"], answer: "B", order: 2 },
      { text: "¿Quién aceptó ser la madre del Salvador?", options: ["Sara", "La Virgen María", "Raquel", "Marta"], answer: "B", order: 3 },
      { text: "El Mesías vendría para traernos la:", options: ["Guerra", "Paz y reconciliación con Dios", "Riqueza material", "Tristeza"], answer: "B", order: 4 },
      { text: "¿En qué testamento se encuentran las promesas del Mesías?", options: ["Nuevo Testamento", "Antiguo Testamento", "En ninguno", "En otros libros"], answer: "B", order: 5 },
      { text: "La espera del Mesías duró muchos:", options: ["Días", "Siglos", "Años", "Meses"], answer: "B", order: 6 },
      { text: "¿Cómo vendría el Mesías según Isaías?", options: ["Como un soldado violento", "Como un siervo humilde y sufriente", "Como un gigante", "En una nube"], answer: "B", order: 7 },
      { text: "Aceptar la voluntad de Dios, como María, requiere:", options: ["Miedo", "Confianza y humildad", "Orgullo", "Dinero"], answer: "B", order: 8 },
      { text: "La llegada de Jesús es el cumplimiento de toda la:", options: ["Ciencia", "Historia de la Salvación", "Política", "Fama"], answer: "B", order: 9 },
      { text: "Hoy celebramos la llegada de la promesa en:", options: ["Fiestas patrias", "Navidad", "Día del trabajador", "Añonuevo"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "El Mesías es llamado el 'Príncipe de la [...]':", options: ["Guerra", "Paz", "Riqueza", "Muerte"], answer: "B", order: 1 },
      { text: "Dios prometió que el Salvador vendría del linaje (familia) de:", options: ["Herodes", "David", "Faraón", "Saúl"], answer: "B", order: 2 },
      { text: "La encarnación significa que el Hijo de Dios se hizo:", options: ["Ángel", "Hombre", "Invisible", "Piedra"], answer: "B", order: 3 },
      { text: "¿Qué anunció el Ángel Gabriel a María?", options: ["Que ganaría un premio", "Que sería la madre de Jesús", "Que debía viajar", "Que tuviera miedo"], answer: "B", order: 4 },
      { text: "La promesa del Mesías es un signo de la [...] de Dios:", options: ["Memoria", "Fidelidad y amor", "Venganza", "Aburrimiento"], answer: "B", order: 5 },
      { text: "Jesús vino para salvarnos del:", options: ["Aburrimiento", "Pecado y la muerte espiritual", "Pantomima", "Frío"], answer: "B", order: 6 },
      { text: "Los profetas prepararon el [...] para el Señor:", options: ["Castillo", "Camino (corazones)", "Banquete", "Dinero"], answer: "B", order: 7 },
      { text: "La fe cristiana se basa en que la Promesa ya se:", options: ["Perdió", "Cumplió en Jesucristo", "Olvidó", "Cambió"], answer: "B", order: 8 },
      { text: "¿Cuál fue la cuna del Salvador?", options: ["Un trono de oro", "Un humilde pesebre", "Un hospital de lujo", "Una nube"], answer: "B", order: 9 },
      { text: "La historia sagrada es la historia de Dios buscando al:", options: ["Oro", "Hombre por amor", "Pecador para castigarlo", "Viento"], answer: "B", order: 10 }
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
    console.log('🚀 Iniciando Carga de Religión Semana 3...');
    
    await updateLesson(client, 3, 1, THEORIES.c1, 'Clase 1: Abraham: Nuestro Padre en la Fe', QUESTIONS.c1);
    await updateLesson(client, 3, 2, THEORIES.c2, 'Clase 2: Moisés: El Camino a la Libertad', QUESTIONS.c2);
    await updateLesson(client, 3, 3, THEORIES.c3, 'Clase 3: Reyes de Israel: Fortaleza y Sabiduría', QUESTIONS.c3);
    await updateLesson(client, 3, 4, THEORIES.c4, 'Clase 4: Los Profetas: El Corazón de Dios', QUESTIONS.c4);
    await updateLesson(client, 3, 5, THEORIES.c5, 'Clase 5: La Gran Promesa: Viene la Salvación', QUESTIONS.c5);

    console.log('✅ RELIGIÓN SEMANA 3 COMPLETADA.');
  } catch (err) {
    console.error('❌ Error:', err.message);
  } finally {
    client.release();
    await pool.end();
  }
}

populate();
