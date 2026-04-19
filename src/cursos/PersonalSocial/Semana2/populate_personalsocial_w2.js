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
        <h2 style="color: #0ea5e9; font-size: 2.25rem; margin-bottom: 1.5rem; border-bottom: 4px solid #bae6fd; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">🏠</span> Clase 1: La Familia: Nuestra Primera Escuela
        </h2>
        
        <p style="font-size: 1.2rem; margin-bottom: 2rem; color: #475569;">
            La familia es el núcleo fundamental de la sociedad. Es donde aprendemos nuestros primeros valores, el lenguaje y cómo relacionarnos con el mundo.
        </p>

        <div style="background: #f0f9ff; border-radius: 24px; padding: 2.5rem; margin-bottom: 3rem; border: 1px solid #bae6fd;">
            <h3 style="color: #0369a1; margin-top: 0; font-size: 1.6rem;">Funciones de la Familia</h3>
            <ul style="list-style: none; padding: 0; display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem;">
                <li style="background: white; padding: 1.2rem; border-radius: 12px; box-shadow: 0 2px 4px rgba(0,0,0,0.05);"><strong>Educativa:</strong> Transmisión de valores y hábitos.</li>
                <li style="background: white; padding: 1.2rem; border-radius: 12px; box-shadow: 0 2px 4px rgba(0,0,0,0.05);"><strong>Económica:</strong> Satisfacción de necesidades básicas (comida, techo).</li>
                <li style="background: white; padding: 1.2rem; border-radius: 12px; box-shadow: 0 2px 4px rgba(0,0,0,0.05);"><strong>Afectiva:</strong> Brindar amor, seguridad y soporte emocional.</li>
                <li style="background: white; padding: 1.2rem; border-radius: 12px; box-shadow: 0 2px 4px rgba(0,0,0,0.05);"><strong>Socializadora:</strong> Preparar a los hijos para vivir en sociedad.</li>
            </ul>
        </div>

        <h3 style="color: #0c4a6e; font-size: 1.75rem;">Tipos de Familia</h3>
        <p>Hoy en día reconocemos que no existe un solo modelo de familia, sino diversos tipos:</p>
        <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 1rem; margin-bottom: 3rem;">
            <div style="background: #fafafa; border: 1px solid #e5e5e5; padding: 1.5rem; border-radius: 16px;">
                <h4 style="color: #0284c7; margin-top: 0;">Nuclear</h4>
                <p style="font-size: 0.85rem;">Papá, mamá e hijos.</p>
            </div>
            <div style="background: #fafafa; border: 1px solid #e5e5e5; padding: 1.5rem; border-radius: 16px;">
                <h4 style="color: #0284c7; margin-top: 0;">Extensa</h4>
                <p style="font-size: 0.85rem;">Padres, hijos, abuelos, tíos o primos viviendo juntos.</p>
            </div>
            <div style="background: #fafafa; border: 1px solid #e5e5e5; padding: 1.5rem; border-radius: 16px;">
                <h4 style="color: #0284c7; margin-top: 0;">Monoparental</h4>
                <p style="font-size: 0.85rem;">Un solo progenitor (mamá o papá) e hijos.</p>
            </div>
        </div>

        <div style="background: #1e293b; color: white; border-radius: 20px; padding: 2.5rem; margin-bottom: 3rem;">
            <h3 style="color: #38bdf8; margin-top: 0;">💡 Sabías que...</h3>
            <p>Independientemente del tipo de familia, lo más importante es el <strong>vínculo de amor y respeto</strong> que une a sus miembros. Una familia sana es aquella que permite el desarrollo integral de cada uno.</p>
        </div>
    </div>
  `,
  c2: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #334155; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #8b5cf6; font-size: 2.25rem; margin-bottom: 1.5rem; border-bottom: 4px solid #ddd6fe; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">🤝</span> Clase 2: Convivencia y Participación Ciudadana
        </h2>
        
        <p style="font-size: 1.2rem; margin-bottom: 2rem; color: #475569;">
            Convivir no es solo "vivir cerca", es construir puentes de respeto y diálogo con los demás. La ciudadanía se ejerce todos los días.
        </p>

        <div style="background: #f5f3ff; border-radius: 24px; padding: 2.5rem; margin-bottom: 3rem; border: 1px solid #ddd6fe;">
            <h3 style="color: #5b21b6; margin-top: 0; font-size: 1.6rem;">¿Qué es la Convivencia Democrática?</h3>
            <p>Es la capacidad de vivir con personas de diferentes ideas, gustos y orígenes, respetando sus derechos y cumpliendo nuestros deberes. Se basa en:</p>
            <ul style="margin-top: 1rem;">
                <li><strong>El Diálogo:</strong> Escuchar antes de hablar.</li>
                <li><strong>La Tolerancia:</strong> Respetar la diversidad.</li>
                <li><strong>La Solidaridad:</strong> Ayudar a quien lo necesita.</li>
            </ul>
        </div>

        <h3 style="color: #2e1065; font-size: 1.75rem;">Participación Ciudadana</h3>
        <p>No tienes que ser adulto para ser ciudadano. Los niños y adolescentes participan cuando:</p>
        <div style="display: flex; gap: 1.5rem; margin-bottom: 3rem; flex-wrap: wrap;">
            <div style="flex: 1; min-width: 200px; background: white; border: 2px solid #a78bfa; padding: 1.5rem; border-radius: 16px; text-align: center;">
                <h4 style="margin: 0; color: #7c3aed;">En el Colegio</h4>
                <p style="font-size: 0.9rem;">Eligiendo al Municipio Escolar o planteando propuestas en clase.</p>
            </div>
            <div style="flex: 1; min-width: 200px; background: white; border: 2px solid #a78bfa; padding: 1.5rem; border-radius: 16px; text-align: center;">
                <h4 style="margin: 0; color: #7c3aed;">En la Comunidad</h4>
                <p style="font-size: 0.9rem;">Cuidando los parques y participando en campañas de reciclaje.</p>
            </div>
        </div>

        <div style="background: #111827; color: white; border-radius: 20px; padding: 2.5rem; margin-bottom: 3rem;">
            <h4 style="color: #a78bfa; margin-top: 0;">⚠️ El Bien Común</h4>
            <p>Es el conjunto de condiciones que permiten a todos los miembros de una comunidad alcanzar su bienestar. Cuidar lo que es de todos (el agua, la calle, la escuela) es el corazón de la ciudadanía.</p>
        </div>
    </div>
  `,
  c3: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #334155; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #f59e0b; font-size: 2.25rem; margin-bottom: 1.5rem; border-bottom: 4px solid #fde68a; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">⚖️</span> Clase 3: Resolución de Conflictos
        </h2>
        
        <p style="font-size: 1.2rem; margin-bottom: 2rem; color: #475569;">
            El conflicto es natural en la convivencia humana. El problema no es que exista el conflicto, sino cómo lo resolvemos. ¿Usaremos la fuerza o la palabra?
        </p>

        <div style="background: #fffbeb; border-radius: 24px; padding: 2.5rem; margin-bottom: 3rem; border: 1px solid #fde68a;">
            <h3 style="color: #92400e; margin-top: 0; font-size: 1.6rem;">Formas de abordar un conflicto</h3>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; margin-top: 1rem;">
                <div style="background: white; padding: 1.5rem; border-radius: 16px; border-left: 6px solid #ef4444;">
                    <h4 style="color: #b91c1c; margin: 0 0 0.5rem 0;">Violencia</h4>
                    <p style="font-size: 0.95rem; margin: 0;">Imponer mi voluntad por la fuerza. Genera resentimiento y no soluciona el fondo.</p>
                </div>
                <div style="background: white; padding: 1.5rem; border-radius: 16px; border-left: 6px solid #10b981;">
                    <h4 style="color: #059669; margin: 0 0 0.5rem 0;">Negociación</h4>
                    <p style="font-size: 0.95rem; margin: 0;">Las partes dialogan directamente para llegar a un acuerdo mutuo.</p>
                </div>
            </div>
        </div>

        <h3 style="color: #78350f; font-size: 1.75rem;">La Mediación: El Tercero que Ayuda</h3>
        <p>Cuando dos partes no logran ponerse de acuerdo, interviene un <strong>mediador</strong>. Este no decide quién tiene la razón, sino que ayuda a que ambos se escuchen y encuentren una solución.</p>
        
        <div style="background: #fafaf9; border: 1px solid #e7e5e4; border-radius: 20px; padding: 2.5rem; margin-bottom: 3rem;">
            <h4 style="color: #44403c; margin-top: 0;">Pasos para una Mediación Exitosa:</h4>
            <ol>
                <li>Preparar el espacio (tranquilo y neutro).</li>
                <li>Presentar las reglas (respeto, no insultar).</li>
                <li>Escuchar las dos versiones (¿Qué pasó?).</li>
                <li>Identificar los sentimientos e intereses.</li>
                <li>Lluvia de ideas para la solución.</li>
                <li>Acuerdo final.</li>
            </ol>
        </div>
    </div>
  `,
  c4: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #334155; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #ef4444; font-size: 2.25rem; margin-bottom: 1.5rem; border-bottom: 4px solid #fecaca; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">🛑</span> Clase 4: Prevención de la Violencia
        </h2>
        
        <p style="font-size: 1.2rem; margin-bottom: 2rem; color: #475569;">
            La violencia nunca es la respuesta. Aprender a identificarla es el primer paso para erradicarla de nuestra escuela y entorno digital.
        </p>

        <div style="background: #fef2f2; border-radius: 24px; padding: 2.5rem; margin-bottom: 3rem; border: 1px solid #fecaca;">
            <h3 style="color: #991b1b; margin-top: 0; font-size: 1.6rem;">¿Qué es el Bullying?</h3>
            <p>Es el acoso escolar sistemático. Se diferencia de una pelea común porque:</p>
            <ul>
                <li>Es <strong>intencional</strong> (se busca dañar).</li>
                <li>Es <strong>persistente</strong> (se repite en el tiempo).</li>
                <li>Hay <strong>desequilibrio de poder</strong> (la víctima se siente indefensa).</li>
            </ul>
        </div>

        <h3 style="color: #7f1d1d; font-size: 1.75rem;">Cyberbullying: El Acoso en las Redes</h3>
        <p>Ocurre a través de dispositivos digitales. Es peligroso porque no tiene fronteras: puede ocurrir las 24 horas del día. Recomendaciones:</p>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; margin-bottom: 3rem;">
            <div style="background: #111827; color: white; padding: 1.5rem; border-radius: 16px;">
                <h4 style="color: #f87171; margin-top: 0;">No contestar</h4>
                <p style="font-size: 0.9rem;">No entres en el juego del agresor. Bloquea y reporta.</p>
            </div>
            <div style="background: #111827; color: white; padding: 1.5rem; border-radius: 16px;">
                <h4 style="color: #f87171; margin-top: 0;">Pide Ayuda</h4>
                <p style="font-size: 0.9rem;">Guarda capturas de pantalla como evidencia y avisa a un adulto.</p>
            </div>
        </div>

        <div style="padding: 2rem; background: #fee2e2; border-radius: 16px; border: 1px solid #f87171;">
            <h4 style="color: #b91c1c; margin-top: 0;">¡Sé un Espectador Activo!</h4>
            <p style="margin-bottom: 0;">La mayoría del bullying se detiene cuando los compañeros (espectadores) dicen: "¡Basta, eso no está bien!". No seas cómplice con tu silencio.</p>
        </div>
    </div>
  `,
  c5: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #334155; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #10b981; font-size: 2.25rem; margin-bottom: 1.5rem; border-bottom: 4px solid #a7f3d0; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">🇵🇪</span> Clase 5: Diversidad Cultural en el Perú
        </h2>
        
        <p style="font-size: 1.2rem; margin-bottom: 2rem; color: #475569;">
            El Perú es un país "de todas las sangres". Nuestra mayor riqueza no es el oro, sino la mezcla de culturas, lenguas y tradiciones que nos hacen únicos.
        </p>

        <div style="background: #ecfdf5; border-radius: 24px; padding: 2.5rem; margin-bottom: 3rem; border: 1px solid #a7f3d0;">
            <h3 style="color: #065f46; margin-top: 0; font-size: 1.6rem;">¿Qué es la Interculturalidad?</h3>
            <p>No es solo que diferentes culturas vivan en el mismo lugar, sino que <strong>interactúen con respeto</strong>, aprendiendo las unas de las otras. En el Perú tenemos:</p>
            <ul>
                <li>48 lenguas originarias (Quechua, Aimara, Asháninka, etc.).</li>
                <li>Diversidad gastronómica mundial.</li>
                <li>Festividades milenarias en Costa, Sierra y Selva.</li>
            </ul>
        </div>

        <h3 style="color: #064e3b; font-size: 1.75rem;">Lucha contra el Racismo y la Discriminación</h3>
        <p>La discriminación es un trato diferenciado y excluyente que vulnera los derechos de las personas. Combatirla es un deber ciudadano:</p>
        <div style="background: #1e293b; color: white; border-radius: 20px; padding: 2rem; margin-bottom: 3rem;">
            <p style="margin: 0;">"Nadie nace odiando a otra persona por el color de su piel, su origen o su religión. La gente aprende a odiar, y si pueden aprender a odiar, también pueden aprender a amar". — Nelson Mandela.</p>
        </div>

        <div style="border: 2px dashed #10b981; border-radius: 16px; padding: 2rem; background: #f0fdf4;">
            <h4 style="color: #065f46; margin-top: 0;">💡 Acción Intercultural:</h4>
            <p style="margin-bottom: 0;">Aprende unas palabras en quechua o awajún, prueba un plato típico de una región distinta a la tuya, o escucha la música tradicional de nuestros pueblos amazónicos. ¡Conocer es amar!</p>
        </div>
    </div>
  `
};

const QUESTIONS = {
  c1: {
    ex: [
      { text: "¿Cuál es el núcleo fundamental de la sociedad?", options: ["El Gobierno", "La Familia", "La Empresa", "El Club"], answer: "B", order: 1 },
      { text: "¿Qué función cumple la familia al dar amor y seguridad?", options: ["Función Económica", "Función Afectiva", "Función Educativa", "Función Política"], answer: "B", order: 2 },
      { text: "Una familia formada por abuelos, padres, hijos y tíos se llama:", options: ["Nuclear", "Extensa", "Monoparental", "Adoptiva"], answer: "B", order: 3 },
      { text: "La familia monoparental es aquella donde:", options: ["Viven solo los abuelos", "Hay un solo progenitor e hijos", "Viven muchos amigos", "No hay hijos"], answer: "B", order: 4 },
      { text: "¿Qué se transmite principalmente en la función educativa de la familia?", options: ["Dinero", "Valores y normas de comportamiento", "Ropa", "Juguetes"], answer: "B", order: 5 },
      { text: "La familia nuclear está compuesta por:", options: ["Tíos y primos", "Padres e hijos", "Amigos del barrio", "Vecinos"], answer: "B", order: 6 },
      { text: "Satisfacer las necesidades de techo y comida es la función:", options: ["Recreativa", "Económica", "Afectiva", "Religiosa"], answer: "B", order: 7 },
      { text: "¿Qué es lo más importante en cualquier tipo de familia?", options: ["Tener mucho dinero", "El vínculo de amor y respeto", "Tener una casa grande", "Ser famosos"], answer: "B", order: 8 },
      { text: "La familia nos prepara para vivir en sociedad. Esta es la función:", options: ["Socializadora", "Biopsicológica", "Económica", "Legal"], answer: "A", order: 9 },
      { text: "Una familia democrática se caracteriza por:", options: ["Que solo manda el padre", "El diálogo y la participación de todos", "No tener reglas", "Que los niños no hablan"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "Si un niño vive solo con su mamá, su familia es:", options: ["Extensa", "Monoparental", "Ensamblada", "Nuclear"], answer: "B", order: 1 },
      { text: "La función afectiva es vital para el desarrollo:", options: ["Físico", "Emocional y de la personalidad", "Económico", "Político"], answer: "B", order: 2 },
      { text: "¿Qué tipo de familia incluye a parientes de varias generaciones?", options: ["Nuclear", "Extensa", "Rígida", "Pequeña"], answer: "B", order: 3 },
      { text: "Los deberes de los hijos en la familia incluyen:", options: ["No hacer nada", "Ayudar en las tareas del hogar según su edad", "Salir sin permiso", "Gritar"], answer: "B", order: 4 },
      { text: "Un derecho de los niños en la familia es:", options: ["Hacer lo que quieran", "Recibir protección y afecto", "Trabajar todo el día", "No ir al colegio"], answer: "B", order: 5 },
      { text: "La constitución peruana protege a la:", options: ["Familia", "Solo a los adultos", "Solo a las mascotas", "Empresa"], answer: "A", order: 6 },
      { text: "Una familia 'ensamblada' es aquella donde:", options: ["Viven robots", "Padres con hijos de relaciones previas forman una nueva familia", "Viven solo hermanos", "No hay padres"], answer: "B", order: 7 },
      { text: "La comunicación asertiva en la familia ayuda a:", options: ["Tener más peleas", "Evitar y resolver conflictos", "Que nadie hable", "Comprar más cosas"], answer: "B", order: 8 },
      { text: "El respeto mutuo es la base de una familia:", options: ["Autoritaria", "Funcional y sana", "Triste", "Lejana"], answer: "B", order: 9 },
      { text: "Asignar responsabilidades en casa fomenta la:", options: ["Pereza", "Disciplina y autonomía", "Tristeza", "Injusticia"], answer: "B", order: 10 }
    ]
  },
  c2: {
    ex: [
      { text: "¿Qué es la convivencia activa?", options: ["Vivir solo", "Relacionarse con otros con respeto y diálogo", "Pelear siempre", "Ignorar a los vecinos"], answer: "B", order: 1 },
      { text: "Un valor clave para la convivencia es la:", options: ["Indiferencia", "Tolerancia", "Venganza", "Envidia"], answer: "B", order: 2 },
      { text: "¿Cómo se llama el conjunto de beneficios para todos en una comunidad?", options: ["Bien Personal", "Bien Común", "Bien Económico", "Bien Escaso"], answer: "B", order: 3 },
      { text: "La ciudadanía se ejerce cuando:", options: ["Hacemos lo que queremos", "Cumplimos deberes y exigimos derechos", "Solo cuando votamos", "Nunca"], answer: "B", order: 4 },
      { text: "¿Qué institución representa a los estudiantes en el colegio?", options: ["La Policía", "El Municipio Escolar", "El Club de Fans", "El Banco"], answer: "B", order: 5 },
      { text: "Participar en el cuidado del medio ambiente es un acto de:", options: ["Maldad", "Ciudadanía responsable", "Ocio", "Aburrimiento"], answer: "B", order: 6 },
      { text: "Las normas de convivencia sirven para:", options: ["Molestar a los alumnos", "Organizar y armonizar la vida en grupo", "Poblar el colegio", "Castigar siempre"], answer: "B", order: 7 },
      { text: "El diálogo es la herramienta principal para:", options: ["Ganar siempre", "El entendimiento y la paz", "Engañar", "Hablar solo"], answer: "B", order: 8 },
      { text: "Cuidar los parques y espacios públicos es responsabilidad de:", options: ["Solo el alcalde", "Todos los ciudadanos", "Nadie", "Los turistas"], answer: "B", order: 9 },
      { text: "La democracia es un sistema basado en la:", options: ["Fuerza", "Participación y respeto a la ley", "Pereza", "Suerte"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "El respeto a la diversidad cultural es base de la convivencia:", options: ["Autoritaria", "Democrática", "Excluyente", "Triste"], answer: "B", order: 1 },
      { text: "Un deber de todo ciudadano peruano es:", options: ["No estudiar", "Respetar la Constitución y las leyes", "Pelear en la calle", "No pagar nada"], answer: "B", order: 2 },
      { text: "La ONPE se encarga de organizar las:", options: ["Fiestas", "Elecciones", "Clases", "Vacaciones"], answer: "B", order: 3 },
      { text: "La participación ciudadana permite:", options: ["Que solo unos pocos manden", "Influir en las decisiones que nos afectan a todos", "No hacer nada", "Solo criticar"], answer: "B", order: 4 },
      { text: "Ser un buen vecino implica:", options: ["Hacer ruidos molestos", "Respetar las normas de convivencia local", "Tirar basura fuera", "No saludar"], answer: "B", order: 5 },
      { text: "Los derechos humanos son para:", options: ["Solo adultos", "Todas las personas sin distinción", "Solo ciudadanos peruanos", "Solo ricos"], answer: "B", order: 6 },
      { text: "La ley máxima de nuestro país es la:", options: ["Guía telefónica", "Constitución Política", "Agenda escolar", "Ley de la selva"], answer: "B", order: 7 },
      { text: "Votar con conciencia es un derecho y un:", options: ["Gasto", "Deber ciudadano", "Problema", "Favor"], answer: "B", order: 8 },
      { text: "La solidaridad se manifiesta cuando:", options: ["Ignoramos problemas ajenos", "Colaboramos con causas de ayuda común", "Pensamos solo en nosotros", "Pedimos dinero siempre"], answer: "B", order: 9 },
      { text: "Un obstáculo para la convivencia es el:", options: ["Diálogo", "Prejuicio y la discriminación", "Respeto", "Juego"], answer: "B", order: 10 }
    ]
  },
  c3: {
    ex: [
      { text: "¿Qué es un conflicto?", options: ["Una pelea física siempre", "Una situación donde chocan intereses o ideas", "Un error matemático", "Un juego"], answer: "B", order: 1 },
      { text: "¿Qué se busca en la negociación?", options: ["Que uno gane todo", "Un acuerdo que beneficie a ambas partes", "Pelear más", "Rendirse"], answer: "B", order: 2 },
      { text: "El mediador es una persona que:", options: ["Dice quién ganó", "Ayuda a las partes a encontrar una solución", "Pelea con ambos", "No hace nada"], answer: "B", order: 3 },
      { text: "Un elemento clave para resolver conflictos es la:", options: ["Gritadera", "Escucha Activa", "Indiferencia", "Fuerza"], answer: "B", order: 4 },
      { text: "¿Cuál es la primera regla en una resolución de conflictos?", options: ["Golpear primero", "Mantener la calma y no insultar", "Irse corriendo", "Culpar al otro"], answer: "B", order: 5 },
      { text: "La palabra 'Conciliación' significa:", options: ["Pelear más", "Llegar a un acuerdo formal", "Dormir", "Comer juntos"], answer: "B", order: 6 },
      { text: "Los conflictos mal resueltos suelen generar:", options: ["Más paz", "Resentimiento y violencia", "Amistad", "Premios"], answer: "B", order: 7 },
      { text: "Identificar los intereses significa saber:", options: ["Cuánto dinero hay", "Qué es lo que realmente quiere cada persona", "Quién es el más fuerte", "Dónde está el juguete"], answer: "B", order: 8 },
      { text: "Para negociar bien debemos ser:", options: ["Mentirosos", "Empáticos y creativos", "Egoístas", "Mudos"], answer: "B", order: 9 },
      { text: "Un conflicto bien resuelto es una oportunidad de:", options: ["Ganar siempre", "Crecimiento y mejores relaciones", "Humillar al otro", "Pérdida de tiempo"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "¿Cuál de estos NO es un método alternativo de resolución de conflictos?", options: ["Mediación", "Negociación", "Guerra", "Conciliación"], answer: "C", order: 1 },
      { text: "En la mediación, el acuerdo debe ser:", options: ["Obligatorio por el mediador", "Voluntario entre las partes", "Escrito con sangre", "Indiferente"], answer: "B", order: 2 },
      { text: "Ser empático en un conflicto permite:", options: ["Engañar al otro", "Entender la perspectiva de la otra persona", "Ganar la pelea", "No sentir nada"], answer: "B", order: 3 },
      { text: "Un obstáculo para la negociación es:", options: ["El respeto", "La actitud cerrada (Yo tengo la razón)", "La paciencia", "El tiempo"], answer: "B", order: 4 },
      { text: "La violencia es:", options: ["Una forma rápida de solución", "Una vulneración de derechos y dignidad", "Necesaria a veces", "Divertida"], answer: "B", order: 5 },
      { text: "Los conflictos son:", options: ["Siempre malos", "Parte natural de la convivencia humana", "Errores de programación", "Solo para adultos"], answer: "B", order: 6 },
      { text: "Para evitar que un conflicto escale, es bueno:", options: ["Echarle leña al fuego", "Usar el 'tiempo fuera' para calmarse", "Gritar más fuerte", "Llamar a más gente para pelear"], answer: "B", order: 7 },
      { text: "Un acuerdo 'Ganar-Ganar' significa que:", options: ["Nadie queda conforme", "Ambas partes sienten que ganaron algo", "Solo uno se lleva todo", "Es un empate aburrido"], answer: "B", order: 8 },
      { text: "El mediador debe ser:", options: ["Amigo de uno de ellos", "Neutral e imparcial", "Un juez muy severo", "Alguien que hable mucho"], answer: "B", order: 9 },
      { text: "La comunicación no verbal (gestos) en un conflicto puede:", options: ["Ayudar o empeorar la situación", "No importa", "Ser solo para sordos", "Ser invisible"], answer: "A", order: 10 }
    ]
  },
  c4: {
    ex: [
      { text: "¿Qué caracteriza al bullying?", options: ["Una pelea de un día", "Acoso intencional y repetitivo", "Un juego brusco aceptado por todos", "Hablar bajito"], answer: "B", order: 1 },
      { text: "El cyberbullying ocurre a través de:", options: ["Libros", "Medios digitales (redes sociales, WhatsApp)", "Señales de humo", "El patio"], answer: "B", order: 2 },
      { text: "Un espectador activo en un caso de bullying es quien:", options: ["Se ríe del acosado", "Denuncia el hecho o apoya a la víctima", "No hace nada", "Graba con su celular"], answer: "B", order: 3 },
      { text: "El acoso sistemático daña principalmente la:", options: ["Ropa", "Salud emocional y autoestima de la víctima", "Nota de matemática", "Velocidad al correr"], answer: "B", order: 4 },
      { text: "¿Qué debes hacer si ves que alguien sufre violencia?", options: ["Unirte al agresor", "Avisar a un adulto de confianza inmediatamente", "Ignorarlo para no tener problemas", "Reírte"], answer: "B", order: 5 },
      { text: "Un síntoma de bullying puede ser:", options: ["Sacar mejores notas", "Miedo de ir al colegio o cambios bruscos de humor", "Comer más sano", "Estar muy feliz"], answer: "B", order: 6 },
      { text: "La violencia física incluye:", options: ["Palabras feas", "Golpes, empujones o daños a la propiedad", "Miradas pesadas", "Silencios"], answer: "B", order: 7 },
      { text: "Llamar por apodos ofensivos es violencia:", options: ["Física", "Verbal/Psicológica", "Económica", "Inexistente"], answer: "B", order: 8 },
      { text: "El agresor suele actuar porque:", options: ["Es muy valiente", "Busca poder o tiene sus propios problemas mal manejados", "Es un superheroe", "Se lo pidieron"], answer: "B", order: 9 },
      { text: "¿Para qué sirven plataformas como 'SíseVe' en el Perú?", options: ["Para jugar", "Para reportar casos de violencia escolar", "Para comprar libros", "Para ver películas"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "El desequilibrio de poder en el bullying significa:", options: ["Que uno tiene pilas y el otro no", "Que la víctima está en desventaja y no puede defenderse sola", "Que hay mucha luz", "Que uno es más alto"], answer: "B", order: 1 },
      { text: "Ignorar intencionalmente a alguien del grupo es:", options: ["Un favor", "Exclusión social (tipo de violencia)", "Algo normal", "Educación"], answer: "B", order: 2 },
      { text: "El respeto es el antídoto contra la:", options: ["Amistad", "Violencia", "Higiene", "Sabiduría"], answer: "B", order: 3 },
      { text: "Si sufres de acoso por internet, lo primero es:", options: ["Insultar también", "Bloquear, reportar y pedir ayuda", "Borrar todo y no decir nada", "Llorar a solas"], answer: "B", order: 4 },
      { text: "La violencia psicológica deja heridas:", options: ["Invisibles pero profundas", "Que sanan en un día", "En la piel", "Que no importan"], answer: "A", order: 5 },
      { text: "Los colegios deben ser espacios:", options: ["De pelea", "Seguros y libres de violencia", "Solo para adultos", "De aburrimiento"], answer: "B", order: 6 },
      { text: "¿Por qué el silencio ayuda al agresor?", options: ["Porque se concentra mejor", "Porque siente que nadie lo detendrá", "Porque hay paz", "Porque es educado"], answer: "B", order: 7 },
      { text: "Promover la cultura de paz implica:", options: ["No hacer nada", "Practicar el respeto y la tolerancia a diario", "Pelear por la paz", "Estar siempre dormido"], answer: "B", order: 8 },
      { text: "Nadie tiene derecho a:", options: ["Estudiar", "Vulnerar tu integridad física o emocional", "Ser feliz", "Tener nombre"], answer: "B", order: 9 },
      { text: "Un testigo que se ríe de una agresión se llama:", options: ["Aliado", "Cómplice", "Héroe", "Justiciero"], answer: "B", order: 10 }
    ]
  },
  c5: {
    ex: [
      { text: "¿Qué significa que el Perú sea un país pluricultural?", options: ["Que no tiene cultura", "Que conviven diversas culturas en su territorio", "Que solo hay una cultura", "Que tiene muchas tiendas"], answer: "B", order: 1 },
      { text: "¿Cuántas lenguas originarias existen en el Perú aproximadamente?", options: ["Solo 2", "48", "1000", "Ninguna"], answer: "B", order: 2 },
      { text: "La discriminación es un trato:", options: ["Amable", "Excluyente e injusto hacia una persona o grupo", "Especial para amigos", "Igualitario"], answer: "B", order: 3 },
      { text: "Un ejemplo de patrimonio cultural inmaterial es:", options: ["Machu Picchu", "La danza de las tijeras", "Una moneda de sol", "El Palacio de Justicia"], answer: "B", order: 4 },
      { text: "La lengua originaria más hablada en el Perú es el:", options: ["Inglés", "Quechua", "Chino", "Aymara"], answer: "B", order: 5 },
      { text: "El racismo se basa en la falsa idea de que:", options: ["Todos somos iguales", "Existen razas superiores a otras", "La tierra es plana", "La educación es buena"], answer: "B", order: 6 },
      { text: "La interculturalidad busca el:", options: ["Aislamiento de culturas", "Respeto y diálogo entre culturas", "El fin de las tradiciones", "Que todos hablen un mismo idioma"], answer: "B", order: 7 },
      { text: "El ceviche es una muestra de nuestra diversidad:", options: ["Idiomática", "Gastronómica", "Geológica", "Matemática"], answer: "B", order: 8 },
      { text: "La inclusión significa:", options: ["Sacar a los diferentes", "Integrar a todos respetando sus diferencias", "Olvidar los nombres", "Tener pocos amigos"], answer: "B", order: 9 },
      { text: "¿Qué región del Perú tiene mayor cantidad de pueblos indígenas?", options: ["La Costa", "La Selva (Amazonía)", "La Ciudad", "La Antártida"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "La diversidad cultural nos hace un país:", options: ["Pobre", "Rico y con muchas oportunidades", "Aburrido", "Pequeño"], answer: "B", order: 1 },
      { text: "Constitucionalmente, todas las personas tienen derecho a su:", options: ["Propio banco", "Identidad étnica y cultural", "Propia ley", "Propio país"], answer: "B", order: 2 },
      { text: "Luchar contra los prejuicios ayuda a:", options: ["Pelear más", "Eliminar la discriminación", "Tener más miedo", "Ser ignorantes"], answer: "B", order: 3 },
      { text: "Un prejuicio es una:", options: ["Verdad absoluta", "Opinión previa y negativa sobre algo desconocido", "Idea brillante", "Ley científica"], answer: "B", order: 4 },
      { text: "El Perú celebra el día de la Cultura Afroperuana el:", options: ["1 de mayo", "4 de junio", "28 de julio", "25 de diciembre"], answer: "B", order: 5 },
      { text: "Promover el uso de lenguas originarias es un acto de:", options: ["Discriminación", "Preservación de nuestra identidad", "Pérdida de tiempo", "Mala educación"], answer: "B", order: 6 },
      { text: "Los estereotipos son imágenes:", options: ["Muy realistas", "Simplificadas y a menudo falsas sobre un grupo", "Invisibles", "De alta resolución"], answer: "B", order: 7 },
      { text: "La valoración de lo nuestro debe empezar por:", options: ["El desprecio", "El conocimiento y orgullo de nuestras raíces", "La copia de lo extranjero", "El olvido"], answer: "B", order: 8 },
      { text: "Un ciudadano intercultural es aquel que:", options: ["Viaja mucho", "Respeta y valora las diferencias culturales", "No habla con desconocidos", "Ignora el pasado"], answer: "B", order: 9 },
      { text: "La tolerancia no es aguantar al otro, sino:", options: ["Ignorarlo", "Reconocer que el otro tiene los mismos derechos que yo", "Pelear menos", "Quedarse dormido"], answer: "B", order: 10 }
    ]
  }
};

async function updateLesson(client, week, order, theory, title, questionsObj) {
    const lessonRes = await client.query(`
      SELECT l.id FROM lessons l JOIN courses c ON c.id = l.course_id 
      WHERE c.name = 'Personal Social' AND l.week = $1 AND l.order_index = $2 LIMIT 1
    `, [week, order]);

    if (lessonRes.rows.length === 0) {
      console.error(`❌ No se encontró la lección: Personal Social W${week}C${order}`);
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
    console.log(`✅ Personal Social W${week}C${order} Enriquecida.`);
}

async function populate() {
  const client = await pool.connect();
  try {
    console.log('🚀 Iniciando Carga de Personal Social Semana 2...');
    
    await updateLesson(client, 2, 1, THEORIES.c1, 'Clase 1: La Familia y sus Funciones', QUESTIONS.c1);
    await updateLesson(client, 2, 2, THEORIES.c2, 'Clase 2: Convivencia y Participación Ciudadana', QUESTIONS.c2);
    await updateLesson(client, 2, 3, THEORIES.c3, 'Clase 3: Resolución Pacífica de Conflictos', QUESTIONS.c3);
    await updateLesson(client, 2, 4, THEORIES.c4, 'Clase 4: No al Bullying: Por una Escuela de Paz', QUESTIONS.c4);
    await updateLesson(client, 2, 5, THEORIES.c5, 'Clase 5: Diversidad Cultural e Interculturalidad', QUESTIONS.c5);

    console.log('✅ SEMANA 2 COMPLETADA.');
  } catch (err) {
    console.error('❌ Error:', err.message);
  } finally {
    client.release();
    await pool.end();
  }
}

populate();
