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
        <h2 style="color: #92400e; font-size: 2.25rem; margin-bottom: 1.5rem; border-bottom: 4px solid #fcd34d; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">🏺</span> Clase 1: Orígenes de la Cultura Peruana
        </h2>
        
        <p style="font-size: 1.2rem; margin-bottom: 2rem; color: #475569;">
            Mucho antes de los Incas, el Perú fue cuna de civilizaciones asombrosas que dominaron el desierto y las montañas con una ingeniería y arte admirables.
        </p>

        <div style="background: linear-gradient(135deg, #fffbeb 0%, #fef3c7 100%); border-radius: 24px; padding: 2.5rem; margin-bottom: 3rem; border: 1px solid #fcd34d;">
            <h3 style="color: #78350f; margin-top: 0; font-size: 1.6rem;">Caral: La Ciudad más Antigua de América</h3>
            <p>Ubicada en el valle de Supe (Lima), tiene más de <strong>5,000 años</strong>. Fue una civilización pacífica que basó su economía en el intercambio de productos (trueque) entre la costa y la sierra. Destacan sus pirámides truncas y el uso de quipus para registrar información.</p>
        </div>

        <h3 style="color: #451a03; font-size: 1.75rem;">Las Grandes Culturas Pre-Incas</h3>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; margin-bottom: 3rem;">
            <div style="background: white; border: 1px solid #e2e8f0; padding: 2rem; border-radius: 20px; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1);">
                <h4 style="color: #b45309; margin-top: 0;">Chavín: El Horizonte Temprano</h4>
                <p style="font-size: 0.95rem;">Ubicada en Áncash. Fue un centro religioso importante. Destacan el <strong>Lanzón Monolítico</strong> y las Cabezas Clavas. Eran expertos en el trabajo de la piedra.</p>
            </div>
            <div style="background: white; border: 1px solid #e2e8f0; padding: 2rem; border-radius: 20px; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1);">
                <h4 style="color: #b45309; margin-top: 0;">Paracas: Cirujanos del Desierto</h4>
                <p style="font-size: 0.95rem;">En Ica. Famosos por sus <strong>Trepanaciones Craneanas</strong> (operaciones al cerebro) y sus finos mantos textiles, considerados los mejores del antiguo Perú.</p>
            </div>
        </div>

        <div style="background: #1e293b; color: white; border-radius: 20px; padding: 2.5rem; margin-bottom: 3rem;">
            <h3 style="color: #fbbf24; margin-top: 0;">💡 Dato Curioso: Las Líneas de Nasca</h3>
            <p>La cultura Nasca creó enormes geoglifos en el desierto que solo pueden verse desde el cielo. Se cree que fueron un calendario astronómico o senderos sagrados para pedir agua a los dioses.</p>
        </div>
    </div>
  `,
  c2: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #334155; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #d97706; font-size: 2.25rem; margin-bottom: 1.5rem; border-bottom: 4px solid #f59e0b; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">☀️</span> Clase 2: El Imperio de los Incas
        </h2>
        
        <p style="font-size: 1.2rem; margin-bottom: 2rem; color: #475569;">
            El Tahuantinsuyo fue el imperio más grande de la América precolombina, uniendo gran parte del continente bajo un sistema de organización política y social asombroso.
        </p>

        <div style="background: #fff7ed; border-radius: 24px; padding: 2.5rem; margin-bottom: 3rem; border: 1px solid #ffedd5;">
            <h3 style="color: #9a3412; margin-top: 0; font-size: 1.6rem;">Tahuantinsuyo: Las 4 regiones</h3>
            <p>Su capital fue el <strong>Cusco</strong> ("el ombligo del mundo"). Se dividía en:</p>
            <ul style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                <li><strong>Chinchaysuyo:</strong> Al norte.</li>
                <li><strong>Collasuyo:</strong> Al sur (la más extensa).</li>
                <li><strong>Antisuyo:</strong> Al este (selva).</li>
                <li><strong>Contisuyo:</strong> Al oeste (costa).</li>
            </ul>
        </div>

        <h3 style="color: #7c2d12; font-size: 1.75rem;">Organización Social y Valores</h3>
        <p>En el Imperio, el trabajo era visto como una fiesta y un deber. Se basaban en 3 leyes fundamentales:</p>
        <div style="display: flex; gap: 1rem; margin-bottom: 3rem;">
            <div style="flex: 1; background: #fee2e2; padding: 1.5rem; border-radius: 12px; text-align: center; border: 1px solid #fecaca;">
                <h4 style="color: #b91c1c; margin: 0;">Ama Sua</h4>
                <p style="font-size: 0.8rem;">No seas ladrón</p>
            </div>
            <div style="flex: 1; background: #fef3c7; padding: 1.5rem; border-radius: 12px; text-align: center; border: 1px solid #fde68a;">
                <h4 style="color: #b45309; margin: 0;">Ama Llulla</h4>
                <p style="font-size: 0.8rem;">No seas mentiroso</p>
            </div>
            <div style="flex: 1; background: #dcfce7; padding: 1.5rem; border-radius: 12px; text-align: center; border: 1px solid #bbf7d0;">
                <h4 style="color: #166534; margin: 0;">Ama Quella</h4>
                <p style="font-size: 0.8rem;">No seas ocioso</p>
            </div>
        </div>

        <div style="background: #111827; color: white; border-radius: 20px; padding: 2.5rem; margin-bottom: 3rem; border: 2px solid #d97706;">
            <h4 style="color: #fbbf24; margin-top: 0;">La Mita, el Minka y el Ayni</h4>
            <p>Eran sistemas de trabajo recíproco. El <strong>Ayni</strong> era la ayuda mutua entre familias ("hoy por ti, mañana por mí"). La <strong>Minka</strong> era trabajo para la comunidad. La <strong>Mita</strong> era trabajo para el Estado Inca.</p>
        </div>
    </div>
  `,
  c3: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #334155; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #b91c1c; font-size: 2.25rem; margin-bottom: 1.5rem; border-bottom: 4px solid #fecaca; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">⚔️</span> Clase 3: La Conquista del Perú
        </h2>
        
        <p style="font-size: 1.2rem; margin-bottom: 2rem; color: #475569;">
            El encuentro entre el mundo andino y el mundo europeo cambió la historia para siempre. Un proceso marcado por conflictos internos y avances tecnológicos.
        </p>

        <div style="background: #fef2f2; border-radius: 24px; padding: 2.5rem; margin-bottom: 3rem; border: 1px solid #fecaca;">
            <h3 style="color: #991b1b; margin-top: 0; font-size: 1.6rem;">La Guerra Civil Inca</h3>
            <p>Antes de la llegada de los españoles, el Imperio estaba debilitado por una guerra civil entre los hermanos <strong>Huáscar y Atahualpa</strong> por el trono. Esta división fue aprovechada por Francisco Pizarro y los socios de la conquista.</p>
        </div>

        <h3 style="color: #7f1d1d; font-size: 1.75rem;">Factores de la caída del Imperio</h3>
        <p>¿Cómo unos pocos españoles vencieron a miles de incas? No fue solo la fuerza humana:</p>
        <ul style="list-style: none; padding: 0;">
            <li style="background: #fafafa; padding: 1.2rem; margin-bottom: 1rem; border-radius: 12px; border-left: 6px solid #ef4444;">🛡️ <strong>Superioridad tecnológica:</strong> Armas de fuego, armaduras de hierro y caballos.</li>
            <li style="background: #fafafa; padding: 1.2rem; margin-bottom: 1rem; border-radius: 12px; border-left: 6px solid #ef4444;">🦠 <strong>Enfermedades:</strong> La viruela y el sarampión diezmaron a la población andina.</li>
            <li style="background: #fafafa; padding: 1.2rem; border-radius: 12px; border-left: 6px solid #ef4444;">🤝 <strong>Alianzas:</strong> Muchos pueblos contrarios a los incas (como los huancas) apoyaron a los españoles.</li>
        </ul>

        <div style="background: #1e293b; color: white; border-radius: 20px; padding: 2.5rem; margin-bottom: 3rem;">
            <h4 style="color: #f87171; margin-top: 0;">La Captura de Atahualpa</h4>
            <p>Ocurrió en Cajamarca, el 16 de noviembre de 1532. A pesar del pago de un inmenso rescate en oro y plata, el último Inca fue ejecutado, marcando el fin del Tahuantinsuyo.</p>
        </div>
    </div>
  `,
  c4: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #334155; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #1e3a8a; font-size: 2.25rem; margin-bottom: 1.5rem; border-bottom: 4px solid #bfdbfe; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">👑</span> Clase 4: El Virreinato del Perú
        </h2>
        
        <p style="font-size: 1.2rem; margin-bottom: 2rem; color: #475569;">
            Durante casi 300 años, el Perú fue una colonia de España. En esta etapa nació gran parte de nuestra cultura actual, pero también hubo grandes injusticias.
        </p>

        <div style="background: #eff6ff; border-radius: 24px; padding: 2.5rem; margin-bottom: 3rem; border: 1px solid #bfdbfe;">
            <h3 style="color: #1e40af; margin-top: 0; font-size: 1.6rem;">Organización Política</h3>
            <p>El Reino de España enviaba a un <strong>Virrey</strong> como su representante máximo en Lima. El más importante fue Francisco de Toledo, quien organizó las Reducciones de indios.</p>
        </div>

        <h3 style="color: #1e3a8a; font-size: 1.75rem;">Economía y Sociedad</h3>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; margin-bottom: 3rem;">
            <div style="background: white; border: 1px solid #e2e8f0; padding: 2rem; border-radius: 20px;">
                <h4 style="color: #2563eb; margin-top: 0;">La Minería</h4>
                <p>Fue la base de la economía colonial. Minas como <strong>Potosí</strong> proveyeron de plata al mundo entero, a costa de la explotación indígena.</p>
            </div>
            <div style="background: white; border: 1px solid #e2e8f0; padding: 2rem; border-radius: 20px;">
                <h4 style="color: #2563eb; margin-top: 0;">Las Castas</h4>
                <p>La sociedad era racista y desigual. Los españoles tenían todos los privilegios, seguidos de los criollos, mestizos, indígenas y esclavos africanos.</p>
            </div>
        </div>

        <div style="background: #111827; color: white; border-radius: 20px; padding: 2rem; border-left: 10px solid #fbbf24;">
            <h4 style="color: #fbbf24; margin-top: 0;">Legado Colonial</h4>
            <p style="margin-bottom: 0;">Heredamos el idioma castellano, la religión católica, la arquitectura de nuestras plazas y una rica mezcla de costumbres y gastronomía que hoy nos define.</p>
        </div>
    </div>
  `,
  c5: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #334155; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #b91c1c; font-size: 2.25rem; margin-bottom: 1.5rem; border-bottom: 4px solid #f87171; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">🇵🇪</span> Clase 5: Independencia y República
        </h2>
        
        <p style="font-size: 1.2rem; margin-bottom: 2rem; color: #475569;">
            ¡Perú, libre e independiente! El proceso para lograr nuestra libertad fue largo y requirió de héroes nacionales y la ayuda de todo el continente.
        </p>

        <div style="background: #fef2f2; border-radius: 24px; padding: 2.5rem; margin-bottom: 3rem; border: 1px solid #fecaca;">
            <h3 style="color: #991b1b; margin-top: 0; font-size: 1.6rem;">Precursores y Próceres</h3>
            <p>Los <strong>Precursores</strong> fueron intelectuales que dieron las ideas de libertad (ej. Hipólito Unanue). Los <strong>Próceres</strong> fueron los que lucharon físicamente (ej. Túpac Amaru II, Micaela Bastidas).</p>
        </div>

        <h3 style="color: #7f1d1d; font-size: 1.75rem;">Las Corrientes Libertadoras</h3>
        <p>El Perú fue el último bastión de España en Sudamérica, por eso vinieron dos grandes expediciones:</p>
        <div style="display: flex; gap: 2rem; margin-bottom: 3rem;">
            <div style="flex: 1; padding: 2rem; background: white; border: 2px solid #b91c1c; border-radius: 20px;">
                <h4 style="color: #b91c1c; margin-top: 0;">Don José de San Martín</h4>
                <p style="font-size: 0.9rem;">Vino desde el Sur (Argentina-Chile). Proclamó la Independencia el 28 de julio de 1821.</p>
            </div>
            <div style="flex: 1; padding: 2rem; background: white; border: 2px solid #b91c1c; border-radius: 20px;">
                <h4 style="color: #b91c1c; margin-top: 0;">Simón Bolívar</h4>
                <p style="font-size: 0.9rem;">Vino desde el Norte (Gran Colombia). Consolidó la libertad en las batallas de Junín y Ayacucho (1824).</p>
            </div>
        </div>

        <div style="border: 2px dashed #b91c1c; border-radius: 16px; padding: 2rem; background: #fff1f1;">
            <h4 style="color: #991b1b; margin-top: 0;">Nacer como República</h4>
            <p style="margin-bottom: 0;">Desde 1821, el Perú es una <strong>República</strong>, donde el poder emana del pueblo y ya no de un rey. Hoy nuestro reto es fortalecer nuestra democracia y lograr igualdad para todos los peruanos.</p>
        </div>
    </div>
  `
};

const QUESTIONS = {
  c1: {
    ex: [
      { text: "¿Cuál es considerada la ciudad más antigua de América?", options: ["Machu Picchu", "Cusco", "Caral", "Chavín"], answer: "C", order: 1 },
      { text: "¿En qué departamento se ubica Caral?", options: ["Cusco", "Lima", "Áncash", "Ica"], answer: "B", order: 2 },
      { text: "La cultura famosa por sus trepanaciones craneanas es:", options: ["Nasca", "Paracas", "Chavín", "Chimú"], answer: "B", order: 3 },
      { text: "El Lanzón Monolítico pertenece a la cultura:", options: ["Moche", "Tiwanaku", "Chavín", "Paracas"], answer: "C", order: 4 },
      { text: "¿Qué cultura realizó las famosas líneas y geoglifos en el desierto de Ica?", options: ["Paracas", "Nasca", "Wari", "Chavín"], answer: "B", order: 5 },
      { text: "El periodo 'Horizonte Temprano' está marcado por la influencia de:", options: ["Los Incas", "Chavín", "Los españoles", "Caral"], answer: "B", order: 6 },
      { text: "Los mejores textiles del antiguo Perú fueron hechos por:", options: ["Chavín", "Paracas", "Wari", "Moche"], answer: "B", order: 7 },
      { text: "Caral tiene una antigüedad aproximada de:", options: ["500 años", "5,000 años", "1,000 años", "10,000 años"], answer: "B", order: 8 },
      { text: "¿Qué cultura es conocida por sus Cabezas Clavas?", options: ["Paracas", "Nasca", "Moche", "Chavín"], answer: "D", order: 9 },
      { text: "Las trepanaciones craneanas eran:", options: ["Peinados", "Operaciones quirúrgicas al cráneo", "Rituales de baile", "Sacrificios"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "La base de la economía en Caral fue:", options: ["La minería de oro", "La guerra", "El intercambio de productos (trueque)", "La pesca industrial"], answer: "C", order: 1 },
      { text: "La cultura Chavín se ubica en el departamento de:", options: ["Áncash", "Junín", "Ica", "Libertad"], answer: "A", order: 2 },
      { text: "Señale la cultura del periodo 'Intermedio Temprano' famosa por su cerámica colorida:", options: ["Nasca", "Chavín", "Caral", "Valdivia"], answer: "A", order: 3 },
      { text: "Las civilizaciones pre-incas se caracterizaron por:", options: ["Adaptarse al difícil territorio peruano", "Vivir en barcos", "No tener religión", "Hablar inglés"], answer: "A", order: 4 },
      { text: "¿Cuál era la principal función del templo Chavín de Huántar?", options: ["Mercado", "Centro religioso y astronómico", "Cárcel", "Estadio"], answer: "B", order: 5 },
      { text: "Los mantos Paracas se conservaron bien gracias a:", options: ["El frío de los Andes", "La sequedad del desierto de Ica", "Químicos modernos", "Plástico"], answer: "B", order: 6 },
      { text: "El Lanzón Monolítico de Chavín representa a:", options: ["Un Inca", "Una divinidad felino-antropomorfa", "Un español", "Un pez"], answer: "B", order: 7 },
      { text: "Las culturas que se expandieron por gran parte del territorio se llaman:", options: ["Horizontes", "Intermedios", "Barrios", "Pueblos"], answer: "A", order: 8 },
      { text: "¿Qué arqueólogo peruano descubrió la cultura Chavín?", options: ["Max Uhle", "Julio C. Tello", "Ruth Shady", "María Reiche"], answer: "B", order: 9 },
      { text: "María Reiche dedicó su vida a estudiar:", options: ["Caral", "Las Líneas de Nasca", "Machu Picchu", "Las Tumbas Reales de Sipán"], answer: "B", order: 10 }
    ]
  },
  c2: {
    ex: [
      { text: "¿Cuál era la capital del Imperio Inca?", options: ["Lima", "Cusco", "Quito", "Trujillo"], answer: "B", order: 1 },
      { text: "¿Qué significa Cusco en quechua?", options: ["La ciudad del sol", "El ombligo del mundo", "Lugar de descanso", "Pueblo grande"], answer: "B", order: 2 },
      { text: "La ley 'Ama Quella' significa:", options: ["No mientas", "No robes", "No seas ocioso", "No mates"], answer: "C", order: 3 },
      { text: "¿Quién era la máxima autoridad del Imperio?", options: ["El Curaca", "El Sapa Inca", "El Tucuy Ricuy", "El Chasqui"], answer: "B", order: 4 },
      { text: "El sistema de contabilidad inca basado en nudos se llamaba:", options: ["Ábaco", "Quipu", "Minka", "Chasqui"], answer: "B", order: 5 },
      { text: "El trabajo por turnos para el Estado Inca se llamaba:", options: ["Ayni", "Mita", "Minka", "Trueque"], answer: "B", order: 6 },
      { text: "El Dios principal del Imperio era:", options: ["La Luna", "El Sol (Inti)", "El Mar", "El Rayo"], answer: "B", order: 7 },
      { text: "¿Cómo se llamaba el mensajero que corría por los caminos incas?", options: ["Curaca", "Chasqui", "Auqui", "Mita"], answer: "B", order: 8 },
      { text: "La mano de obra gratuita para la comunidad se llamaba:", options: ["Minka", "Ayni", "Mita", "Pueblo"], answer: "A", order: 9 },
      { text: "El suyo localizado al sur y que era el más extenso fue:", options: ["Antisuyo", "Collasuyo", "Chinchaysuyo", "Contisuyo"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "Los cuatro suyos formaban el:", options: ["Perú antiguo", "Tahuantinsuyo", "Imperio de América", "Reino del Cusco"], answer: "B", order: 1 },
      { text: "Señale el Inca que inició la gran expansión del Imperio:", options: ["Manco Cápac", "Pachacútec", "Huáscar", "Atahualpa"], answer: "B", order: 2 },
      { text: "El 'Ayni' era un sistema de:", options: ["Esclavitud", "Ayuda mutua entre familias", "Venta de productos", "Religión"], answer: "B", order: 3 },
      { text: "Los 'Andenes' servían para:", options: ["Decorar los cerros", "La agricultura en laderas de montañas", "Correr carreras", "Vivir"], answer: "B", order: 4 },
      { text: "El heredero del trono Inca se llamaba:", options: ["Inca", "Auqui", "Amauta", "Curaca"], answer: "B", order: 5 },
      { text: "Los caminos que unían todo el imperio se llamaban:", options: ["Pistas incas", "Qhapaq Ñan", "Vía expresa", "Rutas del sol"], answer: "B", order: 6 },
      { text: "El gran templo del sol en Cusco se llamaba:", options: ["Santuario", "Qorikancha", "Sacsayhuamán", "Catedral"], answer: "B", order: 7 },
      { text: "El Imperio Inca abarcó territorios de actuales países como:", options: ["Solo Perú", "Perú, Bolivia, Ecuador, Chile y Argentina", "Brasil y Venezuela", "México"], answer: "B", order: 8 },
      { text: "¿Qué usaban los incas para poder cultivar en la sierra sin que el agua se lleve la tierra?", options: ["Maceteros", "Andenes", "Pozos", "Invernaderos"], answer: "B", order: 9 },
      { text: "La base de la organización social inca fue el:", options: ["Colegio", "Ayllu", "Municipio", "Palacio"], answer: "B", order: 10 }
    ]
  },
  c3: {
    ex: [
      { text: "¿Quién dirigió la expedición de conquista del Perú?", options: ["Hernán Cortés", "Francisco Pizarro", "Cristóbal Colón", "Diego de Almagro"], answer: "B", order: 1 },
      { text: "¿En qué ciudad se capturó al Inca Atahualpa?", options: ["Cusco", "Cajamarca", "Lima", "Jauja"], answer: "B", order: 2 },
      { text: "Los hermanos que estaban en guerra civil a la llegada de los españoles eran:", options: ["Pizarro y Almagro", "Huáscar y Atahualpa", "Manco Cápac y Sinchi Roca", "San Martín y Bolívar"], answer: "B", order: 3 },
      { text: "¿Cuál fue el rescate ofrecido por Atahualpa?", options: ["Mil caballos", "Dos cuartos de plata y uno de oro", "Diez barcos", "Toda la selva"], answer: "B", order: 4 },
      { text: "Un animal traído por los españoles que asustó a los incas fue:", options: ["La llama", "El caballo", "El cóndor", "El jaguar"], answer: "B", order: 5 },
      { text: "La caída del imperio se facilitó por:", options: ["La falta de comida", "Las alianzas de pueblos enemigos de los incas con los españoles", "La nieve", "Los piratas"], answer: "B", order: 6 },
      { text: "¿En qué año se capturó a Atahualpa?", options: ["1492", "1532", "1821", "1542"], answer: "B", order: 7 },
      { text: "La enfermedad que mató a miles de indígenas durante la conquista fue:", options: ["La gripe", "La viruela", "La malaria", "El resfriado"], answer: "B", order: 8 },
      { text: "Los 'Socios de la Conquista' fueron Pizarro, Almagro y:", options: ["Luque", "Colón", "Vespuccio", "Cortés"], answer: "A", order: 9 },
      { text: "Francisco Pizarro fundó Lima en el año:", options: ["1532", "1535", "1533", "1542"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "Atahualpa fue ejecutado mediante la pena del:", options: ["Garrote", "Fusilamiento", "Silla eléctrica", "Ninguna"], answer: "A", order: 1 },
      { text: "¿Cómo se llamó la primera capital fundada por los españoles en el Perú?", options: ["Lima", "Jauja", "Cusco", "Piura"], answer: "B", order: 2 },
      { text: "La superioridad española se debió en parte al uso de:", options: ["Piedras", "Armas de fuego y armaduras", "Lanzas de madera", "Escudos de plumas"], answer: "B", order: 3 },
      { text: "La guerra civil entre Huáscar y Atahualpa fue por:", options: ["El oro", "El trono del Imperio (ser el Sapa Inca)", "Tierras de cultivo", "Religión"], answer: "B", order: 4 },
      { text: "Muchos historiadores llaman a la Conquista como:", options: ["Una visita", "El choque de dos mundos", "Un descubrimiento", "Un viaje aburrido"], answer: "B", order: 5 },
      { text: "Los que resistieron a los españoles en Vilcabamba se llamaron:", options: ["Incas rebeldes", "Españoles malos", "Guerreos Nasca", "Mestizos"], answer: "A", order: 6 },
      { text: "El requerimiento era un documento que los españoles leían para que los incas:", options: ["Canten", "Acepten al Rey de España y la fe católica", "Aprendan español", "Bailen"], answer: "B", order: 7 },
      { text: "La fundación española de Lima fue sobre el valle del río:", options: ["Chillón", "Rímac", "Lurín", "Amazonas"], answer: "B", order: 8 },
      { text: "El viaje final de Pizarro partió desde:", options: ["España", "Panamá", "Célebes", "México"], answer: "B", order: 9 },
      { text: "¿Qué trajeron los españoles que no existía en el Perú?", options: ["Maíz", "El trigo, la vid y animales como vacas y ovejas", "Papas", "Oro"], answer: "B", order: 10 }
    ]
  },
  c4: {
    ex: [
      { text: "La máxima autoridad en el Virreinato era:", options: ["El Rey", "El Virrey", "El Intendente", "El Alcalde"], answer: "B", order: 1 },
      { text: "¿De qué país era colonia el Perú?", options: ["Francia", "España", "Inglaterra", "Portugal"], answer: "B", order: 2 },
      { text: "La mina más rica de plata durante el virreinato fue:", options: ["Yanacocha", "Potosí", "Antamina", "Casapalca"], answer: "B", order: 3 },
      { text: "Los españoles nacidos en América se llamaban:", options: ["Peninsulares", "Criollos", "Mestizos", "Indios"], answer: "B", order: 4 },
      { text: "La mezcla de un español con una indígena daba como resultado un:", options: ["Mulato", "Mestizo", "Zambo", "Criollo"], answer: "B", order: 5 },
      { text: "El sistema de explotación indígena en las minas se llamaba:", options: ["Mita minera", "Encomienda", "Ayni", "Minka"], answer: "A", order: 6 },
      { text: "¿Cuál fue la religión impuesta durante el Virreinato?", options: ["Budista", "Católica", "Evangélica", "Ninguna"], answer: "B", order: 7 },
      { text: "La capital del Virreinato del Perú fue:", options: ["Cusco", "Lima", "Arequipa", "Trujillo"], answer: "B", order: 8 },
      { text: "¿Qué puerto era el único autorizado para comerciar con España inicialmente?", options: ["Salaverry", "Callao", "Pisco", "Mollendo"], answer: "B", order: 9 },
      { text: "La Universidad más antigua de América fundada en el Virreinato es:", options: ["PUCP", "San Marcos (UNMSM)", "UNI", "La Cantuta"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "¿Qué Virrey organizó administrativamente el Virreinato?", options: ["Blasco Núñez", "Francisco de Toledo", "Amat y Juniet", "Abascal"], answer: "B", order: 1 },
      { text: "Las instituciones que administraban justicia se llamaban:", options: ["Municipalidades", "Reales Audiencias", "Intendencias", "Comisarias"], answer: "B", order: 2 },
      { text: "El 'Monopolio Comercial' prohibía al Perú:", options: ["Vender papas", "Comerciar con otros países que no fueran España", "Tener barcos", "Hacer fiestas"], answer: "B", order: 3 },
      { text: "La pirámide social colonial se basaba en el:", options: ["Mérito", "Origen étnico (raza)", "Dinero solamente", "Deporte"], answer: "B", order: 4 },
      { text: "Heredamos del Virreinato el idioma:", options: ["Quechua", "Castellano", "Inglés", "Latín"], answer: "B", order: 5 },
      { text: "¿Quiénes eran los 'Curacas' en el Virreinato?", options: ["Sacerdotes españoles", "Intermediarios entre españoles e indígenas", "Esclavos", "Piratas"], answer: "B", order: 6 },
      { text: "La Iglesia utilizaba la [...] para perseguir a quienes no eran católicos:", options: ["Comisaría", "Santa Inquisición", "Biblioteca", "Misa"], answer: "B", order: 7 },
      { text: "El comercio colonial se realizaba principalmente a través del oceáno:", options: ["Pacífico", "Atlántico", "Índico", "Ártico"], answer: "B", order: 8 },
      { text: "Un aporte cultural hispánico fue:", options: ["El quipu", "La escritura alfábética", "El calendario solar", "El charango"], answer: "B", order: 9 },
      { text: "Señale un estilo artístico de las iglesias coloniales:", options: ["Pop Art", "Barroco", "Gótico", "Cubismo"], answer: "B", order: 10 }
    ]
  },
  c5: {
    ex: [
      { text: "¿Quién proclamó la Independencia del Perú?", options: ["Simón Bolívar", "Don José de San Martín", "Túpac Amaru II", "Ramón Castilla"], answer: "B", order: 1 },
      { text: "¿En qué fecha se proclamó la Independencia?", options: ["28 de julio de 1824", "28 de julio de 1821", "1 de enero de 1800", "30 de agosto"], answer: "B", order: 2 },
      { text: "¿De qué país era San Martín?", options: ["España", "Argentina", "Venezuela", "Perú"], answer: "B", order: 3 },
      { text: "¿De qué país era Simón Bolívar?", options: ["Chile", "Venezuela", "España", "Colombia"], answer: "B", order: 4 },
      { text: "Micaela Bastidas fue esposa de:", options: ["San Martín", "Túpac Amaru II", "Simón Bolívar", "Atahualpa"], answer: "B", order: 5 },
      { text: "La batalla definitiva que selló la independencia fue:", options: ["Batalla de Arica", "Batalla de Ayacucho", "Batalla de Lima", "Batalla de Iquique"], answer: "B", order: 6 },
      { text: "¿Cómo se llama el documento donde se anotó a los primeros peruanos libres?", options: ["DNI", "Acta de Independencia", "Constitución", "Libro de actas"], answer: "B", order: 7 },
      { text: "El Perú pasó de ser una colonia a ser una:", options: ["Monarquía", "República", "Dictadura", "Imperio"], answer: "B", order: 8 },
      { text: "Un prócer de la independencia fue:", options: ["Francisco Pizarro", "Manco Inca", "Daniel A. Carrión", "Francisco de Zela"], answer: "D", order: 9 },
      { text: "San Martín desembarcó en la bahía de:", options: ["Ancón", "Paracas", "Chorrillos", "Paita"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "La batalla de Junín se libró en el año:", options: ["1821", "1824", "1830", "1542"], answer: "B", order: 1 },
      { text: "¿Quién escribió la letra del Himno Nacional?", options: ["Ricardo Palma", "José de la Torre Ugarte", "San Martín", "Bernardo Alcedo"], answer: "B", order: 2 },
      { text: "¿Quién compuso la música del Himno Nacional?", options: ["José de la Torre Ugarte", "José Bernardo Alcedo", "Chabuca Granda", "Yma Súmac"], answer: "B", order: 3 },
      { text: "El 'Primer Grito de Libertad' en Tacna lo dio:", options: ["San Martín", "Francisco de Zela", "Bolívar", "Pumacahua"], answer: "B", order: 4 },
      { text: "Hipólito Unanue fue un:", options: ["Prócer", "Precursor", "Rey", "Militar"], answer: "B", order: 5 },
      { text: "Las palabras 'Desde este momento, el Perú es libre e independiente...' fueron de:", options: ["Bolívar", "San Martín", "Sucre", "Ramón Castilla"], answer: "B", order: 6 },
      { text: "El sueño de San Martín dio origen a los colores de nuestra:", options: ["Casa", "Bandera", "Comida", "Ropa"], answer: "B", order: 7 },
      { text: "Simón Bolívar consolidó la independencia en las batallas de:", options: ["Lima y Cusco", "Junín y Ayacucho", "Angamos y Arica", "Tarapacá"], answer: "B", order: 8 },
      { text: "La Capitulación de Ayacucho fue:", options: ["Una batalla", "El documento de rendición española", "Un poema", "Una ley"], answer: "B", order: 9 },
      { text: "Un país que NO formó parte de las corrientes libertadoras fue:", options: ["Argentina", "Venezuela", "Brasil", "Perú"], answer: "C", order: 10 }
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
    console.log('🚀 Iniciando Carga de Personal Social Semana 3...');
    
    await updateLesson(client, 3, 1, THEORIES.c1, 'Clase 1: Orígenes de la Civilización Peruana', QUESTIONS.c1);
    await updateLesson(client, 3, 2, THEORIES.c2, 'Clase 2: El Gran Imperio del Tahuantinsuyo', QUESTIONS.c2);
    await updateLesson(client, 3, 3, THEORIES.c3, 'Clase 3: La Caída del Imperio y la Conquista', QUESTIONS.c3);
    await updateLesson(client, 3, 4, THEORIES.c4, 'Clase 4: Época Colonial: El Virreinato del Perú', QUESTIONS.c4);
    await updateLesson(client, 3, 5, THEORIES.c5, 'Clase 5: ¡Libertad! El Camino a la República', QUESTIONS.c5);

    console.log('✅ SEMANA 3 COMPLETADA.');
  } catch (err) {
    console.error('❌ Error:', err.message);
  } finally {
    client.release();
    await pool.end();
  }
}

populate();
