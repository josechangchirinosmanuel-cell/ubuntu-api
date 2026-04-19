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
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #1e293b; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #be123c; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 4px solid #fecdd3; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">🏟️</span> Clase 1: Atletismo: El Deporte Rey
        </h2>
        
        <p style="font-size: 1.15rem; margin-bottom: 2rem;">
            El <strong>atletismo</strong> es la forma organizada más antigua de deporte. Se basa en los movimientos naturales del hombre: caminar, correr, saltar y lanzar. Es la base de casi todos los demás deportes.
        </p>

        <div style="background: #fff1f2; border-radius: 24px; padding: 2.5rem; margin-bottom: 3rem; border: 1px solid #fda4af;">
            <h3 style="color: #9f1239; margin-top: 0; font-size: 1.6rem;">¿En qué consiste el atletismo?</h3>
            <p>Se divide en tres grandes grupos de pruebas que se realizan en pistas y campos:</p>
            <ul style="margin-top: 1rem; padding-left: 1.5rem;">
                <li style="margin-bottom: 0.5rem;"><strong>Carreras:</strong> De velocidad, fondo, vallas y relevos.</li>
                <li style="margin-bottom: 0.5rem;"><strong>Saltos:</strong> De longitud, de altura, triple salto y con pértiga.</li>
                <li><strong>Lanzamientos:</strong> De bala (peso), disco, jabalina y martillo.</li>
            </ul>
        </div>

        <div style="padding: 2.5rem; background: #1e293b; color: white; border-radius: 20px;">
            <h4 style="color: #fb7185; margin-top: 0;">📜 Un poco de Historia</h4>
            <p style="margin-bottom: 0;">Los primeros registros datan del año 776 a.C. en los Juegos Olímpicos de la Antigua Grecia. El lema olímpico es <i>Citius, Altius, Fortius</i> (Más rápido, más alto, más fuerte).</p>
        </div>
    </div>
  `,
  c2: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #1e293b; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #0369a1; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 4px solid #bae6fd; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">⚡</span> Clase 2: Carreras de Velocidad: Explosión y Técnica
        </h2>
        
        <p style="font-size: 1.15rem; margin-bottom: 2rem;">
            Correr rápido no es solo mover las piernas con fuerza; requiere una técnica depurada para aprovechar cada gramo de energía. Las pruebas clásicas son los 100m, 200m y 400m planos.
        </p>

        <div style="background: #f0f9ff; border-radius: 24px; padding: 2.5rem; margin-bottom: 3rem; border: 1px solid #7dd3fc;">
            <h3 style="color: #0c4a6e; margin-top: 0; font-size: 1.6rem;">La Técnica de Carrera</h3>
            <ol style="margin-top: 1rem; padding-left: 1.5rem;">
                <li style="margin-bottom: 0.8rem;"><strong>Apoyos:</strong> Se corre sobre la punta de los pies o el metatarso, nunca apoyando el talón.</li>
                <li style="margin-bottom: 0.8rem;"><strong>Braceo:</strong> Los brazos deben ir a 90 grados, moviéndose de atrás hacia adelante para dar equilibrio y potencia.</li>
                <li style="margin-bottom: 0.8rem;"><strong>Zancada:</strong> La rodilla debe subir con fuerza (fase de recobro) y el pie debe "atacar" el suelo con rapidez.</li>
            </ol>
        </div>

        <div style="background: #1e293b; color: white; border-radius: 20px; padding: 2.5rem;">
            <h4 style="color: #38bdf8; margin-top: 0;">🏁 La Salida Baja (en tacos)</h4>
            <p>Se compone de tres voces:</p>
            <ul style="list-style: none; padding-left: 0;">
                <li style="margin-bottom: 0.5rem;"><strong>1. "A sus puestos":</strong> El atleta se coloca en los tacos con rodilla al suelo.</li>
                <li style="margin-bottom: 0.5rem;"><strong>2. "Listos":</strong> Se levanta la cadera y el peso cae hacia adelante.</li>
                <li><strong>3. Disparo/Silbato:</strong> Explosión inmediata hacia adelante (no hacia arriba).</li>
            </ul>
        </div>
    </div>
  `,
  c3: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #1e293b; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #0d9488; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 4px solid #ccfbf1; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">♾️</span> Clase 3: Resistencia: Aguantar para Ganar
        </h2>
        
        <p style="font-size: 1.15rem; margin-bottom: 2rem;">
            La <strong>resistencia</strong> es la capacidad psicofísica del deportista para resistir la fatiga. Es vital para corredores de larga distancia, ciclistas y futbolistas.
        </p>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; margin-bottom: 3rem;">
            <div style="padding: 2.5rem; background: #f0fdfa; border-radius: 24px; border-top: 10px solid #0d9488;">
                <h4 style="color: #0f766e; margin-top: 0;">💨 Resistencia Aeróbica</h4>
                <p>Esfuerzos de larga duración e intensidad moderada. Hay suficiente oxígeno (ej: trotar 5km).</p>
            </div>
            <div style="padding: 2.5rem; background: #f8fafc; border-radius: 24px; border-top: 10px solid #64748b;">
                <h4 style="color: #1e293b; margin-top: 0;">🔥 Resistencia Anaeróbica</h4>
                <p>Esfuerzos muy intensos y cortos. Hay una "deuda de oxígeno" (ej: pique de 400 metros a tope).</p>
            </div>
        </div>

        <div style="background: #1e293b; color: white; padding: 2.5rem; border-radius: 20px;">
            <h3 style="color: #2dd4bf; margin-top: 0;">Métodos de Entrenamiento</h3>
            <ul style="margin-bottom: 0;">
                <li><strong>Continuo:</strong> Correr sin parar a ritmo constante.</li>
                <li><strong>Fraccionado (Intervalos):</strong> Alternar periodos de esfuerzo intenso con descansos cortos.</li>
                <li><strong>Fartlek:</strong> Juegos de velocidad, cambiando el ritmo según el terreno.</li>
            </ul>
        </div>
    </div>
  `,
  c4: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #1e293b; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #4f46e5; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 4px solid #c7d2fe; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">🦘</span> Clase 4: Saltos: El Salto Largo
        </h2>
        
        <p style="font-size: 1.15rem; margin-bottom: 2rem;">
            Saltar lejos requiere una combinación de velocidad, fuerza explosiva y coordinación. El salto largo es una de las pruebas más naturales pero técnicamente complejas del atletismo.
        </p>

        <div style="background: #eef2ff; border-radius: 24px; padding: 2.5rem; margin-bottom: 3rem; border: 1px solid #a5b4fc;">
            <h3 style="color: #3730a3; margin-top: 0; font-size: 1.6rem;">Fases del Salto Largo</h3>
            <ul style="list-style: none; padding-left: 0;">
                <li style="margin-bottom: 1rem; padding: 1rem; background: white; border-radius: 12px; border-left: 6px solid #6366f1;">
                    <strong>1. Carrera de Aproximación:</strong> Correr a máxima velocidad controlada para ganar impulso.
                </li>
                <li style="margin-bottom: 1rem; padding: 1rem; background: white; border-radius: 12px; border-left: 6px solid #6366f1;">
                    <strong>2. Batida (Despegue):</strong> Transformar la velocidad horizontal en vertical con un solo pie sin pisar la línea nula.
                </li>
                <li style="margin-bottom: 1rem; padding: 1rem; background: white; border-radius: 12px; border-left: 6px solid #6366f1;">
                    <strong>3. Vuelo:</strong> Mantener el equilibrio en el aire usando los brazos.
                </li>
                <li style="margin-bottom: 0; padding: 1rem; background: white; border-radius: 12px; border-left: 6px solid #6366f1;">
                    <strong>4. Caída:</strong> Los pies van hacia adelante en el foso de arena. ¡Cuidado con no caerse hacia atrás!
                </li>
            </ul>
        </div>

        <div style="background: #1e293b; color: white; padding: 2.5rem; border-radius: 20px;">
            <h4 style="color: #818cf8; margin-top: 0;">💡 Dato Maestro</h4>
            <p style="margin-bottom: 0;">La marca se mide desde la tabla de batida hasta la marca más cercana hecha por cualquier parte del cuerpo en la arena. Si pones la mano atrás tras caer, pierdes valiosos centímetros.</p>
        </div>
    </div>
  `,
  c5: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #1e293b; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #059669; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 4px solid #a7f3d0; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">🔩</span> Clase 5: Lanzamientos y Coordinación
        </h2>
        
        <p style="font-size: 1.15rem; margin-bottom: 2rem;">
            Lanzar no es solo tener brazos fuertes. La potencia viene de las piernas y el giro del tronco. Veremos la base del <strong>Lanzamiento de Bala</strong> y cómo la coordinación une todo.
        </p>

        <div style="background: #f0fdf4; border-radius: 24px; padding: 2.5rem; margin-bottom: 3rem; border: 1px solid #86efac;">
            <h3 style="color: #166534; margin-top: 0;">Técnica del Lanzamiento de Bala</h3>
            <p>La bala (bola metálica pesada) se debe "empujar", no lanzar como una pelota de béisbol, para evitar lesiones en el hombro.</p>
            <ul style="padding-left: 1.5rem;">
                <li><strong>Agarre:</strong> Se apoya en la base de los dedos (no en la palma) y se coloca bajo la mandíbula.</li>
                <li><strong>Posición:</strong> De espaldas o de costado al área de caída.</li>
                <li><strong>El Impulso:</strong> Giro rápido de cadera y extensión explosiva del brazo.</li>
            </ul>
        </div>

        <div style="background: #1e293b; color: white; border-radius: 20px; padding: 2.5rem;">
            <h4 style="color: #4ade80; margin-top: 0;">🛠️ Coordinación Motriz</h4>
            <p>Es la capacidad de usar los sentidos y los músculos para realizar movimientos precisos. En el atletismo, la coordinación óculo-manual (ojo-mano) y óculo-podálica (ojo-pie) es la diferencia entre un atleta promedio y uno de élite.</p>
        </div>
    </div>
  `
};

const QUESTIONS = {
  c1: {
    ex: [
      { text: "¿A qué se le llama el 'Deporte Rey'?", options: ["Fútbol", "Atletismo", "Básquetbol", "Voleibol"], answer: "B", order: 1 },
      { text: "¿Cuáles son los movimientos naturales en los que se basa el atletismo?", options: ["Nadar y bucear", "Caminar, correr, lanzar y saltar", "Bailar y cantar", "Dormir y comer"], answer: "B", order: 2 },
      { text: "Un ejemplo de prueba de lanzamientos es:", options: ["100 metros", "Salto alto", "Lanzamiento de bala", "Maratón"], answer: "C", order: 3 },
      { text: "Las carreras de fondo son de:", options: ["Corta distancia", "Larga distancia y mucha resistencia", "Saltar vallas", "Pasar un testimonio"], answer: "B", order: 4 },
      { text: "¿En qué país se originaron los Juegos Olímpicos antiguos?", options: ["Italia", "Grecia", "Perú", "China"], answer: "B", order: 5 },
      { text: "El lema olímpico Altius significa:", options: ["Más rápido", "Más fuerte", "Más alto", "Más gordo"], answer: "C", order: 6 },
      { text: "¿Dónde se realizan las carreras de atletismo?", options: ["En el campo de pasto", "En la pista sintética de 400m", "En el agua", "En un gimnasio cerrado"], answer: "B", order: 7 },
      { text: "Las pruebas de relevos requieren un objeto llamado:", options: ["Pelota", "Testimonio o estafeta", "Bala", "Red"], answer: "B", order: 8 },
      { text: "El decatlón es una prueba combinada de:", options: ["5 pruebas", "10 pruebas", "2 pruebas", "1 prueba"], answer: "B", order: 9 },
      { text: "¿Cuál es la distancia de una maratón oficial?", options: ["10 km", "21 km", "42.195 km", "100 km"], answer: "C", order: 10 }
    ],
    exam: [
      { text: "¿Qué prueba NO pertenece al atletismo?", options: ["Salto con pértiga", "Natación sincronizada", "Lanzamiento de jabalina", "Marcha atlética"], answer: "B", order: 1 },
      { text: "Las vallas en las carreras son:", options: ["Paredes de concreto", "Obstáculos que el atleta debe saltar", "Adornos de la pista", "Lugares para sentarse"], answer: "B", order: 2 },
      { text: "El salto triple consiste en realizar:", options: ["Tres saltos seguidos (brinco, paso y salto)", "Tres saltos hacia atrás", "Saltar tres vallas", "Saltar de a tres personas"], answer: "A", order: 3 },
      { text: "Los lanzamientos se realizan desde:", options: ["Una línea recta", "Un círculo de lanzamiento", "Un trampolín", "La tribuna"], answer: "B", order: 4 },
      { text: "La marcha atlética se diferencia de correr porque:", options: ["Se hace sentado", "Siempre debe haber un pie en contacto con el suelo", "Se hace saltando", "Es más rápida que la carrera"], answer: "B", order: 5 },
      { text: "Un atleta que compite en 100m, 200m y 400m es un:", options: ["Fondista", "Velocista", "Lanzador", "Saltador"], answer: "B", order: 6 },
      { text: "Los Juegos Olímpicos modernos se celebran cada:", options: ["Año", "2 años", "4 años", "10 años"], answer: "C", order: 7 },
      { text: "La jabalina es un instrumento de:", options: ["Salto", "Lanzamiento", "Carrera", "Defensa"], answer: "B", order: 8 },
      { text: "La pista de atletismo estándar tiene una cuerda de:", options: ["100 metros", "400 metros", "1000 metros", "50 metros"], answer: "B", order: 9 },
      { text: "El pentatlón moderno incluye cinco pruebas, entre ellas:", options: ["Fútbol", "Esgrima y Equitación", "Bailar", "Ajedrez"], answer: "B", order: 10 }
    ]
  },
  c2: {
    ex: [
      { text: "¿Qué parte del pie debe apoyar un velocista al correr?", options: ["El talón", "La punta o metatarso", "Todo el pie plano", "El borde externo"], answer: "B", order: 1 },
      { text: "El braceo en la carrera sirve para:", options: ["Saludar al público", "Dar equilibrio y potenciar el impulso", "Cansarse menos", "Lucir mejor"], answer: "B", order: 2 },
      { text: "¿Cuál es la distancia de la prueba reina de la velocidad?", options: ["50 metros", "100 metros", "1000 metros", "5000 metros"], answer: "B", order: 3 },
      { text: "¿Cómo deben estar los codos durante la carrera?", options: ["Estirados", "Doblados a unos 90 grados", "Pegados al pecho", "Hacia arriba"], answer: "B", order: 4 },
      { text: "En la salida baja, ¿qué se levanta ante la voz de 'listos'?", options: ["Las manos", "La cadera", "Un pie", "La cabeza"], answer: "B", order: 5 },
      { text: "La 'fase de vuelo' en la zancada es cuando:", options: ["Usas alas", "Ningún pie toca el suelo", "Sientes que te caes", "Terminas la carrera"], answer: "B", order: 6 },
      { text: "¿Para qué sirven los tacos de salida?", options: ["Para que los zapatos no se ensucien", "Para dar un apoyo firme y explosivo al arrancar", "Para medir la pista", "Son adornos"], answer: "B", order: 7 },
      { text: "Un corredor de 100 metros debe ser principalmente:", options: ["Muy gordo", "Explosivo y potente", "Muy lento", "Muy alto"], answer: "B", order: 8 },
      { text: "La inclinación del cuerpo al arrancar debe ser:", options: ["Hacia atrás", "Hacia adelante", "Totalmente recto", "Hacia un lado"], answer: "B", order: 9 },
      { text: "Mover los brazos cruzando el pecho al correr (braceo incorrecto) causa:", options: ["Más velocidad", "Pérdida de energía y desequilibrio", "Mejor técnica", "Nada"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "Si un atleta sale antes del disparo, se considera:", options: ["Salida nula (False start)", "Salida valiente", "Punto extra", "Habilidad"], answer: "A", order: 1 },
      { text: "Las carreras de velocidad son de tipo:", options: ["Aeróbico", "Anaeróbico aláctico (esfuerzo máximo corto)", "Largo plazo", "Relajación"], answer: "B", order: 2 },
      { text: "El récord mundial masculino de 100m lo tiene:", options: ["Lionel Messi", "Usain Bolt", "Michael Jordan", "Tyson Gay"], answer: "B", order: 3 },
      { text: "La fase donde el pie empuja el suelo hacia atrás se llama:", options: ["Recobro", "Impulsión", "Amortiguación", "Vuelo"], answer: "B", order: 4 },
      { text: "Un velocista debe tener fibras musculares de tipo:", options: ["Lentas", "Rápidas (explosivas)", "No tiene", "De seda"], answer: "B", order: 5 },
      { text: "En los 400 metros planos, ¿cuántas vueltas se da a la pista estándar?", options: ["Mitad de vuelta", "Una vuelta completa", "Dos vueltas", "Cuatro vueltas"], answer: "B", order: 6 },
      { text: "La coordinación entre la pierna y el brazo opuesto se llama:", options: ["Simetría", "Coordinación recíproca o cruzada", "Error técnico", "Salto"], answer: "B", order: 7 },
      { text: "¿Qué sucede al final de una carrera de 100m?", options: ["Se frena de golpe", "Se desacelera progresivamente", "Se salta", "Se vuela"], answer: "B", order: 8 },
      { text: "Mirar a los costados durante la carrera causa:", options: ["Más concentración", "Pérdida de centésimas de segundo", "Mejor foto", "Nada"], answer: "B", order: 9 },
      { text: "¿Qué músculo es fundamental para la extensión explosiva de la pierna?", options: ["Bíceps", "Cuádriceps", "Pectoral", "Masetero"], answer: "B", order: 10 }
    ]
  },
  c3: {
    ex: [
      { text: "¿Qué capacidad nos permite aguantar un esfuerzo largo?", options: ["Velocidad", "Resistencia", "Fuerza", "Flexibilidad"], answer: "B", order: 1 },
      { text: "La resistencia heroica se da cuando hay:", options: ["Fuego", "Suficiente oxígeno para los músculos", "Falta de aire", "Mucha comida"], answer: "B", order: 2 },
      { text: "Correr durante 40 minutos seguidos sin parar es un método:", options: ["Fraccionado", "Continuo", "De piques", "Malo"], answer: "B", order: 3 },
      { text: "¿Cómo debe ser la respiración en la resistencia?", options: ["Aguantando el aire", "Rítmica y profunda", "Muy rápida", "Solo por la nariz"], answer: "B", order: 4 },
      { text: "Un beneficio de la resistencia es:", options: ["Corazón más grande y eficiente", "Hacerse más pequeño", "Tener más sueño", "Menos hambre"], answer: "A", order: 5 },
      { text: "El Fartlek consiste en:", options: ["Dormir en la pista", "Hacer cambios de ritmo (rápido-lento)", "Levantar pesas", "Caminar"], answer: "B", order: 6 },
      { text: "¿A qué ritmo se debe trotar para entrenar resistencia aeróbica?", options: ["Al máximo", "A un ritmo que permita hablar con dificultad", "Muy despacio", "Caminando"], answer: "B", order: 7 },
      { text: "Los corredores de maratón son:", options: ["Velocistas", "Fondistas (corredores de fondo)", "Lanzadores", "Saltadores"], answer: "B", order: 8 },
      { text: "La fatiga es:", options: ["Tener ganas de jugar", "El cansancio acumulado que pide parar", "Un tipo de ropa", "Falta de sed"], answer: "B", order: 9 },
      { text: "Beber agua durante esfuerzos largos sirve para prevenir:", options: ["Hambre", "Deshidratación", "El sol", "El viento"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "La resistencia anaeróbica se caracteriza por:", options: ["Relación relax", "Alta intensidad y alta deuda de oxígeno", "Mucha paz", "Baja pulsación"], answer: "B", order: 1 },
      { text: "¿Qué sistema del cuerpo se fortalece más con la resistencia?", options: ["Sistema óseo", "Sistema Cardiovascular y Respiratorio", "Sistema nervioso", "Uñas"], answer: "B", order: 2 },
      { text: "El entrenamiento en intervalos (Interval Training) busca:", options: ["No cansarse", "Mejorar la capacidad de recuperación", "Dormir menos", "Comer más"], answer: "B", order: 3 },
      { text: "El umbral aeróbico es el punto donde:", options: ["Empiezas a sudar", "El cuerpo empieza a usar más energía anaeróbica", "Te desmayas", "Terminas"], answer: "B", order: 4 },
      { text: "Un fondista suele tener un cuerpo:", options: ["Muy musculoso y pesado", "Delgado y con músculos fibrosos", "Muy gordo", "Muy bajo"], answer: "B", order: 5 },
      { text: "¿En qué prueba se corre la mayor distancia?", options: ["400 metros", "10,000 metros", "800 metros", "100 metros"], answer: "B", order: 6 },
      { text: "La voluntad es clave en la resistencia porque:", options: ["Hay que aguantar el deseo de parar por cansancio", "Para ganar medallas", "Para no comer", "Para pelear"], answer: "A", order: 7 },
      { text: "Correr en la arena de la playa es más cansado porque:", options: ["Hay sol", "El terreno es inestable y requiere más fuerza elástica", "Hay agua", "No hay pista"], answer: "B", order: 8 },
      { text: "El VO2 Máximo mide:", options: ["La velocidad", "El volumen máximo de oxígeno que el cuerpo aprovecha", "La fuerza del brazo", "La altura"], answer: "B", order: 9 },
      { text: "¿Qué sucede con la FC tras entrenar resistencia meses?", options: ["Sube", "Tiende a ser más baja en reposo", "Se vuelve loca", "No cambia"], answer: "B", order: 10 }
    ]
  },
  c4: {
    ex: [
      { text: "¿En qué consiste el salto largo?", options: ["Saltar lo más alto", "Saltar lo más lejos posible en un foso de arena", "Saltar vallas", "Saltar con soga"], answer: "B", order: 1 },
      { text: "¿Cuántos pies se usan para el despegue o batida?", options: ["Ambos pies", "Un solo pie", "Las manos", "Ninguno"], answer: "B", order: 2 },
      { text: "¿Qué pasa si pisas la tabla de batida y tocas la arena roja/plastilina?", options: ["Vale doble", "Es salto nulo", "Está bien", "Ganas un punto"], answer: "B", order: 3 },
      { text: "¿Hacia dónde debe correr el atleta antes de saltar?", options: ["Hacia atrás", "Hacia el foso de arena", "Hacia la tribuna", "En círculos"], answer: "B", order: 4 },
      { text: "El objetivo de la carrera de aproximación es:", options: ["Cansarse", "Ganar la máxima velocidad controlada para saltar", "Llegar último", "Caminar bien"], answer: "B", order: 5 },
      { text: "¿Dónde aterriza el saltador?", options: ["En el pasto", "En un foso de arena", "En una colchoneta", "En el agua"], answer: "B", order: 6 },
      { text: "En el aire, el movimiento de piernas se llama técnica de:", options: ["Pedaleo o colgado", "Caminado", "Natación", "Dormido"], answer: "A", order: 7 },
      { text: "¿Cómo deben caer los pies en la arena?", options: ["Juntos y hacia adelante", "Uno por uno", "Hacia atrás", "De rodillas"], answer: "A", order: 8 },
      { text: "¿Qué parte del cuerpo indica la marca del salto?", options: ["La cabeza", "La marca más cercana a la tabla hecha en la arena", "Los brazos solamente", "Donde cae la gorra"], answer: "B", order: 9 },
      { text: "Si un atleta pone las manos atrás al caer en la arena:", options: ["Está bien", "La marca se toma desde las manos (pierde distancia)", "Gana metros", "Se anula"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "La fase de batida transforma la velocidad horizontal en:", options: ["Velocidad nula", "Velocidad vertical/parabólica", "Energía química", "Hambre"], answer: "B", order: 1 },
      { text: "Un saltador de largo suele ser también un buen:", options: ["Lanzador", "Velocista (necesita mucha potencia)", "Fondista", "Dormilón"], answer: "B", order: 2 },
      { text: "¿Cuántos intentos suele tener cada atleta en una competencia?", options: ["Uno", "Tres (y otros tres si pasa a la final)", "Cien", "Infinitos"], answer: "B", order: 3 },
      { text: "La velocidad de carrera aproximada antes de batir es:", options: ["Lenta", "Casi la máxima del atleta", "Caminando", "Saltando"], answer: "B", order: 4 },
      { text: "El foso de arena debe estar:", options: ["Duro", "Suelto y nivelado para evitar lesiones y ver la marca", "Lleno de agua", "Sucio"], answer: "B", order: 5 },
      { text: "¿Qué músculo es el motor de la batida?", options: ["Bíceps", "Extensores de la pierna (Glúteos, Cuádriceps, Gemelos)", "Pectoral", "Cuello"], answer: "B", order: 6 },
      { text: "La técnica de 'extensión' en el vuelo consiste en:", options: ["Encogerse", "Arquear el cuerpo hacia atrás y luego lanzar pies", "Batir palmas", "Cerrar ojos"], answer: "B", order: 7 },
      { text: "El calzado de los saltadores tiene:", options: ["Ruedas", "Clavos (Spikes) para no resbalar", "Plataformas", "Son sandalias"], answer: "B", order: 8 },
      { text: "La tabla de batida mide usualmente:", options: ["1 metro de ancho", "20 cm de ancho", "5 metros", "10 cm"], answer: "B", order: 9 },
      { text: "El salto largo es una disciplina de:", options: ["Resistencia pura", "Fuerza explosiva y técnica", "Mucha paciencia", "Solo azar"], answer: "B", order: 10 }
    ]
  },
  c5: {
    ex: [
      { text: "En el lanzamiento de bala, ¿cómo se sostiene la bala?", options: ["En la palma", "Con la punta de los dedos y bajo la mandíbula", "Con las dos manos", "En el hombro"], answer: "B", order: 1 },
      { text: "¿Qué acción se realiza para lanzar la bala correctamente?", options: ["Tirar como piedra", "Empujar con explosión del brazo", "Golear", "Lanzar por debajo"], answer: "B", order: 2 },
      { text: "Lanzar la bala con técnica de 'tiro' (tipo béisbol) puede:", options: ["Darte más puntos", "Lesionar tu hombro y codo", "Ser más divertido", "No pasa nada"], answer: "B", order: 3 },
      { text: "¿Dónde aterriza la bala?", options: ["En el agua", "En un sector de caída delimitado", "En la pista", "En el foso de arena"], answer: "B", order: 4 },
      { text: "La coordinación óculo-manual es la relación entre:", options: ["Ojo y pie", "Ojo y mano", "Boca y mano", "Oído y pie"], answer: "B", order: 5 },
      { text: "Un ejercicio para mejorar la coordinación es:", options: ["Dormir", "Lanzar y atrapar pelotas de tenis alternando manos", "Ver tele", "Comer rápido"], answer: "B", order: 6 },
      { text: "¿Qué parte del cuerpo da la mayor fuerza al lanzamiento?", options: ["Los dedos", "La rotación de piernas y tronco", "Solo el brazo", "La cabeza"], answer: "B", order: 7 },
      { text: "Al terminar el lanzamiento, el atleta debe salir del círculo por:", options: ["La parte delantera", "La mitad posterior del círculo", "Saltando", "Cualquier lado"], answer: "B", order: 8 },
      { text: "La bala de hombres adultos pesa:", options: ["1 kg", "7.26 kg", "20 kg", "500 gr"], answer: "B", order: 9 },
      { text: "La coordinación óculo-podálica se necesita para:", options: ["Escribir", "Patear un balón o correr esquivando conos", "Lanzar bala", "Dormir"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "¿Qué infracción anula un lanzamiento de bala?", options: ["Gritar", "Pisar fuera del círculo o sobre el tope", "Lanzar muy lejos", "Bajar el brazo después del lanzamiento"], answer: "B", order: 1 },
      { text: "La técnica de O'Brien consiste en lanzar:", options: ["Sentado", "De espaldas a la zona de caída y girar", "Saltando", "De rodillas"], answer: "B", order: 2 },
      { text: "La potencia es:", options: ["Solo fuerza", "Fuerza aplicada a máxima velocidad", "Mucha grasa", "Solo altura"], answer: "B", order: 3 },
      { text: "La coordinación fina se refiere a movimientos:", options: ["Grandes y bruscos", "Pequeños y precisos (ej: agarrar la bala con dedos)", "Invisibles", "De salto"], answer: "B", order: 4 },
      { text: "Un lanzador de bala suele tener una complexión:", options: ["Muy delgada", "Robusta y potente", "Pequeña", "Inexistente"], answer: "B", order: 5 },
      { text: "¿A qué ángulo debe salir aproximadamente la bala para mayor distancia?", options: ["90 grados", "40-45 grados", "10 grados", "180 grados"], answer: "B", order: 6 },
      { text: "El círculo de lanzamiento de bala tiene un diámetro de:", options: ["1 metro", "2.135 metros", "5 metros", "10 metros"], answer: "B", order: 7 },
      { text: "La propiocepción es:", options: ["Un tipo de hongo", "Capacidad de sentir la posición propia de las partes del cuerpo", "Fuerza bruta", "Miedo"], answer: "B", order: 8 },
      { text: "En atletismo escolar se usan balas de:", options: ["Papel", "Peso reducido según edad (2kg, 3kg, 4kg)", "Oro", "Plomo puro"], answer: "B", order: 9 },
      { text: "¿Qué capacidad motriz es la base para aprender técnicas complejas?", options: ["Fuerza", "Coordinación", "Resistencia", "Hambre"], answer: "B", order: 10 }
    ]
  }
};

async function updateLesson(client, week, order, theory, title, questionsObj) {
    const lessonRes = await client.query(`
      SELECT l.id FROM lessons l JOIN courses c ON c.id = l.course_id 
      WHERE c.name = 'Educación Física' AND l.week = $1 AND l.order_index = $2 LIMIT 1
    `, [week, order]);

    if (lessonRes.rows.length === 0) {
      console.error(`❌ No se encontró la lección: PE W${week}C${order}`);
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
    console.log(`✅ PE W${week}C${order} Enriquecida con Teoría Premium y 20 preguntas.`);
}

async function populate() {
  const client = await pool.connect();
  try {
    console.log('🚀 Iniciando Carga de Educación Física Semana 2: ATLETISMO...');
    
    await updateLesson(client, 2, 1, THEORIES.c1, 'Clase 1: El Origen de la Competencia: El Atletismo', QUESTIONS.c1);
    await updateLesson(client, 2, 2, THEORIES.c2, 'Clase 2: Velocidad Pura: Sprint y Técnica de Salida', QUESTIONS.c2);
    await updateLesson(client, 2, 3, THEORIES.c3, 'Clase 3: Resistencia de Acero: Métodos de Fondo', QUESTIONS.c3);
    await updateLesson(client, 2, 4, THEORIES.c4, 'Clase 4: Desafiando la Gravedad: El Salto Largo', QUESTIONS.c4);
    await updateLesson(client, 2, 5, THEORIES.c5, 'Clase 5: Fuerza y Precisión: Lanzamientos y Coordinación', QUESTIONS.c5);

    console.log('✅ EDUCACIÓN FÍSICA SEMANA 2 COMPLETADA CON ÉXITO.');
  } catch (err) {
    console.error('❌ Error general durante el proceso:', err.message);
  } finally {
    client.release();
    await pool.end();
  }
}

populate();
