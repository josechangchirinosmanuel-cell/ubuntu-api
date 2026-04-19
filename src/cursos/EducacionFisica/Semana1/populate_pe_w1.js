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
        <h2 style="color: #0ea5e9; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 4px solid #bae6fd; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">🏃‍♂️</span> Clase 1: Educación Física y Salud Integral
        </h2>
        
        <p style="font-size: 1.15rem; margin-bottom: 2rem;">
            La <strong>Educación Física</strong> no es solo "hacer deporte". Es una disciplina que educa a través del movimiento para lograr un equilibrio entre el cuerpo, la mente y nuestras emociones.
        </p>

        <div style="background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%); border-radius: 24px; padding: 2.5rem; margin-bottom: 3rem; border: 1px solid #7dd3fc;">
            <h3 style="color: #0369a1; margin-top: 0; font-size: 1.6rem; border-left: 5px solid #0ea5e9; padding-left: 1rem;">Beneficios de la Actividad Física</h3>
            <ul style="margin-top: 1rem; padding-left: 1.5rem;">
                <li style="margin-bottom: 0.5rem;"><strong>Físicos:</strong> Fortalece huesos, músculos y el corazón. Controla el peso.</li>
                <li style="margin-bottom: 0.5rem;"><strong>Mentales:</strong> Reduce el estrés y la ansiedad. Mejora la concentración.</li>
                <li><strong>Sociales:</strong> Fomenta el compañerismo y el respeto por las reglas.</li>
            </ul>
        </div>

        <h3 style="color: #0284c7; font-size: 1.7rem;">Conceptos Clave</h3>
        <ul style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; padding-left: 0; list-style: none;">
            <li style="padding: 1rem; background: #fff; border: 1px solid #e2e8f0; border-radius: 12px;"><strong>Vida Sedentaria:</strong> Estilo de vida con muy poco movimiento físico. ¡Es peligroso!</li>
            <li style="padding: 1rem; background: #fff; border: 1px solid #e2e8f0; border-radius: 12px;"><strong>Salud Integral:</strong> Estar bien en lo físico, mental y social.</li>
        </ul>
        
        <div style="padding: 2rem; background: #f8fafc; border-radius: 16px; border-left: 8px solid #0ea5e9; margin-top: 2rem;">
            <h4 style="color: #0369a1; margin-top: 0;">💡 El Dato:</h4>
            <p style="margin-bottom: 0;">La OMS recomienda al menos 60 minutos diarios de actividad física moderada a intensa para jóvenes. ¿Cuántos minutos haces tú?</p>
        </div>
    </div>
  `,
  c2: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #1e293b; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #f59e0b; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 4px solid #fde68a; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">🔥</span> Clase 2: El Calentamiento: Prepara tu Cuerpo
        </h2>
        
        <p style="font-size: 1.15rem; margin-bottom: 2rem;">
            Nunca empieces una actividad intensa "en frío". El <strong>calentamiento</strong> es el conjunto de ejercicios progresivos que preparan al organismo para un esfuerzo mayor.
        </p>

        <div style="background: #fffbeb; border-radius: 24px; padding: 2.5rem; margin-bottom: 3rem; border: 1px solid #fcd34d;">
            <h3 style="color: #92400e; margin-top: 0; font-size: 1.6rem;">Fases del Calentamiento</h3>
            <ol style="margin-top: 1rem; padding-left: 1.5rem;">
                <li style="margin-bottom: 1rem;"><strong>Movilidad Articular:</strong> Círculos suaves con cuello, hombros, cadera y tobillos.</li>
                <li style="margin-bottom: 1rem;"><strong>Activación Cardiovascular:</strong> Trote suave, saltos o desplazamientos para subir las pulsaciones.</li>
                <li style="margin-bottom: 1rem;"><strong>Estiramientos Dinámicos:</strong> Movimientos amplios para "despertar" los músculos sin forzarlos.</li>
                <li><strong>Parte Específica:</strong> Movimientos relacionados con el deporte que vas a practicar.</li>
            </ol>
        </div>

        <div style="background: #1e293b; color: white; border-radius: 20px; padding: 2rem;">
            <h4 style="color: #fbbf24; margin-top:0;">🛡️ ¿Por qué calentar?</h4>
            <ul style="margin-bottom: 0;">
                <li>Evita esguinces y desgarros.</li>
                <li>Aumenta la temperatura de los músculos para que trabajen mejor.</li>
                <li>Prepara psicológicamente para el ejercicio.</li>
            </ul>
        </div>
    </div>
  `,
  c3: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #1e293b; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #ef4444; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 4px solid #fecaca; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">💓</span> Clase 3: Controlando el Esfuerzo: Frecuencia Cardiaca
        </h2>
        
        <p style="font-size: 1.15rem; margin-bottom: 2rem;">
            El corazón es el motor de nuestro cuerpo. Saber medir su latido nos permite saber si estamos entrenando de forma segura y efectiva.
        </p>

        <div style="background: #fef2f2; border-radius: 20px; padding: 2.5rem; border: 1px solid #fca5a5; margin-bottom: 3rem;">
            <h4 style="color: #991b1b; margin-top:0;">¿Cómo medir las pulsaciones?</h4>
            <p>Usa tus dedos índice y medio (¡no el pulgar!).</p>
            <ul>
                <li><strong>Arteria Radial:</strong> En la base del dedo pulgar en la muñeca.</li>
                <li><strong>Arteria Carótida:</strong> Al lado de la tráquea en el cuello.</li>
            </ul>
            <p style="background: white; padding: 1rem; border-radius: 10px; border: 1px dashed #ef4444;"><strong>Fórmula FC Máxima:</strong> 220 - tu edad. <br/> (Ejemplo: Si tienes 15 años, tu FC Max es 205 pulsaciones por minuto).</p>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem;">
            <div style="padding: 1.5rem; background: #fee2e2; border-radius: 12px; text-align: center;">
                <strong>Zona de Salud (50-70%):</strong><br/>Ejercicio suave, puedes hablar mientras lo haces.
            </div>
            <div style="padding: 1.5rem; background: #fecaca; border-radius: 12px; text-align: center;">
                <strong>Zona de Condición (70-85%):</strong><br/>Ejercicio intenso, mejora tu resistencia.
            </div>
        </div>
    </div>
  `,
  c4: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #1e293b; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #6366f1; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 4px solid #c7d2fe; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">🦴</span> Clase 4: Anatomía Básica y Prevención
        </h2>
        
        <p style="font-size: 1.15rem; margin-bottom: 2rem;">
            Para cuidar nuestro cuerpo, debemos conocer cómo funciona. La postura y la técnica son fundamentales para evitar lesiones a largo plazo.
        </p>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; margin-bottom: 3rem;">
            <div style="padding: 2rem; background: #eef2ff; border-radius: 20px; border-top: 10px solid #6366f1;">
                <h4 style="color: #3730a3; margin-top: 0;">Músculos Principales</h4>
                <ul style="font-size: 0.95rem;">
                    <li><strong>Tren Superior:</strong> Pectorales, Bíceps, Abdominales.</li>
                    <li><strong>Tren Inferior:</strong> Cuádriceps, Glúteos, Gemelos.</li>
                </ul>
            </div>
            <div style="padding: 2rem; background: #f8fafc; border-radius: 20px; border-top: 10px solid #94a3b8;">
                <h4 style="color: #1e293b; margin-top: 0;">Higiene Postural</h4>
                <p style="font-size: 0.95rem;">Al levantar un peso, dobla las rodillas, no la espalda. Mantén la columna recta al cargar tu mochila.</p>
            </div>
        </div>

        <div style="background: #1e293b; color: white; padding: 2.5rem; border-radius: 20px;">
            <h4 style="color: #818cf8; margin-top: 0;">🚫 Lesiones Comunes</h4>
            <ul style="margin-bottom: 0;">
                <li><strong>Agujetas:</strong> Dolor muscular luego de un ejercicio fuerte (normal).</li>
                <li><strong>Esguince:</strong> Torcedura de un ligamento (común en tobillos).</li>
                <li><strong>Calambre:</strong> Contracción dolorosa involuntaria (falta de hidratación o potasio).</li>
            </ul>
        </div>
    </div>
  `,
  c5: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #1e293b; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #16a34a; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 4px solid #bbf7d0; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">💪</span> Clase 5: Las 4 Capacidades Físicas Básicas
        </h2>
        
        <p style="font-size: 1.15rem; margin-bottom: 2rem;">
            Todos los deportes requieren una mezcla de cuatro pilares. Según qué tan entrenados estemos en ellos, tendremos una mejor "condición física".
        </p>

        <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 1.5rem; margin-bottom: 3rem;">
            <div style="background: white; border: 2px solid #22c55e; border-radius: 20px; padding: 1.5rem;">
                <h4 style="color: #15803d; margin-top: 0;">1. Fuerza</h4>
                <p>Capacidad para vencer una resistencia (ej: levantar peso o empujar).</p>
            </div>
            <div style="background: white; border: 2px solid #22c55e; border-radius: 20px; padding: 1.5rem;">
                <h4 style="color: #15803d; margin-top: 0;">2. Resistencia</h4>
                <p>Capacidad para soportar un esfuerzo mucho tiempo (ej: maratón).</p>
            </div>
            <div style="background: white; border: 2px solid #22c55e; border-radius: 20px; padding: 1.5rem;">
                <h4 style="color: #15803d; margin-top: 0;">3. Velocidad</h4>
                <p>Realizar movimientos en el menor tiempo posible (ej: 100m llanos).</p>
            </div>
            <div style="background: white; border: 2px solid #22c55e; border-radius: 20px; padding: 1.5rem;">
                <h4 style="color: #15803d; margin-top: 0;">4. Flexibilidad</h4>
                <p>Capacidad de estirar los músculos y articulaciones (ej: gimnasia).</p>
            </div>
        </div>

        <div style="background: #f0fdf4; padding: 2.5rem; border-radius: 24px;">
            <h4 style="color: #166534; margin-top: 0;">🎯 Reflexión Final</h4>
            <p style="margin-bottom: 0;">No necesitas ser el mejor en todo. Identifica cuál es tu fuerte y trabaja en mejorar tus puntos débiles. ¡El movimiento es vida!</p>
        </div>
    </div>
  `
};

const QUESTIONS = {
  c1: {
    ex: [
      { text: "¿Cuál es el objetivo principal de la Educación Física?", options: ["Solo ganar medallas", "Desarrollar una vida saludable e integral", "Aprender historia de la música", "No hacer nada"], answer: "B", order: 1 },
      { text: "Un beneficio social de la Ed. Física es:", options: ["Mejorar la digestión", "Fomentar el compañerismo y valores", "Tener músculos grandes", "Dormir más"], answer: "B", order: 2 },
      { text: "¿Qué significa ser sedentario?", options: ["Hacer mucho deporte", "Tener poca o nula actividad física", "Comer solo vegetales", "Vivir en el campo"], answer: "B", order: 3 },
      { text: "La salud integral incluye:", options: ["Solo salud física", "Salud física, mental y social", "Solo ir al gimnasio", "No enfermarse nunca"], answer: "B", order: 4 },
      { text: "Según la OMS, ¿cuántos minutos diarios de ejercicio deben hacer los jóvenes?", options: ["10 minutos", "30 minutos", "Al menos 60 minutos", "5 horas"], answer: "C", order: 5 },
      { text: "La actividad física ayuda a la mente porque:", options: ["Cansa el cuerpo", "Libera endorfinas y reduce el estrés", "Hace que no pensemos", "Da hambre"], answer: "B", order: 6 },
      { text: "Un ejemplo de actividad física moderada es:", options: ["Ver televisión", "Caminar a paso rápido", "Dormir", "Escribir un mensaje"], answer: "B", order: 7 },
      { text: "¿Qué parte de la salud integral se refiere a la relación con los demás?", options: ["Física", "Mental", "Social", "Emocional"], answer: "C", order: 8 },
      { text: "El respeto a las reglas en el juego es:", options: ["Una pérdida de tiempo", "Un valor social de la Ed. Física", "Algo que no importa", "Solo para profesionales"], answer: "B", order: 9 },
      { text: "La Ed. Física es una disciplina:", options: ["Matemática", "Pedagógica que usa el movimiento", "Arquitectónica", "Solo de verano"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "¿La Educación Física es lo mismo que Deporte?", options: ["Sí", "No, el deporte es una parte, la Ed. Física educa integralmente", "Solo en secundaria", "No existe diferencia"], answer: "B", order: 1 },
      { text: "El desarrollo de la autoconfianza es un beneficio de tipo:", options: ["Físico", "Social", "Psicológico/Mental", "Nutricional"], answer: "C", order: 2 },
      { text: "Un factor de riesgo de la vida sedentaria es:", options: ["La buena salud", "Enfermedades cardiovasculares y obesidad", "Tener mucha fuerza", "Ser más rápido"], answer: "B", order: 3 },
      { text: "La 'Higiene de vida' implica:", options: ["Solo bañarse", "Bañarse, comer bien y descansar", "Solo hacer pesas", "Caminar descalzo"], answer: "B", order: 4 },
      { text: "¿Qué elemento es fundamental para una práctica segura?", options: ["La ropa de marca", "El calentamiento y la hidratación", "Gritar fuerte", "Comer mucho antes de correr"], answer: "B", order: 5 },
      { text: "En Educación Física, el 'juego limpio' significa:", options: ["Lavar la pelota", "Respetar rivales, reglas y jueces", "No jugar", "Engañar sin que se den cuenta"], answer: "B", order: 6 },
      { text: "La obesidad infantil se combate principalmente con:", options: ["Dulces", "Actividad física y dieta balanceada", "Mirar deportes", "Dormir 12 horas"], answer: "B", order: 7 },
      { text: "La recreación es:", options: ["Solo para niños", "Actividades libres que distraen y relajan", "Algo obligatorio", "Un castigo"], answer: "B", order: 8 },
      { text: "La Educación Física busca autonomía, esto es:", options: ["Que el profesor haga todo", "Que el alumno cuide su salud por sí mismo", "No ir a clase", "Hacer trampa"], answer: "B", order: 9 },
      { text: "Identificar nuestras emociones tras perder un juego es salud:", options: ["Física", "Mental/Emocional", "Social", "Vial"], answer: "B", order: 10 }
    ]
  },
  c2: {
    ex: [
      { text: "¿Qué es el calentamiento?", options: ["Sentarse a esperar", "Ejercicios previos para preparar el cuerpo", "Bañarse con agua caliente", "Comer picante"], answer: "B", order: 1 },
      { text: "Una fase del calentamiento consiste en mover las articulaciones. Se llama:", options: ["Carrera continua", "Movilidad articular", "Relajación", "Sueño profundo"], answer: "B", order: 2 },
      { text: "¿Qué sucede con las pulsaciones durante el calentamiento?", options: ["Bajan", "Se mantienen igual", "Aumentan progresivamente", "Se detienen"], answer: "C", order: 3 },
      { text: "¿Cuál es el beneficio principal de calentar?", options: ["Evitar lesiones y preparar el corazón", "Tener más hambre", "Poder dormir mejor", "Gastar zapatos"], answer: "A", order: 4 },
      { text: "Los estiramientos deben ser suaves al inicio. Se llaman estiramientos:", options: ["Estáticos", "Dinámicos", "Violentos", "De competición"], answer: "B", order: 5 },
      { text: "Un ejemplo de movilidad articular es:", options: ["Correr 1 km", "Rotar los tobillos", "Saltar la soga", "Hacer planchas"], answer: "B", order: 6 },
      { text: "¿Cuánto tiempo debe durar aproximadamente un calentamiento escolar?", options: ["1 minuto", "Entre 10 a 15 minutos", "60 minutos", "No debe haber"], answer: "B", order: 7 },
      { text: "Si vas a jugar fútbol, el calentamiento específico debe incluir:", options: ["Solo manos", "Toques con el balón y pases", "Leer un libro", "Caminar despacio"], answer: "B", order: 8 },
      { text: "El calentamiento 'general' sirve para:", options: ["Solo un músculo", "Todo el organismo", "Solo la cabeza", "Nada"], answer: "B", order: 9 },
      { text: "¿Qué le pasa a los músculos cuando calientan?", options: ["Se ponen rígidos", "Aumentan su temperatura y elasticidad", "Se rompen", "Duelen mucho"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "¿Por qué NO es recomendable calentar con estiramientos estáticos largos al inicio?", options: ["Porque aburre", "Porque el músculo frío puede lesionarse al estirarse demasiado", "Porque es muy divertido", "Porque da frío"], answer: "B", order: 1 },
      { text: "La activación cardiovascular busca:", options: ["Bajar la presión", "Llevar más sangre y oxígeno a los músculos", "Que el corazón se detenga", "Tener sueño"], answer: "B", order: 2 },
      { text: "El calentamiento psicológico ayuda a:", options: ["Olvidar todo", "Enfocarse y concentrarse en la actividad", "Dormir", "Estar triste"], answer: "B", order: 3 },
      { text: "En un día de mucho frío, el calentamiento debe ser:", options: ["Más corto", "Más largo e intenso", "Igual que siempre", "No se calienta"], answer: "B", order: 4 },
      { text: "Un signo de que el cuerpo ya calentó es:", options: ["Sentir frío", "Ligera sudoración y aumento de calor", "Piel pálida", "Ganas de comer"], answer: "B", order: 5 },
      { text: "¿Cuál es el orden correcto?", options: ["Trote - Estiramientos - Movilidad", "Movilidad - Activación - Especificidad", "Especificidad - Dormir - Jugar", "Jugar - Calentar - Comer"], answer: "B", order: 6 },
      { text: "Si no calientas, tienes mayor riesgo de:", options: ["Ser más rápido", "Sufrir un desgarro muscular", "Ganar el juego", "Tener hambre"], answer: "B", order: 7 },
      { text: "La 'parte principal' de una clase viene:", options: ["Antes del calentamiento", "Después del calentamiento", "En lugar del calentamiento", "En el recreo"], answer: "B", order: 8 },
      { text: "Mover el cuello en círculos suaves prepara la articulación:", options: ["Sacra", "Cervical", "Lumbar", "Dorsal"], answer: "B", order: 9 },
      { text: "El calentamiento aumenta la viscosidad del líquido sinovial. Esto:", options: ["Derrite el hueso", "Mejora el deslizamiento de la articulación", "Pone rígida la pierna", "Produce calambres"], answer: "B", order: 10 }
    ]
  },
  c3: {
    ex: [
      { text: "¿Qué es la Frecuencia Cardiaca (FC)?", options: ["El color de la sangre", "Número de latidos por minuto", "La velocidad al correr", "La altura de una persona"], answer: "B", order: 1 },
      { text: "¿Dónde es más común tomarse el pulso con la mano?", options: ["En la oreja", "En la muñeca (arteria radial)", "En la nariz", "En el pie"], answer: "B", order: 2 },
      { text: "Para medir las pulsaciones, debemos usar los dedos:", options: ["Pulgar", "Índice y Medio", "Meñique", "Anular"], answer: "B", order: 3 },
      { text: "¿Cuál es la FC en reposo normal de un joven sano?", options: ["200 lpm", "Entre 60 a 90 lpm", "10 lpm", "500 lpm"], answer: "B", order: 4 },
      { text: "La fórmula para calcular la FC Máxima teórica es:", options: ["Edad + 100", "220 - Edad", "220 + Peso", "Edad x 2"], answer: "B", order: 5 },
      { text: "Si haces ejercicio muy intenso, tus pulsaciones:", options: ["Bajan", "Se detienen", "Suben", "Se vuelven azules"], answer: "C", order: 6 },
      { text: "¿Qué sucede si superas tu FC Máxima por mucho tiempo?", options: ["Eres sobrehumano", "Es peligroso para tu corazón", "Mejoras más rápido", "No pasa nada"], answer: "B", order: 7 },
      { text: "Tomarse el pulso por 15 segundos y multiplicar por 4 nos da:", options: ["La edad", "Las pulsaciones por minuto", "La temperatura", "El peso"], answer: "B", order: 8 },
      { text: "Tener una FC baja en reposo (ej: 55 lpm) suele indicar:", options: ["Enfermedad grave", "Buen estado físico (corazón fuerte)", "Falta de sueño", "Hambre"], answer: "B", order: 9 },
      { text: "¿Qué favorece que las pulsaciones bajen rápido tras el ejercicio?", options: ["Un buen nivel de condición física", "Fumar", "Estar muy cansado", "No haber calentado"], answer: "A", order: 10 }
    ],
    exam: [
      { text: "La FC Basal se mide preferiblemente:", options: ["Después de almorzar", "Apenas despiertas, antes de levantarte", "Corriendo", "En clase de mates"], answer: "B", order: 1 },
      { text: "La zona aeróbica (de salud) está entre:", options: ["10-20% de FC Max", "50-80% de FC Max", "90-100% de FC Max", "0%"], answer: "B", order: 2 },
      { text: "Si un alumno de 15 años tiene 180 pulsaciones tras correr, está en una zona:", options: ["De reposo", "De alta intensidad", "De sueño", "Mortal"], answer: "B", order: 3 },
      { text: "¿Qué arteria se encuentra en el cuello?", options: ["Radial", "Carótida", "Femoral", "Aorta"], answer: "B", order: 4 },
      { text: "La bradicardia en deportistas es:", options: ["Una arritmia mala", "Frecuencia cardiaca baja normal por entrenamiento", "Dolor de pecho", "Fiebre"], answer: "B", order: 5 },
      { text: "Un corazón entrenado bombea:", options: ["Menos sangre en cada latido", "Más sangre con menos esfuerzo", "Solo agua", "Aire"], answer: "B", order: 6 },
      { text: "La taquicardia es:", options: ["Pulsaciones bajas", "Pulsaciones muy rápidas (más de 100 en reposo)", "Cansancio", "Hambre"], answer: "B", order: 7 },
      { text: "El pulso se siente por:", options: ["La contracción del corazón", "El aire en las venas", "Los nervios", "Los huesos"], answer: "A", order: 8 },
      { text: "Para mejorar la resistencia, debemos trabajar a una intensidad:", options: ["Muy baja", "Moderada-Vigorosa persistente", "Solo 1 minuto", "Sentados"], answer: "B", order: 9 },
      { text: "Sentir 'palpitaciones' fuertes tras un ejercicio es:", options: ["Señal de que el corazón trabaja duro", "Un superpoder", "Falta de luz", "Ganas de bailar"], answer: "A", order: 10 }
    ]
  },
  c4: {
    ex: [
      { text: "¿Qué músculos usamos principalmente al correr?", options: ["Tríceps", "Cuádriceps y Gemelos", "Músculos de la cara", "Ninguno"], answer: "B", order: 1 },
      { text: "¿Para qué sirve la columna vertebral?", options: ["Para nada", "Soporte del cuerpo y protección de la médula", "Para doblarse como chicle", "Para respirar"], answer: "B", order: 2 },
      { text: "Un esguince es una lesión de los:", options: ["Huesos", "Ligamentos", "Dientes", "Pelos"], answer: "B", order: 3 },
      { text: "¿Cómo debemos levantar una caja pesada?", options: ["Doblando la espalda", "Doblando las rodillas y manteniendo la espalda recta", "Con una mano", "Corriendo"], answer: "B", order: 4 },
      { text: "El músculo del pecho se llama:", options: ["Dorsal", "Pectoral", "Abdominal", "Bíceps"], answer: "B", order: 5 },
      { text: "El hueso más largo del cuerpo es el:", options: ["Radio", "Fémur", "Costilla", "Cráneo"], answer: "B", order: 6 },
      { text: "¿Qué es una contractura?", options: ["Un músculo relajado", "Un músculo que se queda 'tieso' o contraído permanentemente", "Un hueso roto", "Una herida"], answer: "B", order: 7 },
      { text: "La higiene postural previene dolores de:", options: ["Oídos", "Espalda y cuello", "Uñas", "Estómago"], answer: "B", order: 8 },
      { text: "Los tendones unen:", options: ["Hueso con hueso", "Músculo con hueso", "Piel con músculo", "Agua con sangre"], answer: "B", order: 9 },
      { text: "Sentir dolor tipo 'pinchazo' súbito puede ser:", options: ["Cansancio hormal", "Un desgarro muscular", "Hambre", "Frío"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "¿Qué sistema nos permite el movimiento?", options: ["Sistema digestivo", "Sistema Locomotor (Huesos y Músculos)", "Sistema respiratorio", "Ninguno"], answer: "B", order: 1 },
      { text: "La deshidratación puede causar:", options: ["Más fuerza", "Calambres musculares", "Mejor vista", "Pelo brillante"], answer: "B", order: 2 },
      { text: "El músculo antagonista al Bíceps en el brazo es el:", options: ["Deltoides", "Tríceps", "Abdominal", "Glúteo"], answer: "B", order: 3 },
      { text: "¿Qué significa R.I.C.E. ante una lesión?", options: ["Arroz en inglés", "Reposo, Hielo, Compresión, Elevación", "Correr, Insistir, Cantar, Estirar", "Ninguna"], answer: "B", order: 4 },
      { text: "La escoliosis es una desviación de:", options: ["El tobillo", "La columna vertebral", "El tabique nasal", "Los dedos"], answer: "B", order: 5 },
      { text: "Las agujetas se quitan con:", options: ["Más azúcar", "Ejercicio suave y tiempo", "No moviéndose nunca más", "Comiendo mucho"], answer: "B", order: 6 },
      { text: "Un ejercicio 'isométrico' es aquel donde:", options: ["Te mueves mucho", "El músculo trabaja sin movimiento (ej: la plancha)", "Saltas", "Duermes"], answer: "B", order: 7 },
      { text: "El core o núcleo del cuerpo incluye:", options: ["Solo piernas", "Abdominales y zona lumbar", "Solo brazos", "La cabeza"], answer: "B", order: 8 },
      { text: "¿Qué mineral es vital para los huesos fuertes?", options: ["Hierro", "Calcio", "Oro", "Plata"], answer: "B", order: 9 },
      { text: "El calentamiento evita lesiones porque:", options: ["Hace que no te muevas", "Prepara los tejidos para el estiramiento y carga", "Cambia el color de la piel", "Da suerte"], answer: "B", order: 10 }
    ]
  },
  c5: {
    ex: [
      { text: "¿Cuál es la capacidad de realizar un movimiento rápido?", options: ["Resistencia", "Velocidad", "Fuerza", "Flexibilidad"], answer: "B", order: 1 },
      { text: "Levantar una mochila pesada requiere principalmente:", options: ["Velocidad", "Fuerza", "Ritmo", "Equilibrio"], answer: "B", order: 2 },
      { text: "Correr durante 30 minutos sin parar entrena la:", options: ["Velocidad", "Resistencia", "Fuerza", "Gritadera"], answer: "B", order: 3 },
      { text: "Poder tocarse las puntas de los pies sin doblar rodillas es:", options: ["Fuerza", "Flexibilidad", "Velocidad", "Suerte"], answer: "B", order: 4 },
      { text: "¿Cuál capacidad se pierde más rápido si no se entrena?", options: ["Fuerza", "Flexibilidad", "Resistencia", "No se pierde"], answer: "B", order: 5 },
      { text: "Un maratonista destaca en:", options: ["Fuerza", "Resistencia", "Velocidad", "Lanzamiento"], answer: "B", order: 6 },
      { text: "Un levantador de pesas destaca en:", options: ["Flexibilidad", "Fuerza", "Resistencia", "Velocidad"], answer: "B", order: 7 },
      { text: "La elasticidad muscular es parte de la:", options: ["Fuerza", "Flexibilidad", "Resistencia", "Potencia"], answer: "B", order: 8 },
      { text: "Hacer piques cortos de 20 metros entrena la:", options: ["Resistencia larga", "Velocidad", "Fuerza", "Paciencia"], answer: "B", order: 9 },
      { text: "¿Qué capacidad nos permite mantener un esfuerzo?", options: ["Velocidad", "Resistencia", "Fuerza", "Suerte"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "La capacidad coordinativa que permite mantener el cuerpo en posición es:", options: ["Fuerza", "Equilibrio", "Velocidad", "Resistencia"], answer: "B", order: 1 },
      { text: "Un entrenamiento en circuito sirve para:", options: ["Aburrirse", "Trabajar varias capacidades en una sesión", "No cansarse", "Aprender a dibujar"], answer: "B", order: 2 },
      { text: "La 'Potencia' es la mezcla de:", options: ["Resistencia y Flexibilidad", "Fuerza y Velocidad", "Fuerza y Altura", "Sueño y Hambre"], answer: "B", order: 3 },
      { text: "¿Cuál no es una capacidad física básica?", options: ["Fuerza", "Inteligencia", "Resistencia", "Velocidad"], answer: "B", order: 4 },
      { text: "La flexibilidad depende de la movilidad articular y de:", options: ["El color de piel", "La elasticidad muscular", "El peso", "La altura"], answer: "B", order: 5 },
      { text: "La resistencia anaeróbica se da en esfuerzos:", options: ["Muy largos y suaves", "Cortos y muy intensos", "Mientras duermes", "Sentado"], answer: "B", order: 6 },
      { text: "Para mejorar la fuerza en adolescentes se recomienda:", options: ["Pesas de 100kg", "Ejercicios con el propio peso corporal (autocargas)", "No hacer nada", "Solo comer"], answer: "B", order: 7 },
      { text: "La agilidad es la capacidad de:", options: ["Ser fuerte", "Cambiar de dirección rápidamente", "Correr recto", "Dormir parado"], answer: "B", order: 8 },
      { text: "El test de Cooper mide la:", options: ["Fuerza", "Resistencia aeróbica", "Flexibilidad", "Velocidad"], answer: "B", order: 9 },
      { text: "Las capacidades físicas:", options: ["Son mágicas", "Se pueden mejorar con entrenamiento constante", "No cambian nunca", "Solo son para atletas"], answer: "B", order: 10 }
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
    console.log('🚀 Iniciando Carga de Educación Física Semana 1: FUNDAMENTOS...');
    
    await updateLesson(client, 1, 1, THEORIES.c1, 'Clase 1: Más que Deporte: Salud Integral y Educación Física', QUESTIONS.c1);
    await updateLesson(client, 1, 2, THEORIES.c2, 'Clase 2: El Ritual de Inicio: El Calentamiento Científico', QUESTIONS.c2);
    await updateLesson(client, 1, 3, THEORIES.c3, 'Clase 3: Escucha a tu Corazón: Control de la Frecuencia Cardiaca', QUESTIONS.c3);
    await updateLesson(client, 1, 4, THEORIES.c4, 'Clase 4: El Templo del Movimiento: Anatomía y Prevención', QUESTIONS.c4);
    await updateLesson(client, 1, 5, THEORIES.c5, 'Clase 5: Los Cuatro Pilares: Capacidades Físicas Básicas', QUESTIONS.c5);

    console.log('✅ EDUCACIÓN FÍSICA SEMANA 1 COMPLETADA CON ÉXITO.');
  } catch (err) {
    console.error('❌ Error general durante el proceso:', err.message);
  } finally {
    client.release();
    await pool.end();
  }
}

populate();
