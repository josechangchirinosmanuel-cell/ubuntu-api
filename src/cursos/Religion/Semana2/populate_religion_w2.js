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
        <h2 style="color: #1e40af; font-size: 2.25rem; margin-bottom: 1.5rem; border-bottom: 4px solid #bfdbfe; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">⛪</span> Clase 1: Las Primeras Comunidades Cristianas
        </h2>
        
        <p style="font-size: 1.2rem; margin-bottom: 2rem; color: #475569;">
            Después de que Jesús subió al cielo, sus amigos (los apóstoles) no se quedaron cruzados de brazos. Ellos formaron las primeras comunidades basadas en el amor y la ayuda mutua.
        </p>

        <div style="background: #eff6ff; border-radius: 24px; padding: 2.5rem; margin-bottom: 3rem; border: 1px solid #bfdbfe;">
            <h3 style="color: #1e3a8a; margin-top: 0; font-size: 1.6rem;">¿Cómo vivían los primeros cristianos?</h3>
            <p>En el libro de los <strong>Hechos de los Apóstoles</strong> se narra que tenían "un solo corazón y una sola alma". Sus pilares eran:</p>
            <ul style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                <li><strong>La Fraternidad:</strong> Lo compartían todo; nadie pasaba necesidad.</li>
                <li><strong>La Fracción del Pan:</strong> Se reunían para celebrar la Eucaristía en las casas.</li>
                <li><strong>La Oración:</strong> Rezaban juntos pidiendo fuerza al Espíritu Santo.</li>
                <li><strong>La Enseñanza:</strong> Escuchaban atentos a los apóstoles.</li>
            </ul>
        </div>

        <h3 style="color: #1e3a8a; font-size: 1.75rem;">La llegada del Espíritu Santo: Pentecostés</h3>
        <p>Al principio tenían miedo, pero en la fiesta de <strong>Pentecostés</strong>, el Espíritu Santo descendió sobre ellos en forma de lenguas de fuego. Esto les dio valentía para salir a las plazas y anunciar que ¡Jesús está vivo!</p>

        <div style="background: #111827; color: white; border-radius: 20px; padding: 2.5rem; margin-bottom: 3rem; border: 2px solid #3b82f6;">
            <h4 style="color: #60a5fa; margin-top: 0;">💡 El ejemplo de los primeros cristianos</h4>
            <p style="margin-bottom: 0;">Incluso cuando eran perseguidos, ellos respondían con amor y perdón. Su labor social no tenía fronteras: cuidaban a los enfermos, viudas y huérfanos que el mundo ignoraba.</p>
        </div>
    </div>
  `,
  c2: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #334155; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #4f46e5; font-size: 2.25rem; margin-bottom: 1.5rem; border-bottom: 4px solid #c7d2fe; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">🤝</span> Clase 2: La Iglesia como Cuerpo de Cristo
        </h2>
        
        <p style="font-size: 1.2rem; margin-bottom: 2rem; color: #475569;">
            La Iglesia no es solo un edificio de piedra, es un edificio de "piedras vivas". San Pablo nos explica que todos somos partes necesarias de un mismo cuerpo.
        </p>

        <div style="background: #f5f3ff; border-radius: 24px; padding: 2.5rem; margin-bottom: 3rem; border: 1px solid #c7d2fe;">
            <h3 style="color: #4338ca; margin-top: 0; font-size: 1.6rem;">Un solo Cuerpo, muchos Miembros</h3>
            <p>Imagina tu cuerpo: tienes manos, ojos, pies y corazón. Si a la mano le duele algo, todo el cuerpo sufre. Así es la Iglesia:</p>
            <ul>
                <li><strong>La Cabeza:</strong> Es Cristo. Él guía a todo el cuerpo.</li>
                <li><strong>Los Miembros:</strong> Somos todos los bautizados. Cada uno tiene un don diferente (música, enseñanza, servicio, alegría).</li>
            </ul>
        </div>

        <h3 style="color: #312e81; font-size: 1.75rem;">Unidad en la Diversidad</h3>
        <p>No todos tenemos que ser iguales. La riqueza de la Iglesia está en que personas de todos los países, idiomas y formas de pensar se unen por la misma fe.</p>

        <div style="display: flex; gap: 2rem; margin-bottom: 3rem;">
            <div style="flex: 1; padding: 2rem; background: white; border: 1px solid #e2e8f0; border-radius: 20px; box-shadow: 10px 10px 0px #4f46e5;">
                <h4 style="color: #4f46e5; margin-top: 0;">Misión Común</h4>
                <p style="font-size: 0.9rem;">Nuestra tarea es continuar la obra de Jesús: llevar esperanza, justicia y amor a donde no lo hay.</p>
            </div>
            <div style="flex: 1; padding: 2rem; background: white; border: 1px solid #e2e8f0; border-radius: 20px; box-shadow: 10px 10px 0px #818cf8;">
                <h4 style="color: #4f46e5; margin-top: 0;">Apoyo Mutuo</h4>
                <p style="font-size: 0.9rem;">Cuando ayudamos a un hermano, estamos fortaleciendo a toda la Iglesia de Cristo.</p>
            </div>
        </div>
    </div>
  `,
  c3: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #334155; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #b45309; font-size: 2.25rem; margin-bottom: 1.5rem; border-bottom: 4px solid #fde68a; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">🕊️</span> Clase 3: Los Sacramentos: Signos de Amor
        </h2>
        
        <p style="font-size: 1.2rem; margin-bottom: 2rem; color: #475569;">
            Los sacramentos son "ventanas" a través de las cuales Dios nos envía su fuerza (la gracia) en los momentos más importantes de nuestra vida.
        </p>

        <div style="background: #fffbeb; border-radius: 24px; padding: 2.5rem; margin-bottom: 3rem; border: 1px solid #fde68a;">
            <h3 style="color: #78350f; margin-top: 0; font-size: 1.6rem;">¿Qué es un Sacramento?</h3>
            <p>Es un <strong>signo sensible</strong> (algo que podemos ver, tocar o sentir) instituido por Cristo para darnos la vida de Dios.</p>
        </div>

        <h3 style="color: #7c2d12; font-size: 1.75rem;">Los 7 Sacramentos divididos en 3 grupos</h3>
        <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 1rem; margin-bottom: 3rem;">
            <div style="background: #fee2e2; padding: 1.5rem; border-radius: 12px; border: 1px solid #fca5a5;">
                <h4 style="color: #b91c1c; margin: 0; font-size: 1rem;">Iniciación</h4>
                <p style="font-size: 0.8rem;">Bautismo, Confirmación y Eucaristía. Nos hacen parte de la familia de Dios.</p>
            </div>
            <div style="background: #fef3c7; padding: 1.5rem; border-radius: 12px; border: 1px solid #fcd34d;">
                <h4 style="color: #b45309; margin: 0; font-size: 1rem;">Curación</h4>
                <p style="font-size: 0.8rem;">Penitencia (Confesión) y Unción de los enfermos. Sanan el alma y el cuerpo.</p>
            </div>
            <div style="background: #dcfce7; padding: 1.5rem; border-radius: 12px; border: 1px solid #86efac;">
                <h4 style="color: #166534; margin: 0; font-size: 1rem;">Servicio</h4>
                <p style="font-size: 0.8rem;">Matrimonio y Orden Sacerdotal. Compromiso con los demás.</p>
            </div>
        </div>

        <div style="background: #111827; color: white; border-radius: 20px; padding: 2rem; border-left: 10px solid #fbbf24;">
            <h4 style="color: #fbbf24; margin-top: 0;">Un ejemplo: El Agua del Bautismo</h4>
            <p style="margin-bottom: 0;">El agua limpia nuestro cuerpo, pero en el sacramento, ese signo visible significa que Dios limpia nuestra alma de todo pecado y nos da una vida nueva.</p>
        </div>
    </div>
  `,
  c4: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #334155; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #7c2d12; font-size: 2.25rem; margin-bottom: 1.5rem; border-bottom: 4px solid #fdba74; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">📅</span> Clase 4: El Año Litúrgico
        </h2>
        
        <p style="font-size: 1.2rem; margin-bottom: 2rem; color: #475569;">
            La Iglesia tiene su propio "calendario" para celebrar los grandes misterios de la vida de Jesús a lo largo de todo el año.
        </p>

        <div style="background: #fff7ed; border-radius: 24px; padding: 2.5rem; margin-bottom: 3rem; border: 1px solid #fdba74;">
            <h3 style="color: #9a3412; margin-top: 0; font-size: 1.6rem;">Los Colores del Año</h3>
            <p>Cada tiempo tiene un color que nos ayuda a reflexionar:</p>
            <ul style="list-style: none; padding: 0;">
                <li style="margin-bottom: 1rem;">🟣 <strong>Morado:</strong> Tiempo de preparación y espera (Adviento y Cuaresma).</li>
                <li style="margin-bottom: 1rem;">⚪ <strong>Blanco:</strong> Tiempo de alegría y fiesta (Navidad y Pascua).</li>
                <li style="margin-bottom: 1rem;">🟢 <strong>Verde:</strong> Tiempo Ordinario. Esperanza y crecimiento diario.</li>
                <li>🔴 <strong>Rojo:</strong> Martirio y Espíritu Santo (Pentecostés/Viernes Santo).</li>
            </ul>
        </div>

        <h3 style="color: #c2410c; font-size: 1.75rem;">¿Cómo empieza el Año Litúrgico?</h3>
        <p>No empieza el 1 de enero, sino con el <strong>Adviento</strong> (4 semanas antes de Navidad). Es un tiempo para preparar nuestro corazón para el nacimiento del Niño Jesús.</p>

        <div style="background: #1e293b; color: white; border-radius: 20px; padding: 2.5rem; border: 2px solid #ea580c;">
            <h4 style="color: #fdbba7; margin-top: 0;">La Pascua: El centro del año</h4>
            <p style="margin-bottom: 0;">Celebrar la Resurrección de Jesús es la fiesta más grande. ¡Sin la Pascua nuestro calendario no tendría sentido!</p>
        </div>
    </div>
  `,
  c5: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #334155; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #0369a1; font-size: 2.25rem; margin-bottom: 1.5rem; border-bottom: 4px solid #7dd3fc; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">🌍</span> Clase 5: Doctrina Social: Amor en Acción
        </h2>
        
        <p style="font-size: 1.2rem; margin-bottom: 2rem; color: #475569;">
            Ser cristiano no es solo mirar al cielo, es también mirar al que está a nuestro lado y sufre. La Iglesia tiene enseñanzas claras sobre cómo construir un mundo más justo.
        </p>

        <div style="background: #f0f9ff; border-radius: 24px; padding: 2.5rem; margin-bottom: 3rem; border: 1px solid #7dd3fc;">
            <h3 style="color: #0c4566; margin-top: 0; font-size: 1.6rem;">Principios Fundamentales</h3>
            <ul style="list-style: none; padding: 0;">
                <li style="margin-bottom: 1.5rem;"><strong>1. Bien Común:</strong> Buscar el beneficio de todos, no solo de unos pocos.</li>
                <li style="margin-bottom: 1.5rem;"><strong>2. Solidaridad:</strong> Sentir como propio el dolor del otro y ayudar a solucionarlo.</li>
                <li style="margin-bottom: 1.5rem;"><strong>3. Opción por los pobres:</strong> Jesús siempre estuvo del lado de los que menos tienen, nosotros también.</li>
            </ul>
        </div>

        <div style="background: #111827; color: white; border-radius: 20px; padding: 2.5rem; border: 2px solid #0ea5e9;">
            <h4 style="color: #7dd3fc; margin-top: 0;">¿Cómo aplicarlo en el colegio?</h4>
            <p style="margin-bottom: 0;">No permitiendo el bullying, compartiendo lo que tenemos, incluyendo al que está solo y respetando el trabajo de los demás (limpieza, seguridad, maestros). ¡Tú puedes ser el cambio!</p>
        </div>
    </div>
  `
};

const QUESTIONS = {
  c1: {
    ex: [
      { text: "¿En qué libro de la Biblia se narra la vida de los primeros cristianos?", options: ["Génesis", "Hechos de los Apóstoles", "Salmos", "Apocalipsis"], answer: "B", order: 1 },
      { text: "¿Qué significa que los cristianos tenían 'un solo corazón'?", options: ["Que eran cirujanos", "Que vivían unidos en amor y fraternidad", "Que compartían la misma ropa", "Que todos pensaban igual"], answer: "B", order: 2 },
      { text: "¿Qué fiesta celebra la venida del Espíritu Santo?", options: ["Navidad", "Semana Santa", "Pentecostés", "Añonuevo"], answer: "C", order: 3 },
      { text: "¿En qué forma descendió el Espíritu Santo en Pentecostés?", options: ["Agua", "Lenguas de fuego", "Piedras", "Nieve"], answer: "B", order: 4 },
      { text: "La 'Fracción del Pan' se refiere a:", options: ["Comer pan con mantequilla", "La celebración de la Eucaristía", "Una panadería", "Repartir comida"], answer: "B", order: 5 },
      { text: "Los primeros cristianos compartían sus bienes para que:", options: ["Nadie fuera rico", "Nadie pasara necesidad", "Comprar armas", "Hacerse famosos"], answer: "B", order: 6 },
      { text: "¿Quiénes eran los líderes de las primeras comunidades?", options: ["Los reyes", "Los Apóstoles", "Los escribas", "Los soldados"], answer: "B", order: 7 },
      { text: "Las primeras reuniones cristianas se realizaban en:", options: ["Grandes templos", "Las casas", "En el desierto", "En barcos"], answer: "B", order: 8 },
      { text: "Un valor principal de la primera comunidad era:", options: ["La competencia", "La solidaridad", "El egoísmo", "El miedo"], answer: "B", order: 9 },
      { text: "San Esteban fue el primer [...] de la Iglesia:", options: ["Papa", "Mártir (murió por su fe)", "Rey", "Obispo"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "¿Cuántos días después de la Resurrección ocurrió Pentecostés?", options: ["10 días", "50 días", "7 días", "40 días"], answer: "B", order: 1 },
      { text: "El Espíritu Santo dio a los apóstoles el don de:", options: ["Volar", "Hablar en lenguas para predicar a todos", "Ser invisibles", "Hacer oro"], answer: "B", order: 2 },
      { text: "¿Cómo llamaban a los cristianos inicialmente?", options: ["Los del Camino", "Los santos", "Los hermanos", "Los nazarenos"], answer: "A", order: 3 },
      { text: "La persecución hizo que los cristianos se:", options: ["Rindan", "Dispersen y lleven el Evangelio a otros lugares", "Escondan para siempre", "Olviden de Jesús"], answer: "B", order: 4 },
      { text: "¿Quién se convirtió camino a Damasco y fue el gran apóstol de los gentiles?", options: ["Pedro", "Pablo (Saulo)", "Andrés", "Juan"], answer: "B", order: 5 },
      { text: "La oración en la primera comunidad era:", options: ["Ocasional", "Perseverante y unida", "Triste", "Privada solamente"], answer: "B", order: 6 },
      { text: "¿Qué hacían con el dinero que recolectaban?", options: ["Construían palacios", "Ayudaban a los pobres, viudas y huérfanos", "Viajaban de vacaciones", "Lo guardaban"], answer: "B", order: 7 },
      { text: "La Eucaristía para ellos era:", options: ["Un recuerdo aburrido", "El centro de su vida comunitaria", "Solo para los líderes", "Una cena cualquiera"], answer: "B", order: 8 },
      { text: "La primera comunidad en Jerusalén es modelo de:", options: ["Economía mundial", "Vida cristiana en fraternidad", "Política", "Arquitectura"], answer: "B", order: 9 },
      { text: "Los diáconos fueron elegidos para:", options: ["Pelear", "Servir en la mesa y ayudar a los pobres", "Gobernar ciudades", "Escribir libros"], answer: "B", order: 10 }
    ]
  },
  c2: {
    ex: [
      { text: "¿Quién es la 'Cabeza' de la Iglesia?", options: ["El Papa", "Jesucristo", "El Obispo", "El Alcalde"], answer: "B", order: 1 },
      { text: "Según San Pablo, la Iglesia es el [...] de Cristo:", options: ["Templo", "Cuerpo", "Libro", "Camino"], answer: "B", order: 2 },
      { text: "¿Quiénes forman parte del Cuerpo de Cristo?", options: ["Solo los sacerdotes", "Todos los bautizados", "Solo los santos", "Solo los adultos"], answer: "B", order: 3 },
      { text: "En un cuerpo, si un miembro sufre:", options: ["Los demás no se enteran", "Todos los miembros sufren con él", "Se le corta el miembro", "Se le ignora"], answer: "B", order: 4 },
      { text: "¿Qué significa 'Unidad en la Diversidad'?", options: ["Que todos debemos ser iguales", "Que siendo diferentes estamos unidos por la misma fe", "Que cada uno hace lo que quiere", "Que no hay unidad"], answer: "B", order: 5 },
      { text: "¿Qué misión tiene la Iglesia?", options: ["Ser la más rica", "Continuar la obra de Jesús en el mundo", "Hacer fiestas", "Gobernar países"], answer: "B", order: 6 },
      { text: "Un don o talento dado por el Espíritu para el servicio de la Iglesia se llama:", options: ["Sueldo", "Carisma", "Puesto", "Hobby"], answer: "B", order: 7 },
      { text: "¿A quién eligió Jesús como 'piedra' o primer líder de su Iglesia?", options: ["Juan", "Pedro", "Mateo", "Pablo"], answer: "B", order: 8 },
      { text: "La Iglesia es una familia porque todos somos hijos de:", options: ["Adán", "Dios Padre", "La historia", "El mundo"], answer: "B", order: 9 },
      { text: "La palabra 'Iglesia' significa:", options: ["Edificio alto", "Asamblea o convocatoria", "Lugar de silencio", "Castillo"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "¿Quién guía a la Iglesia hoy como sucesor de San Pedro?", options: ["El Rey", "El Papa", "Un ángel", "Cualquier persona"], answer: "B", order: 1 },
      { text: "El Espíritu Santo es el [...] de la Iglesia:", options: ["Ladrillo", "Alma (el que le da vida)", "Techo", "Nombre"], answer: "B", order: 2 },
      { text: "Las notas de la Iglesia son: Una, Santa, Católica y:", options: ["Grande", "Apostólica", "Poderosa", "Antigua"], answer: "B", order: 3 },
      { text: "Ser 'miembro' de la Iglesia implica:", options: ["No hacer nada", "Servir a los demás con nuestros talentos", "Pagar entrada", "Ir solo una vez al año"], answer: "B", order: 4 },
      { text: "¿Qué nos une a todos los cristianos?", options: ["El color de piel", "La fe en Cristo y el Bautismo", "El dinero", "El idioma"], answer: "B", order: 5 },
      { text: "La Iglesia es 'católica' porque es:", options: ["Solo para Lima", "Universal (para todo el mundo)", "Pequeña", "Solo para unos pocos"], answer: "B", order: 6 },
      { text: "La jerarquía en la Iglesia debe ser entendida como un:", options: ["Poder", "Servicio", "Privilegio", "Castigo"], answer: "B", order: 7 },
      { text: "Los laicos son:", options: ["Los sacerdotes", "Los fieles bautizados que viven en el mundo", "Los monjes", "Los ángeles"], answer: "B", order: 8 },
      { text: "La unión de la Iglesia en la tierra, el purgatorio y el cielo se llama:", options: ["Reunión de socios", "Comunión de los Santos", "Unión política", "Liga cristiana"], answer: "B", order: 9 },
      { text: "¿Cómo podemos fortalecer el Cuerpo de Cristo?", options: ["Peleando", "Con la oración, la caridad y la unidad", "Siendo egoístas", "No participando"], answer: "B", order: 10 }
    ]
  },
  c3: {
    ex: [
      { text: "¿Cuántos sacramentos tiene la Iglesia Católica?", options: ["Diez", "Siete", "Tres", "Cinco"], answer: "B", order: 1 },
      { text: "¿Cuál es el primer sacramento que recibimos?", options: ["Eucaristía", "Bautismo", "Confirmación", "Matrimonio"], answer: "B", order: 2 },
      { text: "En el Bautismo, el agua representa:", options: ["Sed", "Limpieza del alma y vida nueva", "Frío", "Inundación"], answer: "B", order: 3 },
      { text: "La Eucaristía es recibir el [...] de Cristo:", options: ["Recuerdo", "Cuerpo y Sangre", "Nombre", "Vestido"], answer: "B", order: 4 },
      { text: "¿Cuál es el sacramento del perdón?", options: ["Unción", "Penitencia (Confesión)", "Bautismo", "Orden"], answer: "B", order: 5 },
      { text: "El sacramento que une a un hombre y una mujer en amor es:", options: ["Orden", "Matrimonio", "Confirmación", "Bautismo"], answer: "B", order: 6 },
      { text: "La Confirmación sirve para fortalecer nuestra fe con el:", options: ["Suelto", "Espíritu Santo", "Agua", "Aceite solamente"], answer: "B", order: 7 },
      { text: "¿Quién instituyó los sacramentos?", options: ["Los reyes", "Jesucristo", "Los científicos", "El Papa"], answer: "B", order: 8 },
      { text: "El sacramento para los enfermos graves se llama:", options: ["Bautismo", "Unción de los enfermos", "Curación", "Despacho"], answer: "B", order: 9 },
      { text: "Un sacramento es un signo [...] de la gracia de Dios:", options: ["Invisible", "Sensible (visible)", "Falso", "Mágico"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "Los sacramentos de Iniciación Cristiana son:", options: ["Solo Bautismo", "Bautismo, Confirmación y Eucaristía", "Matrimonio y Orden", "Confesión y Unción"], answer: "B", order: 1 },
      { text: "¿Qué sacramento otorga el poder de celebrar la Misa?", options: ["Matrimonio", "Orden Sacerdotal", "Confirmación", "Bautismo"], answer: "B", order: 2 },
      { text: "La 'Gracia' es:", options: ["Un chiste", "La vida de Dios en nosotros", "Un premio de dinero", "Una ley"], answer: "B", order: 3 },
      { text: "El ministro ordinario del Bautismo es el:", options: ["Alcalde", "Sacerdote u Obispo", "Maestro", "Doctor"], answer: "B", order: 4 },
      { text: "Para recibir la Eucaristía, es necesario estar en:", options: ["Pelea", "Gracia de Dios (sin pecado grave)", "Ayuno de 3 días", "Enojo"], answer: "B", order: 5 },
      { text: "¿Qué significa la palabra 'Eucaristía'?", options: ["Cena", "Acción de Gracias", "Muerte", "Viaje"], answer: "B", order: 6 },
      { text: "El sacramento de la Penitencia nos reconcilia con:", options: ["Solo nosotros", "Dios y la Iglesia", "Los enemigos solamente", "Nadie"], answer: "B", order: 7 },
      { text: "La Confirmación nos hace [...] de Cristo:", options: ["Esclavos", "Testigos y soldados espirituales", "Extraños", "Niños"], answer: "B", order: 8 },
      { text: "El alimento del alma es:", options: ["La televisión", "La Eucaristía", "La comida rápida", "El sueño"], answer: "B", order: 9 },
      { text: "Los sacramentos de servicio a la comunidad son:", options: ["Bautismo y Confesión", "Matrimonio y Orden Sacerdotal", "Unción y Confirmación", "Eucaristía"], answer: "B", order: 10 }
    ]
  },
  c4: {
    ex: [
      { text: "¿Con qué tiempo empieza el Año Litúrgico?", options: ["Navidad", "Adviento", "Cuaresma", "Pascua"], answer: "B", order: 1 },
      { text: "¿Qué color se usa en el Tiempo Ordinario?", options: ["Rojo", "Verde", "Blanco", "Morado"], answer: "B", order: 2 },
      { text: "¿Para qué sirve el tiempo de Adviento?", options: ["Para comprar regalos", "Para preparar el corazón para el nacimiento de Jesús", "Para dormir", "Para comer"], answer: "B", order: 3 },
      { text: "El color morado significa:", options: ["Alegría", "Preparación y penitencia", "Crecimiento", "Muerte"], answer: "B", order: 4 },
      { text: "La fiesta más grande de los cristianos es:", options: ["Navidad", "Pascua de Resurrección", "Añonuevo", "Carnaval"], answer: "B", order: 5 },
      { text: "¿Cuántas semanas dura el Adviento?", options: ["Dos", "Cuatro", "Siete", "Diez"], answer: "B", order: 6 },
      { text: "El tiempo de Cuaresma dura:", options: ["10 días", "40 días", "1 semana", "1 mes"], answer: "B", order: 7 },
      { text: "¿Qué color se usa en Navidad?", options: ["Verde", "Blanco o Dorado", "Morado", "Rojo"], answer: "B", order: 8 },
      { text: "El color Rojo se usa para celebrar a los:", options: ["Ángeles", "Mártires y al Espíritu Santo", "Santos niños", "Reyes"], answer: "B", order: 9 },
      { text: "El centro de todo el Año Litúrgico es el Misterio [...] de Jesús:", options: ["Oculto", "Pascual (Muerte y Resurrección)", "De la infancia", "Político"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "El Tiempo Ordinario nos enseña a:", options: ["No hacer nada", "Ver a Dios en la vida diaria", "Estar de fiesta siempre", "Tener miedo"], answer: "B", order: 1 },
      { text: "El Triduo Pascual incluye: Jueves, Viernes y:", options: ["Lunes", "Sábado Santo / Domingo de Resurrección", "Martes", "Miércoles de Ceniza"], answer: "B", order: 2 },
      { text: "Cuaresma empieza el:", options: ["Día de Navidad", "Miércoles de Ceniza", "Domingo de Ramos", "Viernes Santo"], answer: "B", order: 3 },
      { text: "El color de la alegría y pureza es el:", options: ["Morado", "Blanco", "Rojo", "Negro"], answer: "B", order: 4 },
      { text: "Pentecostés cierra el tiempo de:", options: ["Adviento", "Pascua", "Navidad", "Cuaresma"], answer: "B", order: 5 },
      { text: "El Año Litúrgico termina con la fiesta de:", options: ["Santa Rosa", "Cristo Rey", "Todos los Santos", "Inmaculada"], answer: "B", order: 6 },
      { text: "Durante la Cuaresma nos preparamos para la:", options: ["Navidad", "Pascua", "Confirmación", "Fiesta patronal"], answer: "B", order: 7 },
      { text: "En el Adviento usamos una [...] con 4 velas:", options: ["Mesa", "Corona de Adviento", "Lámpara", "Torta"], answer: "B", order: 8 },
      { text: "¿Qué recordamos el Jueves Santo?", options: ["La muerte", "La Última Cena e institución de la Eucaristía", "El nacimiento", "La ascensión"], answer: "B", order: 9 },
      { text: "Liturgia significa el [...] de la Iglesia:", options: ["Negocio", "Culto público y oficial", "Secreto", "Juego"], answer: "B", order: 10 }
    ]
  },
  c5: {
    ex: [
      { text: "¿Qué busca el 'Bien Común'?", options: ["Solo mi bien", "El bien de todas las personas", "El bien de los ricos", "El mal"], answer: "B", order: 1 },
      { text: "Ser solidario significa:", options: ["Mirar sin hacer nada", "Ayudar a los demás comprometiéndonos", "Pedir cosas", "Enojarse con el pobre"], answer: "B", order: 2 },
      { text: "¿A quiénes prefería Jesús?", options: ["A los poderosos", "A los pobres y sencillos", "A los que tenían armas", "A nadie"], answer: "B", order: 3 },
      { text: "La Doctrina Social de la Iglesia se basa en el evangelio y el:", options: ["Miedo", "Amor al prójimo", "Interés propio", "Dinero"], answer: "B", order: 4 },
      { text: "Construir un mundo más justo es tarea de:", options: ["Solo los curas", "Todos los cristianos", "Nadie", "Solo de la ONU"], answer: "B", order: 5 },
      { text: "El trabajo humano debe ser:", options: ["Una esclavitud", "Digno y respetado", "Un castigo", "Solo para ganar dinero a toda costa"], answer: "B", order: 6 },
      { text: "Si un compañero es molestado (bullying), ser solidario es:", options: ["Reírse", "Defenderlo y avisar a un maestro", "No meterse", "Grabar con el celular"], answer: "B", order: 7 },
      { text: "La paz no es solo ausencia de guerra, es fruto de la:", options: ["Fuerza", "Justicia", "Suerte", "Riqueza"], answer: "B", order: 8 },
      { text: "Compartir lo que tenemos con el necesitado es:", options: ["Perder dinero", "Un acto de caridad cristiana", "Tener miedo", "Normal"], answer: "B", order: 9 },
      { text: "Dios nos hizo hermanos, por tanto debemos vivir en:", options: ["Fraternidad", "Competencia", "Guerra", "Silencio"], answer: "A", order: 10 }
    ],
    exam: [
      { text: "¿Cuál es el mandamiento nuevo de Jesús?", options: ["Cumplan la ley", "Ámense los unos a los otros como Yo los he amado", "Sean ricos", "No salgan"], answer: "B", order: 1 },
      { text: "La 'Opción preferencial por los pobres' significa:", options: ["Que Dios odia a los ricos", "Poner en primer lugar a los que sufren y necesitan ayuda", "No trabajar", "Vivir en la calle"], answer: "B", order: 2 },
      { text: "La propiedad privada debe estar al servicio del:", options: ["Banco", "Destino universal de los bienes (ayudar a todos)", "Egoísmo", "Ocio"], answer: "B", order: 3 },
      { text: "¿Qué significa participar en la sociedad?", options: ["No hacer nada", "Aportar con nuestro voto, opinión y servicio al país", "Solo mirar tele", "Quejarse de todo"], answer: "B", order: 4 },
      { text: "La verdad en la sociedad es necesaria para la:", options: ["Pelea", "Confianza y justicia", "Mentira", "Venta"], answer: "B", order: 5 },
      { text: "Respetar los derechos humanos es un deber:", options: ["Social y cristiano", "Solo de abogados", "Aburrido", "Opcional"], answer: "A", order: 6 },
      { text: "La familia es la [...] de la sociedad:", options: ["Enemiga", "Célula básica (fundamento)", "Cárcel", "Tienda"], answer: "B", order: 7 },
      { text: "El cuidado del medio ambiente es un tema de:", options: ["Moda", "Justicia intergeneracional", "Solo ciencia", "Olvido"], answer: "B", order: 8 },
      { text: "La caridad política busca:", options: ["Ganar votos", "Organizar la sociedad para el bien común", "Engañar", "Poder"], answer: "B", order: 9 },
      { text: "La mayor forma de amor social es la:", options: ["Indiferencia", "Solidaridad efectiva", "Envidia", "Crítica"], answer: "B", order: 10 }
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
    console.log('🚀 Iniciando Carga de Religión Semana 2...');
    
    await updateLesson(client, 2, 1, THEORIES.c1, 'Clase 1: Las Primeras Comunidades Cristianas', QUESTIONS.c1);
    await updateLesson(client, 2, 2, THEORIES.c2, 'Clase 2: La Iglesia: Cuerpo Vivo de Cristo', QUESTIONS.c2);
    await updateLesson(client, 2, 3, THEORIES.c3, 'Clase 3: Sacramentos: Encuentros con Dios', QUESTIONS.c3);
    await updateLesson(client, 2, 4, THEORIES.c4, 'Clase 4: El Año Litúrgico: El Tiempo de Dios', QUESTIONS.c4);
    await updateLesson(client, 2, 5, THEORIES.c5, 'Clase 5: Doctrina Social: Construyendo un Mundo Justo', QUESTIONS.c5);

    console.log('✅ RELIGIÓN SEMANA 2 COMPLETADA.');
  } catch (err) {
    console.error('❌ Error:', err.message);
  } finally {
    client.release();
    await pool.end();
  }
}

populate();
