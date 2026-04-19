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
        <h2 style="color: #92400e; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 4px solid #fde68a; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">🏺</span> Clase 1: Arte Precolombino: Chavín y Nazca
        </h2>
        
        <p style="font-size: 1.15rem; margin-bottom: 2rem;">
            Mucho antes de la llegada de los europeos, en los Andes peruanos florecieron civilizaciones con una cosmovisión artística profunda. El arte no era solo decoración; era un lenguaje sagrado para comunicarse con los dioses.
        </p>

        <div style="background: #fffbeb; border-radius: 24px; padding: 2.5rem; margin-bottom: 3rem; border: 1px solid #fef3c7;">
            <h3 style="color: #78350f; margin-top: 0; font-size: 1.6rem; border-left: 5px solid #d97706; padding-left: 1rem;">1. Chavín de Huántar: El Arte Lítico</h3>
            <p>La cultura Chavín (1200 a.C. - 400 a.C.) es famosa por su escultura en piedra. Sus representaciones son fito-zoomorfas (mezcla de plantas y animales como el jaguar, la serpiente y el cóndor).</p>
            <ul style="margin-top: 1rem;">
                <li><strong>El Lanzón Monolítico:</strong> Una escultura de 4.5 metros que representa a un dios complejo.</li>
                <li><strong>Cabezas Clavas:</strong> Esculturas que adornaban los muros del templo, mostrando la transformación del chamán.</li>
            </ul>
        </div>

        <div style="background: white; border-radius: 20px; padding: 2.5rem; margin-bottom: 3rem; box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.05); border: 1px solid #e2e8f0;">
            <h3 style="color: #1e1b4b; margin-top: 0; font-size: 1.6rem;">2. Nazca: Los Colores de la Tierra</h3>
            <p>La cultura Nazca destacó por su cerámica polícroma y, por supuesto, por sus inmensos geoglifos.</p>
            <ul style="list-style: none; padding-left: 0; display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                <li style="padding: 1rem; background: #fef2f2; border-radius: 8px;"><strong>Cerámica:</strong> Usaron hasta 16 colores diferentes sin mezclarlos.</li>
                <li style="padding: 1rem; background: #fef2f2; border-radius: 8px;"><strong>Horror al Vacío:</strong> Dibujaban en toda la superficie de la vasija.</li>
            </ul>
            <div style="margin-top: 1.5rem; padding: 1rem; background: #fff1f2; border-radius: 12px;">
                <strong>💡 Dato Curioso:</strong> Las Líneas de Nazca solo pueden apreciarse correctamente desde el aire. ¡Un misterio de la ingeniería y el arte antiguo!
            </div>
        </div>
    </div>
  `,
  c2: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #334155; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #b45309; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 4px solid #fbbf24; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">☀️</span> Clase 2: El Esplendor del Imperio Inca
        </h2>
        
        <p style="font-size: 1.15rem; margin-bottom: 2rem;">
            El Tahuantinsuyo logró una integración artística y técnica sin precedentes. Su arte reflejaba el orden, la jerarquía y el respeto por la <em>Pachamama</em> (Madre Tierra).
        </p>

        <h3 style="color: #78350f; font-size: 1.6rem;">1. Arquitectura: La Perfección de la Piedra</h3>
        <p>Los Incas dominaron el tallado de piedra de manera asombrosa. Encajaban rocas de varias toneladas sin usar ningún tipo de mortero (pegamento).</p>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; margin-bottom: 3rem;">
            <div style="background: #fdf6b2; padding: 1.5rem; border-radius: 16px;">
                <h4 style="color: #854d0e; margin-top: 0;">Coricancha</h4>
                <p style="font-size: 0.9rem;">El templo del sol, cuyas paredes estaban originalmente cubiertas de láminas de oro puro.</p>
            </div>
            <div style="background: #fdf6b2; padding: 1.5rem; border-radius: 16px;">
                <h4 style="color: #854d0e; margin-top: 0;">Piedra de los 12 Ángulos</h4>
                <p style="font-size: 0.9rem;">Símbolo de la precisión absoluta en el encaje de la arquitectura Inca.</p>
            </div>
        </div>

        <div style="background: #1e293b; color: white; border-radius: 20px; padding: 2.5rem; margin-bottom: 3rem;">
            <h3 style="color: #fcd34d; margin-top: 0;">🧵 Textilería y Simbolismo</h3>
            <p>Para los Incas, los tejidos eran más valiosos que el oro. El <strong>Cumbi</strong> era un tejido fino de lana de vicuña reservado para la nobleza.</p>
            <ul style="list-style: none; padding-left: 0;">
                <li style="margin-bottom: 0.5rem;"><strong>Tocapus:</strong> Diseños geométricos que funcionaban como códigos de identidad.</li>
                <li style="margin-bottom: 0.5rem;"><strong>Quipus:</strong> Aunque eran para contabilidad, su diseño rítmico es una obra de arte conceptual.</li>
            </ul>
        </div>
    </div>
  `,
  c3: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #334155; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #1d4ed8; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 4px solid #bfdbfe; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">💒</span> Clase 3: Pintura Virreinal: La Escuela Cusqueña
        </h2>
        
        <p style="font-size: 1.15rem; margin-bottom: 2rem;">
            Durante el Virreinato nació un estilo único en el mundo: el <strong>barroco andino</strong>. Los artistas indígenas adoptaron las técnicas europeas pero las transformaron con su propia identidad.
        </p>

        <div style="background: #eff6ff; border-radius: 24px; padding: 2.5rem; margin-bottom: 3rem; border: 1px solid #dbeafe;">
            <h3 style="color: #1e40af; margin-top: 0; font-size: 1.6rem;">1. El Mestizaje Artístico</h3>
            <p>La Escuela Cusqueña mezcló temas religiosos católicos con símbolos andinos. Los ángeles, por ejemplo, fueron representados con vestimentas de nobles incas y armas de fuego (Ángeles Arcabuceros).</p>
        </div>

        <h3 style="color: #1e3a8a; font-size: 1.6rem;">🌟 Características Principales</h3>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem;">
            <div style="background: white; border: 1px solid #e2e8f0; border-radius: 12px; padding: 1.5rem;">
                <strong>Broto:</strong> Aplicación de finas láminas de oro sobre la pintura fresca, creando un brillo divino.
            </div>
            <div style="background: white; border: 1px solid #e2e8f0; border-radius: 12px; padding: 1.5rem;">
                <strong>Falta de Perspectiva:</strong> Se prefería la simetría y el plano para resaltar el carácter sagrado.
            </div>
        </div>

        <div style="margin-top: 3rem; padding: 2rem; background: #1e293b; color: white; border-radius: 16px;">
            <h4 style="margin-top: 0; color: #93c5fd;">⛪ Ejemplo Emblemático: La Virgen Cerro</h4>
            <p>Muchas representaciones de la Virgen María tenían forma de montaña (el Cerro Rico de Potosí), asociando así a la figura católica con la <em>Pachamama</em> andina.</p>
        </div>
    </div>
  `,
  c4: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #334155; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #be185d; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 4px solid #fbcfe8; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">🏛️</span> Clase 4: El Renacimiento: Los Genios de Italia
        </h2>
        
        <p style="font-size: 1.15rem; margin-bottom: 2rem;">
            En el siglo XV, Europa vivió un "renacer" del interés por la cultura clásica (Grecia y Roma). El artista dejó de ser un artesano anónimo para convertirse en un intelectual y científico.
        </p>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; margin-bottom: 3rem;">
            <div style="padding: 2rem; background: #fdf2f8; border-radius: 20px; border-top: 8px solid #db2777;">
                <h4 style="color: #9d174d; margin-top: 0;">🎨 Leonardo da Vinci</h4>
                <p>El hombre universal. Creador del <em>sfumato</em> (transiciones suaves) y autor de la Mona Lisa.</p>
            </div>
            <div style="padding: 2rem; background: #fdf2f8; border-radius: 20px; border-top: 8px solid #db2777;">
                <h4 style="color: #9d174d; margin-top: 0;">🔨 Miguel Ángel</h4>
                <p>Maestro del volumen y el cuerpo humano. Esculpió el David y pintó la Capilla Sixtina.</p>
            </div>
        </div>

        <h3 style="color: #831843; font-size: 1.6rem;">Humanismo y Realismo</h3>
        <p>El Renacimiento puso al <strong>ser humano como el centro del universo</strong> (antropocentrismo). Esto llevó a un estudio profundo de la anatomía y al perfeccionamiento de la perspectiva lineal.</p>
        
        <div style="margin-top: 2rem; padding: 1.5rem; background: #fff1f2; border-radius: 4px; border-left: 5px solid #fb7185;">
            <strong>Dato Maestro:</strong> Rafael Sanzio es considerado el pintor que alcanzó la armonía y el equilibrio ideal en sus composiciones.
        </div>
    </div>
  `,
  c5: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #334155; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #0369a1; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 4px solid #bae6fd; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">🌤️</span> Clase 5: Impresionismo: La Caza de la Luz
        </h2>
        
        <p style="font-size: 1.15rem; margin-bottom: 2rem;">
            En el siglo XIX, un grupo de rebeldes en Francia decidió dejar de pintar en estudios y salir al aire libre. Su objetivo: capturar la "impresión" fugaz de la luz sobre los objetos.
        </p>

        <div style="background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%); border-radius: 24px; padding: 2.5rem; border: 1px solid #bae6fd; margin-bottom: 3rem;">
            <ul style="list-style: none; padding-left: 0;">
                <li style="margin-bottom: 1.5rem;"><strong>Pincelada Suelta:</strong> No buscaban el detalle, sino la vibración del color.</li>
                <li style="margin-bottom: 1.5rem;"><strong>Teoría del Color:</strong> Descubrieron que las sombras no son negras, sino que tienen colores azules o violetas.</li>
                <li><strong>Temas Cotidianos:</strong> Paisajes, estaciones de tren, cafeterías y paseos en el río.</li>
            </ul>
        </div>

        <h3 style="color: #0c4a6e; font-size: 1.6rem;">Grandes Exponentes</h3>
        <ul style="padding-left: 1.5rem;">
            <li><strong>Claude Monet:</strong> Famoso por sus series de nenúfares y catedrales a distintas horas.</li>
            <li><strong>Edgar Degas:</strong> Conocido por sus pinturas de bailarinas de ballet.</li>
            <li><strong>Vincent van Gogh (Postimpresionismo):</strong> Usó el color y la pincelada gruesa para expresar sus emociones internas, no solo la realidad exterior.</li>
        </ul>
    </div>
  `
};

const QUESTIONS = {
  c1: {
    ex: [
      { text: "¿Qué cultura precolombina es famosa por su escultura en piedra (arte lítico)?", options: ["Nazca", "Paracas", "Chavín", "Moche"], answer: "C", order: 1 },
      { text: "El Lanzón Monolítico pertenece a la cultura:", options: ["Chavín", "Inca", "Chimú", "Wari"], answer: "A", order: 2 },
      { text: "¿Qué representa la iconografía Chavín?", options: ["Solo plantas", "Solo seres humanos", "Seres fito-zoomorfos (jaguar, cóndor, serpiente)", "Figuras geométricas"], answer: "C", order: 3 },
      { text: "La característica principal de la cerámica Nazca es:", options: ["Ser monocroma", "Ser polícroma (muchos colores)", "Ser de color negro", "Ser de barro crudo"], answer: "B", order: 4 },
      { text: "El 'Horror al Vacío' en la cerámica Nazca significa:", options: ["Tener miedo a la oscuridad", "Dejar espacios sin pintar", "Pintar toda la superficie de la vasija", "No pintar nada"], answer: "C", order: 5 },
      { text: "¿Dónde se encuentran los famosos geoglifos de la ballena y el colibrí?", options: ["Cusco", "Lima", "Nazca", "Arequipa"], answer: "C", order: 6 },
      { text: "Las Cabezas Clavas adornaban originalmente:", options: ["Las plazas de los Incas", "Los muros del Templo de Chavín", "Las tumbas reales Moche", "El suelo de Nazca"], answer: "B", order: 7 },
      { text: "Chavín fue considerado por Tello como:", options: ["Una cultura extranjera", "La cultura matriz del Perú", "Una cultura de la selva", "El fin de la historia"], answer: "B", order: 8 },
      { text: "¿Cuántos colores aproximados usaban los Nazca en su cerámica?", options: ["Solo 2", "Hasta 16", "Solo 1", "Más de 50"], answer: "B", order: 9 },
      { text: "El arte Chavín se caracteriza por ser:", options: ["Alegre y colorido", "Terrorífico y sagrado", "Simple y plano", "Realista"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "¿Cuál era la función principal del arte en Chavín?", options: ["Comercial", "Religiosa y control social", "Solo decorativa", "Para niños"], answer: "B", order: 1 },
      { text: "Para apreciar las Líneas de Nazca se requiere:", options: ["Lupa", "Volar en aeronave", "Bucear", "Cerrar los ojos"], answer: "B", order: 2 },
      { text: "La Estela Raimondi es una escultura de la cultura:", options: ["Tiahuanaco", "Chavín", "Paracas", "Nazca"], answer: "B", order: 3 },
      { text: "¿Qué técnica usaron los Nazca para aplicar el color a su cerámica?", options: ["Antes de la cocción (precocción)", "Después de la cocción", "Con pegamento", "No usaron color"], answer: "A", order: 4 },
      { text: "El Dios Wirkacocha suele ser asociado con la escultura:", options: ["Huarivilca", "Lanzón", "Cabezas Clavas", "Murales"], answer: "B", order: 5 },
      { text: "Los geoglifos de Nazca fueron estudiados por la matemática:", options: ["Marie Curie", "Maria Reiche", "Rosa Alarco", "Elaine Ford"], answer: "B", order: 6 },
      { text: "Chavín de Huántar se ubica en el departamento de:", options: ["Lima", "Áncash", "Cusco", "Puno"], answer: "B", order: 7 },
      { text: "Las Cabezas Clavas representan la transformación de:", options: ["Un animal a planta", "Un guerrero a dios", "Un humano a jaguar (trance chamánico)", "Un niño a adulto"], answer: "C", order: 8 },
      { text: "El Obelisco Tello es una pieza fundamental de:", options: ["Nazca", "Paracas", "Chavín", "Moche"], answer: "C", order: 9 },
      { text: "La cerámica Nazca destaca por su:", options: ["Morfología", "Policromía y brillo", "Tamaño gigante", "Invisibilidad"], answer: "B", order: 10 }
    ]
  },
  c2: {
    ex: [
      { text: "¿Cuál fue la capital del Imperio Inca?", options: ["Lima", "Cusco", "Quito", "Trujillo"], answer: "B", order: 1 },
      { text: "La técnica Inca de encaje de piedras sin mortero se llama:", options: ["Albañilería simple", "Arquitectura ciclópea/poligonal", "Ladrillo", "Adobe"], answer: "B", order: 2 },
      { text: "¿Cómo se llama el templo del Sol en el Cusco?", options: ["Sacsayhuamán", "Coricancha", "Machu Picchu", "Choquequirao"], answer: "B", order: 3 },
      { text: "La 'Piedra de los 12 Ángulos' se encuentra en:", options: ["Lima", "Cusco", "Puno", "Arequipa"], answer: "B", order: 4 },
      { text: "¿Qué material cubría originalmente las paredes del Coricancha?", options: ["Hierro", "Oro", "Plata", "Cobre"], answer: "B", order: 5 },
      { text: "El tejido más fino de los Incas se llamaba:", options: ["Awasca", "Cumbi", "Tocapu", "Quipu"], answer: "B", order: 6 },
      { text: "¿Qué son los 'Tocapus'?", options: ["Instrumentos musicales", "Diseños geométricos en textiles", "Comidas típicas", "Armas de guerra"], answer: "B", order: 7 },
      { text: "La arquitectura Inca es famosa por su:", options: ["Fragilidad", "Solidez, sencillez y simetría", "Uso excesivo de adornos", "Altura infinita"], answer: "B", order: 8 },
      { text: "Machu Picchu fue construido bajo el mandato de:", options: ["Atahualpa", "Pachacútec", "Manco Cápac", "Huáscar"], answer: "B", order: 9 },
      { text: "Los Incas usaban los colores en textiles para:", options: ["Solo diversión", "Indicar estatus y jerarquía", "Esconderse en la selva", "Nada"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "¿Por qué se dice que el arte Inca era utilitario?", options: ["Porque no era bonito", "Porque servía a funciones políticas y religiosas", "Porque era barato", "Porque lo usaban para comer"], answer: "B", order: 1 },
      { text: "La cerámica más representativa de los Incas es el:", options: ["Huaco retrato", "Aríbalo", "Kero de barro", "Plato plano"], answer: "B", order: 2 },
      { text: "El Kero era un vaso ceremonial hecho principalmente de:", options: ["Oro", "Madera", "Piedra", "Plástico"], answer: "B", order: 3 },
      { text: "La ciudadela de Machu Picchu destaca por estar integrada con:", options: ["El mar", "La naturaleza/montañas", "El desierto", "Bajo tierra"], answer: "B", order: 4 },
      { text: "El sistema de cuerdas anudadas usado para contabilidad era:", options: ["El Quipu", "El Tocapu", "El Cumbi", "El telar"], answer: "A", order: 5 },
      { text: "Sacsayhuamán es conocido por sus inmensas:", options: ["Pinturas", "Murallas de piedra", "Cascadas", "Minas de oro"], answer: "B", order: 6 },
      { text: "¿Qué animal solía representarse en el arte Inca por su fuerza?", options: ["El gato", "El puma", "El perro", "El conejo"], answer: "B", order: 7 },
      { text: "Los 'Jamas' eran protectores de:", options: ["Las casas", "Los tejidos", "Los templos", "Los caminos"], answer: "B", order: 8 },
      { text: "La unificación del estilo artístico Inca permitía:", options: ["Aburrir a la gente", "La cohesión del Imperio", "Mejorar el clima", "Nada"], answer: "B", order: 9 },
      { text: "El arte textil Inca usaba principalmente lana de:", options: ["Oveja", "Vicuña y Alpaca", "Caballo", "Llama salvaje"], answer: "B", order: 10 }
    ]
  },
  c3: {
    ex: [
      { text: "¿Qué es la Escuela Cusqueña?", options: ["Una universidad", "Un estilo de pintura virreinal", "Un deporte", "Una danza"], answer: "B", order: 1 },
      { text: "Los 'Ángeles Arcabuceros' se caracterizan por:", options: ["Tener alas de cóndor", "Llevar ropa de nobles y armas de fuego", "No tener alas", "Ser de color negro"], answer: "B", order: 2 },
      { text: "El 'Broto' o 'Gofreado' en la pintura cusqueña consiste en:", options: ["Usar mucha agua", "Aplicar pan de oro o láminas doradas", "Pintar con tierra", "No usar pincel"], answer: "B", order: 3 },
      { text: "La Escuela Cusqueña mezcló temas europeos con:", options: ["Elementos andinos", "Arte chino", "Arte africano", "Nada"], answer: "A", order: 4 },
      { text: "¿Quién es el pintor más famoso de esta escuela?", options: ["Picasso", "Diego Quispe Tito", "Tiziano", "Miguel Ángel"], answer: "B", order: 5 },
      { text: "Las vírgenes de la escuela cusqueña suelen tener forma de:", options: ["Flor", "Triángulo o montaña (Pachamama)", "Cancha de fútbol", "Nube"], answer: "B", order: 6 },
      { text: "El color predominante en los fondos sagrados era el:", options: ["Azul", "Dorado (oro)", "Rojo", "Negro"], answer: "B", order: 7 },
      { text: "¿Qué ave solía esconderse en los paisajes de los pintores indígenas?", options: ["Águila", "Parihuana o Picaflor", "Cuervo", "Pájaro loco"], answer: "B", order: 8 },
      { text: "La pintura virreinal servía principalmente para:", options: ["Vender cuadros", "La evangelización artística", "Aprender anatomía", "Solo decorar casas"], answer: "B", order: 9 },
      { text: "Un elemento andino en la pintura de la 'Última Cena' cusqueña es:", options: ["Un espagueti", "Un cuy asado", "Una hamburguesa", "Un taco"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "El término 'Barroco Andino' se refiere a:", options: ["Un baile", "La fusión del barroco europeo con estética indígena", "Pintar solo en los Andes", "Un tipo de comida"], answer: "B", order: 1 },
      { text: "Los artistas cusqueños solían ser:", options: ["Solo españoles", "Indígenas y mestizos anónimos o reconocidos", "Solo monjes", "Solo mujeres"], answer: "B", order: 2 },
      { text: "¿Qué característica de la anatomía solía exagerarse en esta escuela?", options: ["Los pies", "La expresividad del rostro y ojos", "Los músculos", "La altura"], answer: "B", order: 3 },
      { text: "La 'Virgen de la Leche' es un tema frecuente que representa:", options: ["La minería", "La maternidad y abundancia", "El comercio", "La guerra"], answer: "B", order: 4 },
      { text: "¿Qué ciudad era el centro artístico del virreinato peruano?", options: ["Lima", "Cusco", "Arequipa", "Trujillo"], answer: "B", order: 5 },
      { text: "La influencia flamenca (de Flandes) llegó a través de:", options: ["Internet", "Grabados y estampas europeas", "Radio", "Mecenas"], answer: "B", order: 6 },
      { text: "El uso de colores vibrantes y vivos diferenciaba a los cusqueños de los:", options: ["Limeños", "Españoles (más sobrios)", "Chinos", "Incas"], answer: "B", order: 7 },
      { text: "¿Cuál fue el principal mecenas de la Escuela Cusqueña?", options: ["El Rey", "La Iglesia Católica", "Los comerciantes", "Nadie"], answer: "B", order: 8 },
      { text: "La pintura de caballete en el Cusco era preferida sobre:", options: ["La escultura", "El mural", "La fotografía", "La música"], answer: "B", order: 9 },
      { text: "A pesar de la prohibición española, los iconos solares incas se incluían como:", options: ["Estrellas", "Resplandores sobre los santos o vírgenes", "Nubes negras", "Flores terrestres"], answer: "B", order: 10 }
    ]
  },
  c4: {
    ex: [
      { text: "¿En qué país nació el Renacimiento?", options: ["España", "Francia", "Italia", "Alemania"], answer: "C", order: 1 },
      { text: "¿Qué significa el término 'Renacimiento'?", options: ["Morir otra vez", "Renacer de la cultura clásica (Grecia y Roma)", "Dormir mucho", "Fin del mundo"], answer: "B", order: 2 },
      { text: "¿Quién pintó la Mona Lisa?", options: ["Miguel Ángel", "Rafael", "Leonardo da Vinci", "Donatello"], answer: "C", order: 3 },
      { text: "La obra 'El David' es una escultura de:", options: ["Leonardo", "Miguel Ángel", "Giotto", "Botticelli"], answer: "B", order: 4 },
      { text: "El Renacimiento puso el centro del pensamiento en:", options: ["Los animales", "Dios (Teocentrismo)", "El Ser Humano (Antropocentrismo)", "Las máquinas"], answer: "C", order: 5 },
      { text: "La técnica de transiciones suaves de Leonardo se llama:", options: ["Claroscuro", "Sfumato", "Puntillismo", "Cubismo"], answer: "B", order: 6 },
      { text: "¿Dónde se encuentra la pintura de la 'Capilla Sixtina'?", options: ["Museo del Prado", "Museo del Louvre", "Ciudad del Vaticano", "Londres"], answer: "C", order: 7 },
      { text: "El Renacimiento buscaba ante todo la:", options: ["Fealdad", "Belleza, equilibrio y proporción", "Confusión", "Rapidez"], answer: "B", order: 8 },
      { text: "El artista renacentista era también:", options: ["Solo pintor", "Pintor, escultor, científico e inventor", "Perezoso", "Cazador"], answer: "B", order: 9 },
      { text: "¿Qué descubrimiento permitió representar la profundidad?", options: ["El color rojo", "La Perspectiva Lineal", "El papel", "El aceite"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "El periodo más brillante del Renacimiento se llama:", options: ["Quattrocento", "Cinquecento", "Barroco", "Gótico"], answer: "B", order: 1 },
      { text: "¿Quién pintó 'La Escuela de Atenas'?", options: ["Leonardo", "Rafael Sanzio", "Miguel Ángel", "Botticelli"], answer: "B", order: 2 },
      { text: "La familia que impulsó el arte en Florencia fue:", options: ["Los Borbones", "Los Medici", "Los Kennedy", "Los Windsor"], answer: "B", order: 3 },
      { text: "El Renacimiento rompió con el estilo anterior llamado:", options: ["Modernismo", "Gótico / Medieval", "Cubismo", "Pop"], answer: "B", order: 4 },
      { text: "El estudio de la anatomía permitió a los artistas:", options: ["Pintar flores", "Representar el cuerpo humano con realismo", "Hacer mapas", "Nada"], answer: "B", order: 5 },
      { text: "¿Qué invento de 1450 ayudó a difundir las ideas renacentistas?", options: ["El Teléfono", "La Imprenta de Gutenberg", "La Brújula", "El Barco"], answer: "B", order: 6 },
      { text: "La 'Proporción Divina' se aplicaba a:", options: ["La arquitectura y el cuerpo humano", "Solo a la comida", "Solo a los animales", "Nada"], answer: "A", order: 7 },
      { text: "Miguel Ángel consideraba que su verdadera vocación era:", options: ["La pintura", "La escultura", "La música", "La cocina"], answer: "B", order: 8 },
      { text: "Leonardo da Vinci usó la ciencia para:", options: ["Hacer trampa", "Entender la luz, el agua y el vuelo", "Ganar dinero", "Viajar"], answer: "B", order: 9 },
      { text: "El 'Hombre de Vitruvio' representa:", options: ["Un atleta", "Las proporciones ideales del cuerpo humano", "Un extraterrestre", "Un anciano"], answer: "B", order: 10 }
    ]
  },
  c5: {
    ex: [
      { text: "¿En qué ciudad nació el Impresionismo?", options: ["Madrid", "París", "Roma", "Berlín"], answer: "B", order: 1 },
      { text: "¿Cuál era el objetivo principal de los impresionistas?", options: ["Pintar retratos perfectos", "Capturar la luz y el momento fugaz", "Pintar figuras religiosas", "Asustar a la gente"], answer: "B", order: 2 },
      { text: "¿Cómo solían ser las pinceladas impresionistas?", options: ["Largas y suaves", "Cortas, rápidas y vibrantes", "Invisibles", "En forma de cruz"], answer: "B", order: 3 },
      { text: "¿Qué artista pintó 'Impresión, sol naciente'?", options: ["Van Gogh", "Claude Monet", "Renoir", "Degas"], answer: "B", order: 4 },
      { text: "Los impresionistas preferían pintar:", options: ["En estudios cerrados", "Al aire libre (Plein Air)", "De noche", "Solo en invierno"], answer: "B", order: 5 },
      { text: "¿Qué tema era común en las pinturas de Degas?", options: ["Guerra", "Bailarinas de ballet y caballos", "Flores muertas", "Religión"], answer: "B", order: 6 },
      { text: "Para los impresionistas, las sombras NO debían ser:", options: ["Azules", "Negras", "Violetas", "Coloridas"], answer: "B", order: 7 },
      { text: "¿Qué invento permitió a los pintores salir al campo fácilmente?", options: ["El paraguas", "Los tubos de pintura plegables", "El automóvil", "El teléfono"], answer: "B", order: 8 },
      { text: "Renoir es famoso por sus pinturas de:", options: ["Gente feliz en fiestas y jardines", "Cadáveres", "Maquinaria pesada", "Mapas"], answer: "A", order: 9 },
      { text: "El Impresionismo fue inicialmente:", options: ["Muy aclamado", "Rechazado y criticado por la academia", "Ignorado", "Un secreto"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "¿A qué autor se le considera el 'Puente' hacia el arte moderno?", options: ["Miguel Ángel", "Paul Cézanne", "Leonardo", "Velázquez"], answer: "B", order: 1 },
      { text: "Van Gogh pertenece al estilo:", options: ["Impresionismo puro", "Postimpresionismo", "Cubismo", "Barroco"], answer: "B", order: 2 },
      { text: "La obra 'Noche Estrellada' de Van Gogh expresa:", options: ["Solo un paisaje real", "Tensión emocional y espiritualidad", "Un mapa del cielo", "Frío"], answer: "B", order: 3 },
      { text: "El puntillismo de Seurat es una evolución científica del:", options: ["Cubismo", "Impresionismo", "Realismo", "Barroco"], answer: "B", order: 4 },
      { text: "Gauguin viajó para buscar inspiración en:", options: ["Londres", "Tahití y la Polinesia", "Nueva York", "Rusia"], answer: "B", order: 5 },
      { text: "El impresionismo cambió la historia porque:", options: ["Uso cámaras", "Liberó al arte de la representación literal", "Pintó reyes", "Era muy caro"], answer: "B", order: 6 },
      { text: "Los colores puros en el lienzo se mezclan en:", options: ["La paleta del pintor", "La retina del espectador", "Un vaso", "El sol"], answer: "B", order: 7 },
      { text: "Cézanne decía que todo en la naturaleza es:", options: ["Caos", "Esferas, conos y cilindros", "Solo luz", "Inexistente"], answer: "B", order: 8 },
      { text: "La serie de 'Los Girasoles' es obra de:", options: ["Monet", "Van Gogh", "Manet", "Gauguin"], answer: "B", order: 9 },
      { text: "El impresionismo se inspiró también en:", options: ["Arte egipcio", "Estampas japonesas (Ukiyo-e)", "Cine", "Escultura griega"], answer: "B", order: 10 }
    ]
  }
};

async function updateLesson(client, week, order, theory, title, questionsObj) {
    const lessonRes = await client.query(`
      SELECT l.id FROM lessons l JOIN courses c ON c.id = l.course_id 
      WHERE c.name = 'Arte y Cultura' AND l.week = $1 AND l.order_index = $2 LIMIT 1
    `, [week, order]);

    if (lessonRes.rows.length === 0) {
      console.error(`❌ No se encontró la lección: Arte W${week}C${order}`);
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
    console.log(`✅ Arte W${week}C${order} Enriquecida con Teoría Premium y 20 preguntas.`);
}

async function populate() {
  const client = await pool.connect();
  try {
    console.log('🚀 Iniciando Carga de Arte y Cultura Semana 2: HISTORIA Y PATRIMONIO...');
    
    await updateLesson(client, 2, 1, THEORIES.c1, 'Clase 1: El Lenguaje Sagrado: Chavín y el Color de los Nazca', QUESTIONS.c1);
    await updateLesson(client, 2, 2, THEORIES.c2, 'Clase 2: El Esplendor del Tahuantinsuyo y el Orden del Sol', QUESTIONS.c2);
    await updateLesson(client, 2, 3, THEORIES.c3, 'Clase 3: Escuela Cusqueña: El Mestizaje que Iluminó los Andes', QUESTIONS.c3);
    await updateLesson(client, 2, 4, THEORIES.c4, 'Clase 4: Renacimiento: El Reencuentro con el Ser Humano', QUESTIONS.c4);
    await updateLesson(client, 2, 5, THEORIES.c5, 'Clase 5: Impresionismo: La Revolución de la Luz Fugaz', QUESTIONS.c5);

    console.log('✅ ARTE Y CULTURA SEMANA 2 COMPLETADA CON ÉXITO.');
  } catch (err) {
    console.error('❌ Error general durante el proceso:', err.message);
  } finally {
    client.release();
    await pool.end();
  }
}

populate();
