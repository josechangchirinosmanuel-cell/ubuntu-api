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
        <h2 style="color: #4338ca; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 4px solid #c7d2fe; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">🖋️</span> Clase 1: El Punto y la Línea
        </h2>
        
        <p style="font-size: 1.15rem; margin-bottom: 2rem; font-weight: 300;">
            Todo gran maestro comenzó con un solo trazo. En las artes visuales, el <strong>punto</strong> y la <strong>línea</strong> son los elementos básicos generadores de forma. Sin ellos, el espacio permanecería vacío de significado.
        </p>

        <div style="background: linear-gradient(135deg, #f5f3ff 0%, #ede9fe 100%); border-radius: 24px; padding: 2.5rem; margin-bottom: 3rem; border: 1px solid #ddd6fe;">
            <h3 style="color: #5b21b6; margin-top: 0; font-size: 1.6rem; border-left: 5px solid #8b5cf6; padding-left: 1rem;">1. El Punto: La Unidad Mínima</h3>
            <p>El punto no tiene dimensiones, solo posición. Sin embargo, en el arte, el punto puede tener tamaño, forma y textura. Cuando un conjunto de puntos se agrupa, puede generar sensaciones de sombra y volumen (esta técnica se llama <strong>puntillismo</strong>).</p>
            <div style="margin-top: 1rem; font-style: italic; color: #6d28d9; background: white; padding: 1rem; border-radius: 12px; display: inline-block;">
                "El punto es el resultado del primer contacto del instrumento con la superficie material." — Vasili Kandinski
            </div>
        </div>

        <div style="background: white; border-radius: 20px; padding: 2.5rem; margin-bottom: 3rem; box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.05); border: 1px solid #e2e8f0;">
            <h3 style="color: #1e1b4b; margin-top: 0; font-size: 1.6rem;">2. La Línea: El Punto en Movimiento</h3>
            <p>La línea es un punto que ha salido a caminar. Tiene la capacidad de guiar la mirada del espectador y transmitir emociones:</p>
            <ul style="list-style: none; padding-left: 0; display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                <li style="padding: 1rem; background: #f8fafc; border-radius: 8px;"><strong>Líneas Verticales:</strong> Transmiten altura, fuerza y dignidad.</li>
                <li style="padding: 1rem; background: #f8fafc; border-radius: 8px;"><strong>Líneas Horizontales:</strong> Transmiten paz, calma y estabilidad.</li>
                <li style="padding: 1rem; background: #f8fafc; border-radius: 8px;"><strong>Líneas Diagonales:</strong> Transmiten dinamismo, acción y tensión.</li>
                <li style="padding: 1rem; background: #f8fafc; border-radius: 8px;"><strong>Líneas Curvas:</strong> Transmiten suavidad, movimiento y sensualidad.</li>
            </ul>
        </div>

        <h3 style="color: #0f172a; font-size: 1.7rem; margin-top: 3rem; margin-bottom: 1.5rem;">Ejemplos Prácticos</h3>
        <p>Observa cómo un artista usa líneas para crear estructuras. En el dibujo técnico, la línea es precisa; en el dibujo artístico, la línea es expresiva y tiene "grosores" variables que indican luz y sombra.</p>
        
        <div style="margin-top: 2rem; padding: 2rem; background: #1e293b; color: white; border-radius: 16px;">
            <h4 style="margin-top: 0; color: #a5b4fc;">🏛️ Aplicación Real: El Puntillismo</h4>
            <p>Georges Seurat, en su obra <em>Tarde de domingo en la isla de la Grande Jatte</em>, utilizó millones de pequeños puntos de colores puros que nuestro cerebro mezcla al ver la pintura desde lejos. ¡Es como los píxeles de una pantalla moderna!</p>
        </div>
    </div>
  `,
  c2: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #334155; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #c026d3; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 4px solid #f5d0fe; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">🎨</span> Clase 2: Teoría y Psicología del Color
        </h2>
        
        <p style="font-size: 1.15rem; margin-bottom: 2rem;">
            El color es la música de la vista. No es solo un fenómeno físico de la luz, sino una herramienta emocional poderosa que puede cambiar nuestro estado de ánimo y nuestra percepción de la realidad.
        </p>

        <h3 style="color: #701a75; font-size: 1.6rem;">1. El Círculo Cromático</h3>
        <p>Es la representación ordenada de los colores. Se divide en:</p>
        <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; margin-bottom: 3rem;">
            <div style="background: #fdf4ff; border: 1px solid #f5d0fe; padding: 1.5rem; border-radius: 16px; text-align: center;">
                <h4 style="color: #a21caf; margin-top: 0;">Primarios</h4>
                <p style="font-size: 0.9rem;">Rojo, Amarillo y Azul. No se pueden obtener mezclando otros.</p>
            </div>
            <div style="background: #fdf4ff; border: 1px solid #f5d0fe; padding: 1.5rem; border-radius: 16px; text-align: center;">
                <h4 style="color: #a21caf; margin-top: 0;">Secundarios</h4>
                <p style="font-size: 0.9rem;">Naranja, Verde y Violeta. Mezcla de dos primarios.</p>
            </div>
            <div style="background: #fdf4ff; border: 1px solid #f5d0fe; padding: 1.5rem; border-radius: 16px; text-align: center;">
                <h4 style="color: #a21caf; margin-top: 0;">Terciarios</h4>
                <p style="font-size: 0.9rem;">Mezcla de un primario y un secundario adyacente.</p>
            </div>
        </div>

        <div style="background: #1e293b; color: white; border-radius: 20px; padding: 2.5rem; margin-bottom: 3rem;">
            <h3 style="color: #d8b4fe; margin-top: 0;">🌈 Psicología del Color</h3>
            <ul style="list-style: none; padding-left: 0; display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem;">
                <li><span style="color: #f87171; font-weight: bold;">Rojo:</span> Pasión, peligro, energía, hambre.</li>
                <li><span style="color: #60a5fa; font-weight: bold;">Azul:</span> Confianza, calma, frío, tecnología.</li>
                <li><span style="color: #facc15; font-weight: bold;">Amarillo:</span> Felicidad, optimismo, atención.</li>
                <li><span style="color: #4ade80; font-weight: bold;">Verde:</span> Esperanza, naturaleza, salud.</li>
                <li><span style="color: #a855f7; font-weight: bold;">Violeta:</span> Misterio, espiritualidad, lujo.</li>
                <li><span style="color: #ffffff; font-weight: bold;">Blanco:</span> Pureza, limpieza, paz.</li>
            </ul>
        </div>

        <div style="border: 2px dashed #d8b4fe; border-radius: 16px; padding: 2rem; background: #fffbff;">
            <h4 style="color: #86198f; margin-top: 0;">💡 Armonías de Color</h4>
            <p><strong>Complementarios:</strong> Colores opuestos en el círculo cromático (Ej: Rojo y Verde). Crean un contraste máximo y vibrante.<br>
            <strong>Análogos:</strong> Colores vecinos en el círculo (Ej: Azul, Azul-Verde y Verde). Crean calma y serenidad.</p>
        </div>
    </div>
  `,
  c3: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #334155; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #15803d; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 4px solid #bcf0d0; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">🧊</span> Clase 3: Forma, Volumen y Perspectiva
        </h2>
        
        <p style="font-size: 1.15rem; margin-bottom: 2rem;">
            ¿Cómo pasamos de un círculo plano a una esfera que parece salirse del papel? El secreto reside en la comprensión de la forma y el dominio de la luz.
        </p>

        <div style="display: flex; gap: 2rem; margin-bottom: 3rem;">
            <div style="flex: 1; background: #f0fdf4; padding: 2rem; border-radius: 16px;">
                <h4 style="color: #166534; margin-top: 0;">La Forma (Bidimensional)</h4>
                <p>Es un área definida por bordes. Puede ser geométrica (círculos, cuadrados) u orgánica (formas de la naturaleza, irregulares).</p>
            </div>
            <div style="flex: 1; background: #f0fdf4; padding: 2rem; border-radius: 16px;">
                <h4 style="color: #166534; margin-top: 0;">El Volumen (Tridimensional)</h4>
                <p>Es la forma que ocupa un espacio real o sugerido mediante el uso de luces y sombras (claroscuro).</p>
            </div>
        </div>

        <h3 style="color: #14532d; font-size: 1.6rem;">📐 Introducción a la Perspectiva</h3>
        <p>La perspectiva es la técnica que simula la profundidad en una superficie plana. Fue perfeccionada durante el Renacimiento.</p>
        <div style="background: white; border: 1px solid #e2e8f0; border-radius: 12px; padding: 1.5rem; box-shadow: 0 4px 6px rgba(0,0,0,0.05);">
            <ul style="margin: 0; padding-left: 1.5rem;">
                <li style="margin-bottom: 1rem;"><strong>Línea de Horizonte:</strong> Es la línea imaginaria a la altura de nuestros ojos.</li>
                <li style="margin-bottom: 1rem;"><strong>Punto de Fuga:</strong> El lugar donde todas las líneas paralelas parecen converger.</li>
                <li style="margin-bottom: 1rem;"><strong>Escorzado:</strong> Representación de un objeto que se extiende en profundidad.</li>
            </ul>
        </div>

        <div style="margin-top: 3rem; padding: 2rem; background: #1e293b; color: white; border-radius: 16px; text-align: center;">
            <p style="font-style: italic; font-size: 1.2rem; margin: 0;">"La perspectiva es el freno y el timón de la pintura."</p>
            <p style="color: #86efac; margin-top: 0.5rem;">— Leonardo da Vinci</p>
        </div>
    </div>
  `,
  c4: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #334155; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #ea580c; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 4px solid #ffedd5; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">📜</span> Clase 4: La Textura: El Tacto de la Vista
        </h2>
        
        <p style="font-size: 1.15rem; margin-bottom: 2rem;">
            La textura añade una dimensión sensorial a la obra. Es la característica de la superficie de un objeto que podemos percibir con el tacto o con la vista.
        </p>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; margin-bottom: 3rem;">
            <div style="padding: 2rem; background: #fff7ed; border-radius: 20px; border-left: 8px solid #f97316;">
                <h4 style="color: #9a3412; margin-top: 0;">🖐️ Textura Táctil</h4>
                <p>Es aquella que podemos sentir físicamente. Se usa mucho en escultura o en pinturas con técnica de "empaste" (capas gruesas de pintura).</p>
            </div>
            <div style="padding: 2rem; background: #fff7ed; border-radius: 20px; border-left: 8px solid #f97316;">
                <h4 style="color: #9a3412; margin-top: 0;">👁️ Textura Visual</h4>
                <p>Es una ilusión. El artista "dibuja" la sensación de suavidad, rugosidad o brillo usando solo pigmentos, sin que la superficie cambie realmente.</p>
            </div>
        </div>

        <h3 style="color: #7c2d12; font-size: 1.6rem;">🎨 Técnicas Creativas de Textura</h3>
        <ul style="list-style: none; padding-left: 0;">
            <li style="margin-bottom: 1rem; padding: 1.5rem; background: white; border-radius: 12px; border: 1px solid #fed7aa;">
                <strong>Frotado (Frottage):</strong> Colocar un papel sobre una superficie rugosa y frotar con un lápiz para copiar su textura.
            </li>
            <li style="margin-bottom: 1rem; padding: 1.5rem; background: white; border-radius: 12px; border: 1px solid #fed7aa;">
                <strong>Collage:</strong> Mezclar materiales reales (cartón, arena, tela) para crear texturas táctiles reales sobre el lienzo.
            </li>
            <li style="margin-bottom: 1rem; padding: 1.5rem; background: white; border-radius: 12px; border: 1px solid #fed7aa;">
                <strong>Esgrafiado:</strong> Raspar una capa de pintura húmeda para revelar otra de color diferente que está debajo.
            </li>
        </ul>
    </div>
  `,
  c5: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #334155; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #1e1b4b; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 4px solid #cbd5e1; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">🖼️</span> Clase 5: Composición: El Orden del Caos
        </h2>
        
        <p style="font-size: 1.15rem; margin-bottom: 2rem;">
            ¿Por qué algunas imágenes son más atractivas que otras? La respuesta está en la <strong>composición</strong>: la organización de los elementos en el plano para crear una unidad coherente y estética.
        </p>

        <div style="background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%); border-radius: 24px; padding: 3rem; margin-bottom: 3rem; border: 1px solid #e2e8f0;">
            <h3 style="color: #0f172a; margin-top: 0; font-size: 1.5rem; text-align: center; margin-bottom: 2rem;">Principios Maestros de Composición</h3>
            
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2.5rem;">
                <div>
                    <h4 style="color: #1e40af;">📏 La Regla de los Tercios</h4>
                    <p style="font-size: 0.95rem;">Divide tu imagen en una cuadrícula de 3x3. Colocar los puntos de interés en las intersecciones genera una imagen mucho más dinámica que centrar todo.</p>
                </div>
                <div>
                    <h4 style="color: #1e40af;">⚖️ El Equilibrio</h4>
                    <p style="font-size: 0.95rem;">Puede ser <strong>Simétrico</strong> (idéntico en ambos lados, genera calma) o <strong>Asimétrico</strong> (pesos diferentes que se compensan, genera interés).</p>
                </div>
                <div>
                    <h4 style="color: #1e40af;">🥁 El Ritmo</h4>
                    <p style="font-size: 0.95rem;">La repetición secuencial de formas, colores o líneas que guía el movimiento de la mirada a través de la obra.</p>
                </div>
                <div>
                    <h4 style="color: #1e40af;">🌟 El Centro de Interés</h4>
                    <p style="font-size: 0.95rem;">El lugar de la obra que atrae la mirada primero, mediante el uso de contraste, color o posición.</p>
                </div>
            </div>
        </div>

        <div style="padding: 2rem; background: #fffbeb; border-radius: 16px; border-left: 10px solid #f59e0b;">
            <h4 style="margin-top: 0; color: #92400e;">⚠️ Dato Maestro</h4>
            <p style="margin-bottom: 0;">"Aprende las reglas como un profesional para que puedas romperlas como un artista." — Pablo Picasso. La composición no es una jaula, es un lenguaje.</p>
        </div>
    </div>
  `
};

const QUESTIONS = {
  c1: {
    ex: [
      { text: "¿Cuál es el elemento plástico más pequeño?", options: ["La línea", "El plano", "El punto", "El volumen"], answer: "C", order: 1 },
      { text: "¿Qué sensación transmite una línea horizontal?", options: ["Dinamismo", "Calma y estabilidad", "Altura y fuerza", "Tensión"], answer: "B", order: 2 },
      { text: "La técnica de crear imágenes solo usando puntos se llama:", options: ["Pintura", "Puntillismo", "Sombreado", "Escultura"], answer: "B", order: 3 },
      { text: "¿Qué tipo de línea genera más sensación de movimiento?", options: ["Vertical", "Horizontal", "Diagonal", "Recta"], answer: "C", order: 4 },
      { text: "Según Kandinski, el punto es el resultado del primer contacto entre:", options: ["Dos colores", "Pincel y agua", "Instrumento y superficie", "Luz y sombra"], answer: "C", order: 5 },
      { text: "Una línea curva transmite principalmente:", options: ["Rigidez", "Suavidad y fluidez", "Inmovilidad", "Violencia"], answer: "B", order: 6 },
      { text: "¿Qué sucede cuando los puntos están muy juntos en un dibujo?", options: ["Se ve más claro", "Se genera una sensación de sombra", "No cambia nada", "Se borra el dibujo"], answer: "B", order: 7 },
      { text: "La línea permite al artista definir:", options: ["Solo el color", "El contorno de las formas", "El peso de la obra", "El precio"], answer: "B", order: 8 },
      { text: "Si una línea es muy gruesa y fuerte, transmite:", options: ["Fragilidad", "Energía y dureza", "Paz", "Inexistencia"], answer: "B", order: 9 },
      { text: "¿Qué artista es famoso por el uso maestro del puntillismo?", options: ["Dalí", "Van Gogh", "Georges Seurat", "Picasso"], answer: "C", order: 10 }
    ],
    exam: [
      { text: "En el dibujo artístico, el 'valor' de una línea se refiere a:", options: ["Su precio", "Su grosor y expresividad", "Su longitud", "Su ubicación"], answer: "B", order: 1 },
      { text: "El conjunto de líneas que forman una superficie se denomina:", options: ["Plano", "Punto", "Estructura", "Marco"], answer: "A", order: 2 },
      { text: "¿Qué sensación espacial puede generar el punto?", options: ["Profundidad (lejano o cercano)", "Solo altura", "Solo ancho", "Ninguna"], answer: "A", order: 3 },
      { text: "Las líneas quebradas o en zigzag transmiten:", options: ["Monotonía", "Peligro o excitación", "Aburrimiento", "Sueño"], answer: "B", order: 4 },
      { text: "Un punto en el centro de un formato cuadrado genera:", options: ["Desequilibrio", "Equilibrio absoluto", "Movimiento extremo", "Tristeza"], answer: "B", order: 5 },
      { text: "¿Qué técnica usa líneas muy juntas para crear sombras?", options: ["Trama (Hatching)", "Difuminado", "Acuarela", "Collage"], answer: "A", order: 6 },
      { text: "La línea vertical en arquitectura evoca:", options: ["Pereza", "Espiritualidad y elevación", "Sueño", "Velocidad"], answer: "B", order: 7 },
      { text: "¿Qué elemento es fundamental para guiar la mirada del espectador?", options: ["El pegamento", "La línea", "El marco", "El título"], answer: "B", order: 8 },
      { text: "Seurat mezclaba los colores en:", options: ["La paleta", "El ojo del espectador", "Un recipiente", "El pincel"], answer: "B", order: 9 },
      { text: "El lenguaje visual se basa en:", options: ["Solo palabras", "Elementos plásticos y su organización", "Matemáticas puras", "Sonidos musicales"], answer: "B", order: 10 }
    ]
  },
  c2: {
    ex: [
      { text: "¿Cuáles son los colores primarios?", options: ["Rojo, Verde, Azul", "Rojo, Amarillo, Azul", "Cyan, Magenta, Amarillo", "Blanco, Negro, Gris"], answer: "B", order: 1 },
      { text: "¿Qué color se obtiene mezclando Amarillo y Azul?", options: ["Naranja", "Violeta", "Verde", "Marrón"], answer: "C", order: 2 },
      { text: "¿Qué emoción transmite generalmente el color Azul?", options: ["Ira", "Calma y confianza", "Miedo", "Hambre"], answer: "B", order: 3 },
      { text: "Los colores secundarios se obtienen de:", options: ["Mezclar tres primarios", "Mezclar dos primarios", "Mezclar blanco y negro", "La luz del sol directamente"], answer: "B", order: 4 },
      { text: "El color que transmite energía, pasión y peligro es:", options: ["Azul", "Blanco", "Rojo", "Verde"], answer: "C", order: 5 },
      { text: "Un color análogo es aquel que:", options: ["Es el opuesto en el círculo", "Es vecino en el círculo cromático", "No tiene color", "Es muy brillante"], answer: "B", order: 6 },
      { text: "¿Cuál es el color complementario del Rojo?", options: ["Amarillo", "Azul", "Verde", "Naranja"], answer: "C", order: 7 },
      { text: "El color que simboliza pureza y limpieza es el:", options: ["Negro", "Blanco", "Gris", "Marrón"], answer: "B", order: 8 },
      { text: "¿Cómo se llama el gráfico circular que ordena los colores?", options: ["Cuadro de color", "Círculo Cromático", "Mapa estético", "Tabla de pigmentos"], answer: "B", order: 9 },
      { text: "Los colores Cálidos (Rojo, Naranja, Amarillo) evocan:", options: ["Frío y hielo", "Sol y fuego", "Noche y luna", "Agua profunda"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "¿Qué es la saturación de un color?", options: ["Su peso", "Su grado de pureza o intensidad", "Su brillo", "Su nombre"], answer: "B", order: 1 },
      { text: "¿Cuál es la armonía que usa colores opuestos para crear impacto?", options: ["Análoga", "Monocromática", "Complementaria", "Triádica"], answer: "C", order: 2 },
      { text: "El color 'Violeta' es la mezcla de:", options: ["Rojo y Amarillo", "Azul y Verde", "Rojo y Azul", "Amarillo y Azul"], answer: "C", order: 3 },
      { text: "La psicología del color se aplica principalmente en:", options: ["Matemáticas", "Publicidad y Diseño", "Contabilidad", "Geología"], answer: "B", order: 4 },
      { text: "Si quiero transmitir calma en un dormitorio, usaría colores:", options: ["Cálidos e intensos", "Fríos y análogos (como azules/verdes)", "Negro y Gris", "Rojo eléctrico"], answer: "B", order: 5 },
      { text: "Los niveles de 'Valor' en el color se refieren a:", options: ["El precio del pigmento", "La claridad u oscuridad (luminosidad)", "La marca de la pintura", "El tamaño del bote"], answer: "B", order: 6 },
      { text: "¿Qué sucede si mezclamos los tres colores primarios?", options: ["Sale blanco", "Sale un color neutro o grisáceo/marrón", "Sale neón", "Explotan"], answer: "B", order: 7 },
      { text: "El color que suele representar el misterio y la elegancia es el:", options: ["Blanco", "Negro", "Rosa", "Cian"], answer: "B", order: 8 },
      { text: "Un esquema de color 'Monocromático' usa:", options: ["Muchos colores diferentes", "Varias intensidades de un solo color", "Solo blanco", "Solo primarios"], answer: "B", order: 9 },
      { text: "El color anaranjado es un color:", options: ["Primario", "Secundario", "Terciario", "Neutro"], answer: "B", order: 10 }
    ]
  },
  c3: {
    ex: [
      { text: "¿Qué elemento artístico tiene 3 dimensiones (largo, ancho y profundidad)?", options: ["Punto", "Línea", "Volumen", "Plano"], answer: "C", order: 1 },
      { text: "Una forma 'orgánica' es aquella que:", options: ["Es un cuadrado perfecto", "Representa formas de la naturaleza e irregulares", "Usa reglas y compás", "Es mecánica"], answer: "B", order: 2 },
      { text: "La técnica de luces y sombras para crear volumen se llama:", options: ["Difuminado", "Claroscuro", "Estampado", "Puntillismo"], answer: "B", order: 3 },
      { text: "En perspectiva, el lugar de convergencia se llama:", options: ["Punto de salida", "Punto de fuga", "Punto final", "Origen"], answer: "B", order: 4 },
      { text: "¿A qué altura se encuentra la Línea de Horizonte?", options: ["En el suelo", "En el cielo", "A la altura de los ojos del espectador", "No existe"], answer: "C", order: 5 },
      { text: "Un cubo es una forma:", options: ["Bidimensional", "Tridimensional", "Unidimensional", "Irreal"], answer: "B", order: 6 },
      { text: "¿Quién perfeccionó la perspectiva en el Renacimiento?", options: ["Artistas egipcios", "Pintores medievales", "Genios como Da Vinci y Brunelleschi", "Pintores rupestres"], answer: "C", order: 7 },
      { text: "La perspectiva simula la profundidad en una superficie:", options: ["Rugosa", "Plana", "Esférica", "Líquida"], answer: "B", order: 8 },
      { text: "Una forma geométrica básica es:", options: ["Una nube", "Un triángulo", "Una mancha", "Una raíz"], answer: "B", order: 9 },
      { text: "El volumen sugerido en una hoja de papel es una:", options: ["Ilusión óptica", "Realidad física", "Falla técnica", "Escultura"], answer: "A", order: 10 }
    ],
    exam: [
      { text: "El 'Escorzado' es la representación de un objeto que:", options: ["Está en primer plano", "Se extiende en profundidad hacia el espectador", "No tiene forma", "Es muy plano"], answer: "B", order: 1 },
      { text: "La perspectiva con un solo punto de fuga se llama:", options: ["Paralela o frontal", "Oblicua", "Aérea", "Esférica"], answer: "A", order: 2 },
      { text: "¿Qué sucede con los objetos en el dibujo a medida que se alejan hacia el punto de fuga?", options: ["Se ven más grandes", "Se ven más pequeños", "Cambian de color a rojo", "No cambian"], answer: "B", order: 3 },
      { text: "El claroscuro fue una técnica llevada al extremo por:", options: ["Picasso", "Caravaggio", "Miro", "Mondrian"], answer: "B", order: 4 },
      { text: "Una forma tridimensional tiene:", options: ["Solo sombra", "Masa y ocupa un espacio", "Solo luz", "Solo color"], answer: "B", order: 5 },
      { text: "¿Qué tipo de formas transmiten orden y lógica?", options: ["Orgánicas", "Geométricas", "Abstractas", "Difusas"], answer: "B", order: 6 },
      { text: "En una pintura, el 'primer plano' es lo que está:", options: ["Más lejos", "Más cerca del espectador", "En el centro", "En el marco"], answer: "B", order: 7 },
      { text: "La luz lateral en un objeto permite resaltar su:", options: ["Transparencia", "Textura y volumen", "Invisibilidad", "Nombre"], answer: "B", order: 8 },
      { text: "Un cilindro es la versión tridimensional de un:", options: ["Cuadrado", "Rectángulo/Círculo", "Triángulo", "Punto"], answer: "B", order: 9 },
      { text: "La perspectiva aérea o atmosférica produce sensación de lejanía mediante:", options: ["Líneas negras", "Colores más claros y azulados/difusos", "Brillos intensos", "Puntos rojos"], answer: "B", order: 10 }
    ]
  },
  c4: {
    ex: [
      { text: "¿Qué sentido nos permite percibir la textura táctil?", options: ["Oído", "Vista", "Tacto", "Gusto"], answer: "C", order: 1 },
      { text: "La textura que es una ilusión creada por el dibujo se llama:", options: ["Textura real", "Textura visual", "Textura áspera", "Textura líquida"], answer: "B", order: 2 },
      { text: "La técnica de frotar un papel sobre una superficie se llama:", options: ["Esgrafiado", "Frottage", "Collage", "Acuarela"], answer: "B", order: 3 },
      { text: "Mezclar materiales reales (arena, tela) en una obra es:", options: ["Un error", "Técnica de Collage o textura táctil", "Aburrido", "Escultura"], answer: "B", order: 4 },
      { text: "¿Qué artista usaba 'empastes' (textura táctil) muy fuertes?", options: ["Van Gogh", "Mondrian", "Malevich", "Dalí"], answer: "A", order: 5 },
      { text: "El esgrafiado consiste en:", options: ["Pintar con dedos", "Raspar capas de pintura", "Pegar papeles", "Quemar el lienzo"], answer: "B", order: 6 },
      { text: "¿Qué transmite una textura muy rugosa y áspera?", options: ["Suavidad", "Dureza y rusticidad", "Paz profunda", "Tranquilidad"], answer: "B", order: 7 },
      { text: "La textura visual se apoya mucho en el uso de:", options: ["Solo agua", "Sombras, líneas y contrastes", "Sonidos", "Pegamento"], answer: "B", order: 8 },
      { text: "Un vidrio tiene una textura visual de tipo:", options: ["Rugosa", "Lisa y brillante", "Peluda", "Áspera"], answer: "B", order: 9 },
      { text: "El 'collage' fue una técnica impulsada por:", options: ["Egipcios", "Cubistas como Picasso", "Pintores rupestres", "Escritores"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "La textura táctil es fundamental en la disciplina de:", options: ["Música", "Escultura", "Poesía", "Cine"], answer: "B", order: 1 },
      { text: "En la pintura hiperrealista, la textura visual es:", options: ["Inexistente", "Casi indistinguible de la realidad", "Muy tosca", "Un desastre"], answer: "B", order: 2 },
      { text: "¿Qué material daría una textura táctil de suavidad?", options: ["Papel de lija", "Seda o terciopelo", "Piedras", "Aserrín"], answer: "B", order: 3 },
      { text: "El frottage fue popularizado por el artista surrealista:", options: ["Salvador Dalí", "Max Ernst", "Joan Miró", "Frida Kahlo"], answer: "B", order: 4 },
      { text: "¿Qué efecto visual produce la repetición de puntos finos?", options: ["Textura de tela o grano", "Invisibilidad", "Agua", "Fuego"], answer: "A", order: 5 },
      { text: "Una textura visual de madera se logra usando:", options: ["Solo azul", "Vetas y nudos dibujados", "Líneas circulares", "Nada"], answer: "B", order: 6 },
      { text: "El 'empaste' es:", options: ["Capa fina de acuarela", "Capa gruesa de pintura con relieve", "Un tipo de lápiz", "El marco del cuadro"], answer: "B", order: 7 },
      { text: "La textura añade a la obra un carácter:", options: ["Solo aburrido", "Expresivo y sensorial", "Matemático", "Inútil"], answer: "B", order: 8 },
      { text: "Dibujar la suavidad de un gato requiere técnica de:", options: ["Textura visual", "Textura táctil", "Solo color rojo", "Regla"], answer: "A", order: 9 },
      { text: "Los contrastes de textura pueden usarse para:", options: ["Borrar la obra", "Resaltar el centro de interés", "Bajar el precio", "Cerrar los ojos"], answer: "B", order: 10 }
    ]
  },
  c5: {
    ex: [
      { text: "¿Qué es la composición en el arte?", options: ["El pegamento del lienzo", "La organización de elementos en el espacio", "El nombre del artista", "La mezcla de pinturas"], answer: "B", order: 1 },
      { text: "La 'Regla de los Tercios' divide el formato en una cuadrícula de:", options: ["2x2", "3x3", "4x4", "5x5"], answer: "B", order: 2 },
      { text: "¿Qué tipo de equilibrio es idéntico a ambos lados del eje?", options: ["Asimétrico", "Simétrico", "Radial", "Caótico"], answer: "B", order: 3 },
      { text: "El 'Ritmo' en una obra se logra mediante:", options: ["El silencio", "La repetición de elementos", "Usar solo un punto", "No pintar nada"], answer: "B", order: 4 },
      { text: "¿Cuál es el objetivo del 'Centro de Interés'?", options: ["Confundir al espectador", "Atraer la mirada hacia un punto clave", "Estar siempre en la esquina derecha", "Ser invisible"], answer: "B", order: 5 },
      { text: "Una composición asimétrica transmite más:", options: ["Aburrimiento", "Dinamismo e interés visual", "Rigidez extrema", "Monotonía"], answer: "B", order: 6 },
      { text: "El equilibrio radial se organiza respecto a:", options: ["Un punto central", "Una línea arriba", "Una esquina", "Nada"], answer: "A", order: 7 },
      { text: "La composición 'cerrada' dirige la mirada hacia:", options: ["Fuera del cuadro", "El interior de la obra", "El techo", "El suelo"], answer: "B", order: 8 },
      { text: "El contraste de color puede usarse para crear:", options: ["Sueño", "Un foco de atención", "Tristeza", "Invisibilidad"], answer: "B", order: 9 },
      { text: "¿Qué dijo Picasso sobre las reglas del arte?", options: ["No existen", "Aprenderlas para poder romperlas", "Seguirlas siempre", "Son para tontos"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "En la Regla de los Tercios, los puntos de interés están en:", options: ["Cualquier lado", "Las intersecciones de las líneas", "Solo en el centro", "En los bordes externos"], answer: "B", order: 1 },
      { text: "Una composición con exceso de elementos genera:", options: ["Calma", "Saturación o caos visual", "Espiritualidad", "Invisibilidad"], answer: "B", order: 2 },
      { text: "El equilibrio simétrico suele asociarse con:", options: ["Inestabilidad", "Orden, paz y solemnidad", "Velocidad", "Modernidad"], answer: "B", order: 3 },
      { text: "¿Qué principio compositivo genera sensación de movimiento?", options: ["Estatismo", "El Ritmo", "La simetría perfecta", "El marco"], answer: "B", order: 4 },
      { text: "La unidad en una obra significa que:", options: ["Solo hay un objeto", "Todos los elementos funcionan como un todo", "Solo hay un color", "Se usó solo un pincel"], answer: "B", order: 5 },
      { text: "El 'peso visual' de un elemento depende de:", options: ["Su peso en kg", "Su color, tamaño y posición", "Su precio", "La marca"], answer: "B", order: 6 },
      { text: "Una composición 'abierta' sugiere que:", options: ["Todo termina en el cuadro", "La escena continúa fuera de los bordes", "El museo está cerrado", "La pintura se ha caído"], answer: "B", order: 7 },
      { text: "El 'espacio negativo' es:", options: ["Un espacio de mala suerte", "El área vacía alrededor de los objetos", "El fondo negro", "Un error del artista"], answer: "B", order: 8 },
      { text: "La proporción áurea se basa en:", options: ["Azar", "Relaciones matemáticas de la naturaleza", "Solo oro", "Líneas rectas"], answer: "B", order: 9 },
      { text: "Para resaltar un objeto pequeño en una obra grande, se puede usar:", options: ["Contraste de color intenso", "Esconderlo", "Pintarlo de gris", "Ponerlo fuera"], answer: "A", order: 10 }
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
    console.log('🚀 Iniciando Carga de Arte y Cultura Semana 1: FUNDAMENTOS VISUALES...');
    
    await updateLesson(client, 1, 1, THEORIES.c1, 'Clase 1: El Punto y la Línea: El Génesis de la Forma', QUESTIONS.c1);
    await updateLesson(client, 1, 2, THEORIES.c2, 'Clase 2: El Color: Teoría, Psicología y Armonías', QUESTIONS.c2);
    await updateLesson(client, 1, 3, THEORIES.c3, 'Clase 3: Forma, Volumen y el Misterio de la Perspectiva', QUESTIONS.c3);
    await updateLesson(client, 1, 4, THEORIES.c4, 'Clase 4: La Textura: El Tacto a través de la Mirada', QUESTIONS.c4);
    await updateLesson(client, 1, 5, THEORIES.c5, 'Clase 5: Composición: El Orden Dinámico en el Arte', QUESTIONS.c5);

    console.log('✅ ARTE Y CULTURA SEMANA 1 COMPLETADA CON ÉXITO.');
  } catch (err) {
    console.error('❌ Error general durante el proceso:', err.message);
  } finally {
    client.release();
    await pool.end();
  }
}

populate();
