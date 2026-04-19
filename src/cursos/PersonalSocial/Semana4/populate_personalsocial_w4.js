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
        <h2 style="color: #059669; font-size: 2.25rem; margin-bottom: 1.5rem; border-bottom: 4px solid #6ee7b7; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">🏔️</span> Clase 1: Las 8 Regiones Naturales del Perú
        </h2>
        
        <p style="font-size: 1.2rem; margin-bottom: 2rem; color: #475569;">
            El Perú es uno de los países más megadiversos del mundo. El geógrafo <strong>Javier Pulgar Vidal</strong> propuso dividirlo en 8 regiones según su altitud, flora, fauna y clima.
        </p>

        <div style="background: #ecfdf5; border-radius: 24px; padding: 2.5rem; margin-bottom: 3rem; border: 1px solid #6ee7b7;">
            <h3 style="color: #065f46; margin-top: 0; font-size: 1.6rem;">¿Por qué 8 regiones y no solo 3?</h3>
            <p>La división tradicional en "Costa, Sierra y Selva" es muy simple. Las 8 regiones nos permiten entender la micro diversidad de climas que genera la Cordillera de los Andes:</p>
            <ol style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; font-weight: 500;">
                <li>Chala (Costa): 0-500 msnm</li>
                <li>Yunga: 500-2300 msnm</li>
                <li>Quechua: 2300-3500 msnm</li>
                <li>Suni: 3500-4000 msnm</li>
                <li>Puna: 4000-4800 msnm</li>
                <li>Janca o Cordillera: +4800 msnm</li>
                <li>Rupa Rupa (Selva Alta): 400-1000 msnm</li>
                <li>Omagua (Selva Baja): 80-400 msnm</li>
            </ol>
        </div>

        <h3 style="color: #064e3b; font-size: 1.75rem;">Características Destacadas</h3>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; margin-bottom: 3rem;">
            <div style="background: white; border: 1px solid #e2e8f0; padding: 2rem; border-radius: 20px;">
                <h4 style="color: #10b981; margin-top: 0;">Región Quechua</h4>
                <p style="font-size: 0.9rem;">Es el "Clima más benigno del mundo". Aquí se encuentran los valles interandinos más fértiles y ciudades como Cusco y Huancayo.</p>
            </div>
            <div style="background: white; border: 1px solid #e2e8f0; padding: 2rem; border-radius: 20px;">
                <h4 style="color: #10b981; margin-top: 0;">Región Omagua</h4>
                <p style="font-size: 0.9rem;">La llanura amazónica. Clima muy caluroso y húmedo. Es el hogar de una biodiversidad inmensa y ríos caudalosos.</p>
            </div>
        </div>

        <div style="background: #1e293b; color: white; border-radius: 20px; padding: 2.5rem; border: 2px solid #10b981;">
            <h4 style="color: #34d399; margin-top: 0;">💡 Sabías que...</h4>
            <p style="margin-bottom: 0;">Gracias a esta variedad de regiones, el Perú puede producir casi cualquier alimento del mundo, desde mangos en la costa hasta quinua a 4,000 metros de altura.</p>
        </div>
    </div>
  `,
  c2: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #334155; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #f59e0b; font-size: 2.25rem; margin-bottom: 1.5rem; border-bottom: 4px solid #fde68a; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">🚨</span> Clase 2: Gestión de Riesgos y Desastres
        </h2>
        
        <p style="font-size: 1.2rem; margin-bottom: 2rem; color: #475569;">
            El Perú se encuentra en el Cinturón de Fuego del Pacífico, lo que nos hace propensos a sismos. Además, fenómenos como "El Niño" generan huaicos e inundaciones. ¡La prevención salva vidas!
        </p>

        <div style="background: #fdf2f8; border-radius: 24px; padding: 2.5rem; margin-bottom: 3rem; border: 1px solid #fbcfe8;">
            <h3 style="color: #9d174d; margin-top: 0; font-size: 1.6rem;">¿Qué hacer en caso de Sismo?</h3>
            <div style="display: flex; gap: 1rem; margin-top: 1.5rem;">
                <div style="flex: 1; padding: 1.5rem; background: white; border-radius: 12px; border-top: 6px solid #ef4444;">
                    <strong>1. ANTES:</strong> Ten lista tu mochila de emergencia y ubica las zonas seguras.</div>
                <div style="flex: 1; padding: 1.5rem; background: white; border-radius: 12px; border-top: 6px solid #f59e0b;">
                    <strong>2. DURANTE:</strong> Mantén la calma y ubícate en la Zona Segura interna.</div>
                <div style="flex: 1; padding: 1.5rem; background: white; border-radius: 12px; border-top: 6px solid #10b981;">
                    <strong>3. DESPUÉS:</strong> Evacúa hacia zonas externas y estate atento a réplicas.</div>
            </div>
        </div>

        <h3 style="color: #78350f; font-size: 1.75rem;">Fenómenos Naturales Comunes en Perú</h3>
        <ul>
            <li><strong>Huaicos (Llocllas):</strong> Desprendimientos de lodo y piedras por lluvias intensas en las quebradas.</li>
            <li><strong>Friaje y Heladas:</strong> Descenso brusco de temperatura en la sierra y selva sur.</li>
            <li><strong>Fenómeno de El Niño:</strong> Calentamiento de las aguas del mar que provoca lluvias torrenciales en el norte.</li>
        </ul>

        <div style="background: #111827; color: white; border-radius: 20px; padding: 2.5rem; margin-bottom: 3rem;">
            <h4 style="color: #fcd34d; margin-top: 0;">🎒 La Mochila de Emergencia</h4>
            <p>Debe contener esencialmente: Agua embotellada, alimentos no perecibles (latas), linterna, radio a pilas, botiquín de primeros auxilios y mantas.</p>
        </div>
    </div>
  `,
  c3: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #334155; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #2563eb; font-size: 2.25rem; margin-bottom: 1.5rem; border-bottom: 4px solid #bfdbfe; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">🌍</span> Clase 3: Cambio Climático en el Perú
        </h2>
        
        <p style="font-size: 1.2rem; margin-bottom: 2rem; color: #475569;">
            El cambio climático no es algo del futuro, ya está ocurriendo. El Perú es el tercer país más vulnerable a este fenómeno debido a nuestra dependencia de los glaciares y la agricultura.
        </p>

        <div style="background: #eff6ff; border-radius: 24px; padding: 2.5rem; margin-bottom: 3rem; border: 1px solid #bfdbfe;">
            <h3 style="color: #1e40af; margin-top: 0; font-size: 1.6rem;">Consecuencias Visibles</h3>
            <ul style="padding-left: 1.5rem;">
                <li style="margin-bottom: 1rem;"><strong>Deshielo de Glaciares:</strong> En los últimos 50 años hemos perdido más del 50% de nuestra superficie glaciar (ej. el Pastoruri). Esto amenaza nuestras reservas de agua dulce.</li>
                <li style="margin-bottom: 1rem;"><strong>Pérdida de Biodiversidad:</strong> Especies de flora y fauna no pueden adaptarse tan rápido a los cambios de temperatura.</li>
                <li><strong>Incremento de Sequías e Inundaciones:</strong> Los ciclos de lluvia se vuelven impredecibles.</li>
            </ul>
        </div>

        <div style="background: #1e293b; color: white; border-radius: 20px; padding: 2rem; border-left: 10px solid #2563eb;">
            <h4 style="color: #60a5fa; margin-top: 0;">¿Qué podemos hacer?</h4>
            <p style="margin-bottom: 0;">Aunque el problema es global, podemos actuar localmente: reforestar, evitar quemar basura, cuidar el agua en casa y exigir políticas ambientales más fuertes.</p>
        </div>
    </div>
  `,
  c4: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #334155; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #166534; font-size: 2.25rem; margin-bottom: 1.5rem; border-bottom: 4px solid #86efac; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">🦜</span> Clase 4: Áreas Naturales Protegidas (ANP)
        </h2>
        
        <p style="font-size: 1.2rem; margin-bottom: 2rem; color: #475569;">
            El Estado Peruano ha creado el SERNANP para proteger muestras representativas de nuestra naturaleza. Las ANP son tesoros de vida que debemos cuidar.
        </p>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; margin-bottom: 3rem;">
            <div style="background: #f0fdf4; padding: 2rem; border-radius: 24px; border-top: 8px solid #22c55e;">
                <h4 style="color: #15803d; margin-top: 0; font-size: 1.4rem;">Parques Nacionales</h4>
                <p>Zonas donde no se puede extraer nada. Protección total. Ej: <strong>Manu</strong> (Madre de Dios/Cusco), <strong>Huascarán</strong> (Áncash).</p>
            </div>
            <div style="background: #f0fdf4; padding: 2rem; border-radius: 24px; border-top: 8px solid #16a34a;">
                <h4 style="color: #15803d; margin-top: 0; font-size: 1.4rem;">Reservas Nacionales</h4>
                <p>Se permite el aprovechamiento sostenible de recursos bajo supervisión. Ej: <strong>Paracas</strong> (Ica), <strong>Pampa Galeras</strong> (vicuñas).</p>
            </div>
        </div>

        <div style="background: #111827; color: white; border-radius: 20px; padding: 2.5rem; border: 1px solid #10b981;">
            <h3 style="color: #4ade80; margin-top: 0;">Importancia de las ANP</h3>
            <p>1. Proveen servicios ecosistémicos (agua pura, aire limpio).<br/>
               2. Fomentan el turismo sostenible.<br/>
               3. Preservan el patrimonio genético de miles de especies.</p>
        </div>
    </div>
  `,
  c5: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #334155; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #0369a1; font-size: 2.25rem; margin-bottom: 1.5rem; border-bottom: 4px solid #7dd3fc; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">♻️</span> Clase 5: Desarrollo Sostenible
        </h2>
        
        <p style="font-size: 1.2rem; margin-bottom: 2rem; color: #475569;">
            El desarrollo sostenible es "satisfacer las necesidades del presente sin comprometer la capacidad de las futuras generaciones para satisfacer las suyas".
        </p>

        <div style="background: #f0f9ff; border-radius: 24px; padding: 2.5rem; margin-bottom: 3rem; border: 1px solid #7dd3fc;">
            <h3 style="color: #0c4a6e; margin-top: 0; font-size: 1.6rem;">Los 3 Ejes del Desarrollo Sostenible</h3>
            <div style="display: flex; gap: 1rem; margin-top: 1rem;">
                <div style="flex: 1; padding: 1.5rem; background: white; border-radius: 12px;"><strong>Económico:</strong> Que genere ingresos.</div>
                <div style="flex: 1; padding: 1.5rem; background: white; border-radius: 12px;"><strong>Social:</strong> Que sea justo e inclusivo.</div>
                <div style="flex: 1; padding: 1.5rem; background: white; border-radius: 12px;"><strong>Ambiental:</strong> Que respete a la naturaleza.</div>
            </div>
        </div>

        <h3 style="color: #075985; font-size: 1.75rem;">Ciudadanía y Huella Ecológica</h3>
        <p>Tu huella ecológica es el impacto que dejas en el planeta. Puedes reducirla aplicando las 5R:</p>
        <ul style="list-style: none; padding: 0; display: grid; grid-template-columns: repeat(5, 1fr); gap: 0.5rem; text-align: center; font-weight: bold;">
            <li style="background: #e0f2fe; padding: 1rem; border-radius: 8px;">Rechazar</li>
            <li style="background: #e0f2fe; padding: 1rem; border-radius: 8px;">Reducir</li>
            <li style="background: #e0f2fe; padding: 1rem; border-radius: 8px;">Reutilizar</li>
            <li style="background: #e0f2fe; padding: 1rem; border-radius: 8px;">Reciclar</li>
            <li style="background: #e0f2fe; padding: 1rem; border-radius: 8px;">Reparar</li>
        </ul>

        <div style="background: #0f172a; color: white; border-radius: 20px; padding: 2.5rem; border: 2px solid #0ea5e9;">
            <h4 style="color: #7dd3fc; margin-top: 0;">👨‍👩‍👧‍👦 Compromiso Ciudadano</h4>
            <p style="margin-bottom: 0;">Ser un ciudadano responsable significa informarse sobre los problemas ambientales locales y participar activamente en soluciones que busquen un equilibrio entre el progreso y el cuidado del planeta. ¡El futuro comienza hoy!</p>
        </div>
    </div>
  `
};

const QUESTIONS = {
  c1: {
    ex: [
      { text: "¿Quién propuso la tesis de las 8 regiones naturales del Perú?", options: ["Pachacútec", "Javier Pulgar Vidal", "Antonio Brack Egg", "Alexander von Humboldt"], answer: "B", order: 1 },
      { text: "¿Qué factor principal determina la división de las 8 regiones?", options: ["La comida", "La altitud (Cordillera de los Andes)", "La cantidad de tiendas", "La política"], answer: "B", order: 2 },
      { text: "La región situada entre los 0 y 500 msnm es:", options: ["Yunga", "Chala (Costa)", "Quechua", "Puna"], answer: "B", order: 3 },
      { text: "¿Qué región tiene el 'Clima más dulce y benigno del mundo'?", options: ["Puna", "Suni", "Quechua", "Omagua"], answer: "C", order: 4 },
      { text: "La región Janca también es conocida como:", options: ["Selva Baja", "Costa", "Puna", "Cordillera (Glaciares)"], answer: "D", order: 5 },
      { text: "El nombre 'Omagua' se refiere a la región de la:", options: ["Selva Baja", "Selva Alta", "Costa Norte", "Sierra Central"], answer: "A", order: 6 },
      { text: "La región donde hace mucho frío y hay lagunas altoandinas es:", options: ["Yunga", "Chala", "Puna", "Rupa Rupa"], answer: "C", order: 7 },
      { text: "Yunga significa en quechua:", options: ["Valle cálido", "Tierra fría", "Pueblo lejano", "Mar azul"], answer: "A", order: 8 },
      { text: "La flor de la Cantuta es típica de la región:", options: ["Omagua", "Suni", "Chala", "Janca"], answer: "B", order: 9 },
      { text: "¿En qué región se encuentra la mayor producción de arroz y caña de azúcar?", options: ["Suni", "Chala", "Puna", "Janca"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "¿Cuál es la región más alta del Perú?", options: ["Puna", "Janca", "Suni", "Quechua"], answer: "B", order: 1 },
      { text: "La región Rupa Rupa es conocida como:", options: ["Selva Baja", "Selva Alta", "Costa Central", "Desierto"], answer: "B", order: 2 },
      { text: "El clima de la región Omagua es:", options: ["Frío y seco", "Templado", "Cálido, húmedo y lluvioso", "Glacial"], answer: "C", order: 3 },
      { text: "En la región Puna encontramos animales como:", options: ["Monos", "Llamas, alpacas y vicuñas", "Loros", "Tiburones"], answer: "B", order: 4 },
      { text: "Un valle interandino se encuentra principalmente en la región:", options: ["Chala", "Quechua", "Janca", "Rupa Rupa"], answer: "B", order: 5 },
      { text: "El mal de altura o 'soroche' ocurre por la falta de oxígeno en regiones como:", options: ["Chala", "Puna y Janca", "Omagua", "Yunga"], answer: "B", order: 6 },
      { text: "¿Qué significa 'Janca'?", options: ["Azul", "Blanco (por la nieve)", "Verde", "Rojo"], answer: "B", order: 7 },
      { text: "La ciudad de Iquitos se encuentra en la región:", options: ["Rupa Rupa", "Omagua", "Yunga", "Suni"], answer: "B", order: 8 },
      { text: "Un 'huaico' es más común en la región:", options: ["Janca", "Yunga (quebradas)", "Puna", "Chala"], answer: "B", order: 9 },
      { text: "¿Cuál es la región que se encuentra bajo el nivel del mar en algunas zonas?", options: ["Chala (Depresiones)", "Janca", "Quechua", "Omagua"], answer: "A", order: 10 }
    ]
  },
  c2: {
    ex: [
      { text: "¿Qué desastre natural es más frecuente en el Perú debido a su ubicación geográfica?", options: ["Huracanes", "Sismos (Terremotos)", "Tornados", "Erupciones volcánicas gigantes"], answer: "B", order: 1 },
      { text: "¿Qué institución peruana se encarga de la gestión ante desastres?", options: ["INDECI (Defensa Civil)", "Sunat", "Minedu", "Banco de la Nación"], answer: "A", order: 2 },
      { text: "El color de la zona segura interna en señaléticas es:", options: ["Rojo", "Verde", "Amarillo", "Azul"], answer: "B", order: 3 },
      { text: "¿Qué debe tener esencialmente una mochila de emergencia?", options: ["Videojuegos", "Agua, comida enlatada y linterna", "Muebles", "Ropa de fiesta"], answer: "B", order: 4 },
      { text: "El fenómeno de El Niño se caracteriza por:", options: ["Enfriamiento del mar", "Calentamiento de las aguas marinas y fuertes lluvias", "Sequía total en el norte", "Nieve en Lima"], answer: "B", order: 5 },
      { text: "Durante un sismo, lo primero que se debe mantener es:", options: ["La velocidad", "La calma", "El celular en la mano", "La puerta cerrada con llave"], answer: "B", order: 6 },
      { text: "Un 'huaico' es un desprendimiento de:", options: ["Nieve", "Lodo y piedras", "Aviones", "Agua destilada"], answer: "B", order: 7 },
      { text: "¿Qué significan las siglas 'INDECI'?", options: ["Instituto Nacional de Defensa Civil", "Internacional de Cine", "Industria del Clima", "Ingeniería de Ciudad"], answer: "A", order: 8 },
      { text: "La helada ocurre cuando la temperatura baja de:", options: ["20 grados", "0 grados", "10 grados", "5 grados"], answer: "B", order: 9 },
      { text: "Evacuar significa:", options: ["Quedarse quieto", "Salir ordenadamente hacia una zona segura externa", "Gritar fuerte", "Cerrar los ojos"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "¿Cuál de estos NO forma parte de la gestión de riesgos?", options: ["Prevención", "Ignorar el peligro", "Respuesta", "Reconstrucción"], answer: "B", order: 1 },
      { text: "El Perú está ubicado en una zona sísmica llamada:", options: ["Triángulo de las Bermudas", "Cinturón de Fuego del Pacífico", "Línea del Ecuador", "Falla de San Andrés"], answer: "B", order: 2 },
      { text: "Si escuchas una alarma de tsunami después de un gran sismo en la costa, debes:", options: ["Ir a la playa a ver", "Subir a zonas altas de inmediato", "Entrar a un sótano", "Ir en auto"], answer: "B", order: 3 },
      { text: "¿Para qué sirven los simulacros?", options: ["Para perder clases", "Para practicar cómo actuar en una emergencia real", "Para asustar a la gente", "Por diversión"], answer: "B", order: 4 },
      { text: "Una radio a pilas en la mochila de emergencia sirve para:", options: ["Escuchar música bailable", "Mantenerse informado sobre las noticias del desastre", "Jugar", "Llamar por teléfono"], answer: "B", order: 5 },
      { text: "El friaje afecta principalmente a la:", options: ["Costa norte", "Selva sur y central", "Sierra alta", "Capital"], answer: "B", order: 6 },
      { text: "Un desastre natural se convierte en 'tragedia' cuando:", options: ["La población no estaba preparada y vivía en zonas de riesgo", "Es de noche", "Hay mucha lluvia", "Nadie lo grabó"], answer: "A", order: 7 },
      { text: "Las zonas seguras en un colegio suelen estar en:", options: ["Debajo de ventanas", "Columnas y vigas resistentes", "En el centro del aula", "Debajo de los estantes"], answer: "B", order: 8 },
      { text: "La prevención es tarea de:", options: ["Solo el presidente", "Todas las personas y autoridades", "Solo los adultos", "Los bomberos solamente"], answer: "B", order: 9 },
      { text: "En caso de inundación, debes:", options: ["Cruzar el río", "Subir a la parte alta de la casa y desconectar la luz", "Nadar", "Esperar en la puerta"], answer: "B", order: 10 }
    ]
  },
  c3: {
    ex: [
      { text: "¿Qué es el efecto invernadero?", options: ["Un tipo de casa de vidrio", "Proceso natural que retiene calor en la atmósfera", "Una enfermedad de las plantas", "El fin del mundo"], answer: "B", order: 1 },
      { text: "¿Qué gas es el principal responsable del calentamiento global actual?", options: ["Oxígeno", "Dióxido de Carbono (CO2)", "Helio", "Nitrógeno"], answer: "B", order: 2 },
      { text: "El Perú ha perdido más del 50% de sus glaciares. Esto afecta la reserva de:", options: ["Oro", "Agua dulce", "Sal", "Petróleo"], answer: "B", order: 3 },
      { text: "¿Cómo afecta el cambio climático a la agricultura peruana?", options: ["La mejora siempre", "Altera los periodos de lluvia y siembra", "No le afecta", "Hace que crezcan más rápido"], answer: "B", order: 4 },
      { text: "Reforestar significa:", options: ["Cortar árboles", "Plantar árboles donde antes había bosques", "Hacer muebles", "Pintar los troncos"], answer: "B", order: 5 },
      { text: "El aumento de la temperatura de los océanos provoca:", options: ["Agua más rica", "Blanqueamiento de corales y migración de peces", "Que el mar se seque", "Más hielo"], answer: "B", order: 6 },
      { text: "Una acción personal para mitigar el cambio climático es:", options: ["Usar más plástico", "Ahorrar energía eléctrica y agua", "Comprar cosas que no necesito", "Quemar basura"], answer: "B", order: 7 },
      { text: "La atmósfera es la capa de:", options: ["Rocas", "Gases que rodean la tierra", "Agua", "Fuego"], answer: "B", order: 8 },
      { text: "El reciclaje ayuda al planeta porque:", options: ["Se ve más bonito", "Reduce la extracción de materias primas y la basura", "Dá dinero a todos", "No ayuda"], answer: "B", order: 9 },
      { text: "¿Qué organización mundial estudia el cambio climático?", options: ["FIFA", "IPCC (Panel Intergubernamental)", "OMS", "Unicef"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "El calentamiento global es el aumento gradual de la [..] de la Tierra:", options: ["Distancia", "Temperatura", "Velocidad", "Edad"], answer: "B", order: 1 },
      { text: "Perú tiene el mayor número de glaciares [...] del mundo:", options: ["Antárticos", "Tropicales", "Árticos", "Submarinos"], answer: "B", order: 2 },
      { text: "La desglaciación genera riesgos de:", options: ["Sismos", "Aluviones (desbordes de lagunas)", "Tornados", "Fuego"], answer: "B", order: 3 },
      { text: "Quemar combustibles fósiles (carbón, petróleo) libera:", options: ["Aire puro", "Gases de efecto invernadero", "Vapor de agua beneficioso", "Nada"], answer: "B", order: 4 },
      { text: "El protocolo más famoso para reducir emisiones fue el de:", options: ["Río", "Kioto / Acuerdo de París", "Roma", "Lima"], answer: "B", order: 5 },
      { text: "La biodiversidad se ve amenazada porque las especies pierden su:", options: ["Dinero", "Hábitat natural", "Nombre", "Color"], answer: "B", order: 6 },
      { text: "Usar energías limpias (solar, eólica) ayuda a:", options: ["Contaminar más", "Reducir la dependencia de combustibles fósiles", "Gastar más dinero", "No sirve"], answer: "B", order: 7 },
      { text: "Un país megadiverso como el Perú sufre más porque tiene:", options: ["Mucha gente", "Muchos ecosistemas frágiles", "Mucho dinero", "Pocas leyes"], answer: "B", order: 8 },
      { text: "El desarrollo sostenible busca un equilibrio entre lo social, económico y:", options: ["Político", "Ambiental", "Deportivo", "Religioso"], answer: "B", order: 9 },
      { text: "Las inundaciones por lluvias extremas son una señal de:", options: ["Un buen año", "Alteración climática global", "Suerte", "Frío"], answer: "B", order: 10 }
    ]
  },
  c4: {
    ex: [
      { text: "¿Qué significan las siglas ANP?", options: ["Áreas Naturales Protegidas", "Asociación Nacional de Padres", "Agua Natural Pura", "Amigos de la Naturaleza"], answer: "A", order: 1 },
      { text: "¿Cómo se llama el organismo que administra las ANP en el Perú?", options: ["Sunat", "SERNANP", "Policía", "Minedu"], answer: "B", order: 2 },
      { text: "Un Parque Nacional se caracteriza por ser de uso:", options: ["Directo (se puede extraer)", "Indirecto (protección total)", "Municipal", "Para minería"], answer: "B", order: 3 },
      { text: "La Reserva Nacional de Paracas protege principalmente:", options: ["Bosques de neblina", "Ecosistemas marinos y costeros", "Glaciares", "Selva virgen"], answer: "B", order: 4 },
      { text: "¿Cuál es el Parque Nacional más famoso de la selva sur del Perú?", options: ["Machu Picchu", "Manu", "Huascarán", "Paracas"], answer: "B", order: 5 },
      { text: "Las vicuñas son protegidas especialmente en la Reserva Nacional de:", options: ["Lachay", "Pampa Galeras", "Pacaya Samiria", "Paracas"], answer: "B", order: 6 },
      { text: "Un Santuario Histórico protege un lugar por su valor natural y:", options: ["Deportivo", "Histórico (batallas, restos arqueológicos)", "Comercial", "Místico"], answer: "B", order: 7 },
      { text: "La Reserva Nacional más grande de la selva peruana es:", options: ["Manu", "Pacaya Samiria", "Tambopata", "Cutervo"], answer: "B", order: 8 },
      { text: "En las ANP está prohibido:", options: ["Tomar fotos", "Cazar animales o talar árboles ilegalmente", "Caminar", "Respirar"], answer: "B", order: 9 },
      { text: "Las ANP son importantes para combatir el:", options: ["Ruido", "Cambio climático (capturan carbono)", "Tráfico", "Hambre"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "El Huascarán es un Parque Nacional ubicado en:", options: ["Cusco", "Áncash", "Lima", "Ica"], answer: "B", order: 1 },
      { text: "Machu Picchu tiene la categoría de:", options: ["Reserva Nacional", "Santuario Histórico", "Parque Nacional", "Zona Reservada"], answer: "B", order: 2 },
      { text: "Las ANP de uso directo permiten actividades de:", options: ["Minería ilegal", "Aprovechamiento sostenible por comunidades locales", "Caza deportiva", "Destrucción total"], answer: "B", order: 3 },
      { text: "Señale un objetivo de las ANP:", options: ["Vender tierras", "Conservar la biodiversidad y servicios ecosistémicos", "Cerrar el paso a todos", "Ser un basurero"], answer: "B", order: 4 },
      { text: "¿Qué animal es el símbolo de la fauna peruana y vive en la Puna?", options: ["León", "Vicuña", "Elefante", "Jirafa"], answer: "B", order: 5 },
      { text: "El Santuario Nacional de Huayllay es famoso por su:", options: ["Mar", "Bosque de piedras", "Hielo", "Arena"], answer: "B", order: 6 },
      { text: "Las ANP atraen millones de soles al país a través del:", options: ["Préstamo", "Turismo sostenible", "Intercambio", "Juego"], answer: "B", order: 7 },
      { text: "Los Guardaparques son personas que:", options: ["Venden entradas", "Vigilan y cuidan las ANP", "Solo pasean", "Pelean"], answer: "B", order: 8 },
      { text: "Señale una amenaza para las ANP:", options: ["La lluvia", "La minería y tala ilegales", "Las fotos", "El aire"], answer: "B", order: 9 },
      { text: "¿Qué región natural tiene mayor cantidad de ANP en Perú?", options: ["Costa", "Amazonía (Selva)", "Sierra", "Lima"], answer: "B", order: 10 }
    ]
  },
  c5: {
    ex: [
      { text: "¿Qué es el desarrollo sostenible?", options: ["Gastar todo ahora", "Satisfacer necesidades presentes sin dañar el futuro", "No crecer económicamente", "Solo cuidar plantas"], answer: "B", order: 1 },
      { text: "La regla de las 3R (u 8R) busca:", options: ["Comprar más", "Reducir el impacto ambiental (basura)", "Ser más rápido", "Hablar mucho"], answer: "B", order: 2 },
      { text: "Usar bolsas de tela en lugar de plástico es una acción de:", options: ["Reducir/Rechazar", "Gastar", "Lujo", "Aburrimiento"], answer: "A", order: 3 },
      { text: "Un ciudadano ecológicamente responsable:", options: ["Tira basura al río", "Separa sus residuos y ahorra agua", "Quema llantas", "No le importa el planeta"], answer: "B", order: 4 },
      { text: "El eje social del desarrollo sostenible busca la:", options: ["Desigualdad", "Equidad y justicia social", "Riqueza de pocos", "Guerra"], answer: "B", order: 5 },
      { text: "¿Qué es la huella ecológica?", options: ["Una marca en el suelo", "Indicador del impacto de nuestro consumo en el planeta", "Un tipo de zapato", "Un dibujo de un pie"], answer: "B", order: 6 },
      { text: "Cerrar el caño mientras te lavas los dientes es:", options: ["Tacañería", "Consumo responsable de agua", "Innecesario", "Aburrido"], answer: "B", order: 7 },
      { text: "Un producto 'Eco-amigable' es aquel que:", options: ["Es muy caro", "Tiene menor impacto negativo en el ambiente", "Es de color verde siempre", "No sirve"], answer: "B", order: 8 },
      { text: "La contaminación del aire afecta principalmente nuestra salud:", options: ["Ósea", "Respiratoria", "Visual", "Auditiva"], answer: "B", order: 9 },
      { text: "Promover el uso de la bicicleta ayuda a:", options: ["Aumentar el tráfico", "Reducir emisiones de gases contaminantes", "Gastar más gasolina", "Nada"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "El desarrollo sostenible tiene 3 pilares: Social, Ambiental y:", options: ["Político", "Económico", "Militar", "Deportivo"], answer: "B", order: 1 },
      { text: "Señale una energía renovable:", options: ["Petróleo", "Solar", "Carbón", "Gas natural"], answer: "B", order: 2 },
      { text: "La agricultura orgánica es sostenible porque:", options: ["Es más rápida", "No usa químicos que dañan el suelo y la salud", "Es más barata", "No necesita agua"], answer: "B", order: 3 },
      { text: "Una ciudad sostenible es aquella que:", options: ["No tiene parques", "Ofrece calidad de vida sin destruir recursos", "Tiene muchos autos", "Es muy pequeña"], answer: "B", order: 4 },
      { text: "¿Qué significa 'Reciclar'?", options: ["Botar todo", "Transformar un residuo en un nuevo producto", "Usar algo otra vez", "Lavar cosas"], answer: "B", order: 5 },
      { text: "¿Qué significa 'Reutilizar'?", options: ["Comprar algo nuevo", "Darle un nuevo uso a algo antes de botarlo", "Quemar algo", "Regalar todo"], answer: "B", order: 6 },
      { text: "La obsolescencia programada (aparatos que duran poco) va:", options: ["A favor de la sostenibilidad", "En contra del desarrollo sostenible", "No tiene relación", "Es muy buena"], answer: "B", order: 7 },
      { text: "Consumir productos locales ayuda a:", options: ["Que el mundo se acabe", "Reducir la huella de transporte y apoyar al vecino", "Gastar más", "Nada"], answer: "B", order: 8 },
      { text: "La biodiversidad es importante para el ser humano porque:", options: ["Es bonita", "Nos da alimentos, medicinas y equilibrio ambiental", "No es importante", "Nos da dinero"], answer: "B", order: 9 },
      { text: "Un reto actual del Perú es el manejo de los residuos...", options: ["Líquidos", "Sólidos (basura)", "Gaseosos", "Invisibles"], answer: "B", order: 10 }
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
    console.log('🚀 Iniciando Carga de Personal Social Semana 4...');
    
    await updateLesson(client, 4, 1, THEORIES.c1, 'Clase 1: Las 8 Regiones Naturales del Perú', QUESTIONS.c1);
    await updateLesson(client, 4, 2, THEORIES.c2, 'Clase 2: Prevención de Riesgos y Desastres', QUESTIONS.c2);
    await updateLesson(client, 4, 3, THEORIES.c3, 'Clase 3: El Perú ante el Cambio Climático', QUESTIONS.c3);
    await updateLesson(client, 4, 4, THEORIES.c4, 'Clase 4: Áreas Naturales Protegidas: Tesoros de Vida', QUESTIONS.c4);
    await updateLesson(client, 4, 5, THEORIES.c5, 'Clase 5: Ciudadanía y Desarrollo Sostenible', QUESTIONS.c5);

    console.log('✅ SEMANA 4 COMPLETADA.');
  } catch (err) {
    console.error('❌ Error:', err.message);
  } finally {
    client.release();
    await pool.end();
  }
}

populate();
