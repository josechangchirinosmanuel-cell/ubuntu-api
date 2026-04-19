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
            <span style="font-size: 2.5rem;">🎭</span> Clase 1: Vanguardias del Siglo XX: La Ruptura
        </h2>
        
        <p style="font-size: 1.15rem; margin-bottom: 2rem;">
            A inicios del siglo XX, el arte dio un giro radical. Los artistas dejaron de intentar copiar la realidad "tal cual es" para explorar nuevas formas de ver el mundo: desde los sueños hasta la descomposición geométrica.
        </p>

        <div style="background: linear-gradient(135deg, #f5f3ff 0%, #ede9fe 100%); border-radius: 24px; padding: 2.5rem; margin-bottom: 3rem; border: 1px solid #ddd6fe;">
            <h3 style="color: #5b21b6; margin-top: 0; font-size: 1.6rem; border-left: 5px solid #8b5cf6; padding-left: 1rem;">1. El Cubismo: Geometrizando la Realidad</h3>
            <p>Liderado por <strong>Pablo Picasso</strong>, el cubismo propone ver un objeto desde múltiples puntos de vista al mismo tiempo, rompiendo la perspectiva tradicional.</p>
        </div>

        <div style="background: white; border-radius: 20px; padding: 2.5rem; margin-bottom: 3rem; box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.05); border: 1px solid #e2e8f0;">
            <h3 style="color: #1e1b4b; margin-top: 0; font-size: 1.6rem;">2. El Surrealismo: El Mundo de los Sueños</h3>
            <p>Los artistas surrealistas, como <strong>Salvador Dalí</strong>, buscaban liberar el subconsciente. Pintaban escenas ilógicas, extrañas y oníricas con un realismo fotográfico.</p>
            <div style="margin-top: 1.5rem; padding: 1rem; border-left: 4px solid #c026d3; background: #fdf4ff;">
                "La pintura es un autorretrato del subconsciente."
            </div>
        </div>

        <h3 style="color: #0f172a; font-size: 1.7rem;">Principales 'Ismos'</h3>
        <ul style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; padding-left: 0; list-style: none;">
            <li style="padding: 1rem; background: #f8fafc; border-radius: 12px;"><strong>Fauvismo:</strong> Colores intensos y arbitrarios (fieras).</li>
            <li style="padding: 1rem; background: #f8fafc; border-radius: 12px;"><strong>Futurismo:</strong> Alabanza a la velocidad y las máquinas.</li>
            <li style="padding: 1rem; background: #f8fafc; border-radius: 12px;"><strong>Expresionismo:</strong> Deformación de la realidad para expresar sentimientos.</li>
            <li style="padding: 1rem; background: #f8fafc; border-radius: 12px;"><strong>Abstracción:</strong> Arte que no representa objetos reconocibles.</li>
        </ul>
    </div>
  `,
  c2: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #334155; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #166534; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 4px solid #bbf7d0; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">💡</span> Clase 2: Arte Conceptual: El Triunfo de la Idea
        </h2>
        
        <p style="font-size: 1.15rem; margin-bottom: 2rem;">
            En el arte conceptual, el proceso y la <strong>idea</strong> son más importantes que la obra física final. El artista no busca deleitar la vista, sino desafiar el pensamiento del espectador.
        </p>

        <div style="background: #f0fdf4; border-radius: 20px; padding: 2.5rem; margin-bottom: 3rem; border: 1px solid #dcfce7;">
            <h3 style="color: #14532d; margin-top: 0;">1. ¿Qué es una obra conceptual?</h3>
            <p>Es aquella donde el material (pintura, piedra, metal) es solo un vehículo para transmitir un mensaje o un concepto. A veces, la obra ni siquiera existe físicamente, solo existe como una instrucción.</p>
        </div>

        <div style="padding: 2.5rem; background: #1e293b; color: white; border-radius: 20px; margin-bottom: 3rem;">
            <h4 style="color: #86efac; margin-top:0;">🚽 El Hito de Marcel Duchamp</h4>
            <p>Duchamp presentó un urinario como una escultura titulada "Fuente". Con esto, demostró que un objeto común se convierte en arte simplemente porque el artista lo elige y lo coloca en un contexto artístico (Ready-made).</p>
        </div>

        <h3 style="color: #14532d; font-size: 1.6rem;">🎯 Manifestaciones Contemporáneas</h3>
        <ul style="list-style: none; padding-left: 0;">
            <li style="margin-bottom: 1rem; padding: 1.5rem; background: white; border-radius: 12px; border: 1px solid #e2e8f0;">
                <strong>Performance:</strong> El cuerpo del artista es la obra y el tiempo es el lienzo.
            </li>
            <li style="margin-bottom: 1rem; padding: 1.5rem; background: white; border-radius: 12px; border: 1px solid #e2e8f0;">
                <strong>Instalación:</strong> Obras creadas para un espacio específico que el espectador puede recorrer.
            </li>
            <li style="margin-bottom: 1rem; padding: 1.5rem; background: white; border-radius: 12px; border: 1px solid #e2e8f0;">
                <strong>Land Art:</strong> El artista interviene la naturaleza (desiertos, lagos, campos) a gran escala.
            </li>
        </ul>
    </div>
  `,
  c3: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #334155; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #ea580c; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 4px solid #ffedd5; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">📸</span> Clase 3: Fotografía Artística: Capturando el Tiempo
        </h2>
        
        <p style="font-size: 1.15rem; margin-bottom: 2rem;">
            La fotografía nació como un invento científico para documentar la realidad, pero rápidamente se convirtió en una de las formas de arte más poderosas para comunicar emociones y visiones personales.
        </p>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; margin-bottom: 3rem;">
            <div style="padding: 2rem; background: #fff7ed; border-radius: 20px; border-left: 8px solid #f97316;">
                <h4 style="color: #9a3412; margin-top: 0;">🎞️ La Composición Fotográfica</h4>
                <p>Al igual que en la pintura, el fotógrafo usa la regla de los tercios, el encuadre y la luz para guiar la mirada.</p>
            </div>
            <div style="padding: 2rem; background: #fff7ed; border-radius: 20px; border-left: 8px solid #f97316;">
                <h4 style="color: #9a3412; margin-top: 0;">🌓 El Dominio de la Luz</h4>
                <p>La palabra fotografía significa "escribir con luz". El contraste entre luces y sombras crea la narrativa.</p>
            </div>
        </div>

        <h3 style="color: #7c2d12; font-size: 1.6rem;">📷 Géneros Fotográficos</h3>
        <ul>
            <li><strong>Retrato:</strong> Capturar la esencia y alma de una persona.</li>
            <li><strong>Paisaje:</strong> La inmensidad de la naturaleza o el entorno urbano.</li>
            <li><strong>Fotoperiodismo:</strong> Contar historias reales y denunciar injusticias sociales.</li>
            <li><strong>Fotografía Narrativa/Surrealista:</strong> Crear escenas planeadas que parecen sueños.</li>
        <li><strong>Macro:</strong> Mostrar los detalles invisibles al ojo humano.</li>
        </ul>
    </div>
  `,
  c4: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #334155; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #0d9488; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 4px solid #ccfbf1; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">💻</span> Clase 4: Arte Digital: La Frontera de los Píxeles
        </h2>
        
        <p style="font-size: 1.15rem; margin-bottom: 2rem;">
            Hoy en día, el lienzo ya no es solo de tela, sino de píxeles. El arte digital utiliza computadoras, tabletas gráficas e inteligencia artificial para crear mundos antes imposibles de imaginar.
        </p>

        <div style="background: #f0fdfa; border-radius: 24px; padding: 2.5rem; border: 1px solid #5eead4; margin-bottom: 3rem;">
            <h3 style="color: #0f766e; margin-top: 0;">🎨 ¿Qué es el Arte Digital?</h3>
            <p>Es cualquier obra artística creada o presentada mediante tecnología digital. Se divide en muchas ramas:</p>
            <ul style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem; list-style: none; padding-left: 0;">
                <li style="padding: 1rem; background: white; border-radius: 12px; border: 1px solid #99f6e4;"><strong>Pintura Digital:</strong> Simula pinceles y óleos en una tableta.</li>
                <li style="padding: 1rem; background: white; border-radius: 12px; border: 1px solid #99f6e4;"><strong>Modelado 3D:</strong> Esculturas virtuales para cine y videojuegos.</li>
                <li style="padding: 1rem; background: white; border-radius: 12px; border: 1px solid #99f6e4;"><strong>Arte Generativo:</strong> El código crea la obra por sí solo.</li>
                <li style="padding: 1rem; background: white; border-radius: 12px; border: 1px solid #99f6e4;"><strong>Pixel Art:</strong> Estética retro basada en el control del píxel.</li>
            </ul>
        </div>

        <div style="padding: 2rem; background: #111827; color: #10b981; border-radius: 16px; border: 1px solid #374151;">
            <h4 style="margin-top: 0; color: #34d399;">🌐 Arte en la Nube y NFT</h4>
            <p style="color: #9ca3af;">La tecnología blockchain ha permitido que el arte digital sea "único" y coleccionable, cambiando el mercado del arte para siempre.</p>
        </div>
    </div>
  `,
  c5: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #334155; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #1e1b4b; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 4px solid #cbd5e1; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">🏙️</span> Clase 5: El Arte en la Sociedad: Muralismo y Calle
        </h2>
        
        <p style="font-size: 1.15rem; margin-bottom: 2rem;">
            El arte ha salido de los museos para encontrarse con la gente en su día a día. El muralismo y el arte urbano son poderosas herramientas de transformación social e identidad cultural.
        </p>

        <div style="background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%); border-radius: 20px; padding: 2.5rem; border: 1px solid #e2e8f0; margin-bottom: 3rem;">
            <h3 style="color: #0f172a; margin-top: 0;">1. El Muralismo: Arte para todos</h3>
            <p>Se diferencia del cuadro pequeño porque es monumental. Grandes exponentes como los mexicanos Rivera, Orozco y Siqueiros usaron los muros para contar la historia de su pueblo y educar a las masas.</p>
        </div>

        <h3 style="color: #0f172a; font-size: 1.6rem;">👟 Arte Urbano (Street Art)</h3>
        <p>A diferencia del muralismo tradicional, el arte urbano suele ser espontáneo, rápido y a veces crítico con el sistema.</p>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem;">
            <div style="background: white; border: 1px solid #e2e8f0; border-radius: 12px; padding: 1.5rem;">
                <strong>Graffiti:</strong> Basado en el rotulado de nombres y el estilo gráfico de letras.
            </div>
            <div style="background: white; border: 1px solid #e2e8f0; border-radius: 12px; padding: 1.5rem;">
                <strong>Stencil (Estencil):</strong> Uso de plantillas para repetir imágenes icónicas (Famoso por Banksy).
            </div>
        </div>

        <div style="margin-top: 3rem; padding: 2rem; background: #fffdf2; border-radius: 16px; border-left: 10px solid #fbbf24;">
            <h4 style="margin-top: 0; color: #92400e;">💡 Reflexión Final</h4>
            <p style="margin-bottom: 0;">"El arte no es un espejo para reflejar la realidad, sino un martillo para darle forma." — Bertolt Brecht. El arte urbano tiene el poder de embellecer ciudades y dar voz a quienes no la tienen.</p>
        </div>
    </div>
  `
};

const QUESTIONS = {
  c1: {
    ex: [
      { text: "¿A qué vanguardia artística pertenece Pablo Picasso?", options: ["Surrealismo", "Pop Art", "Cubismo", "Renacimiento"], answer: "C", order: 1 },
      { text: "¿Qué buscaban los artistas surrealistas como Salvador Dalí?", options: ["Pintar solo reyes", "Pintar el mundo de los sueños y el subconsciente", "Dibujar máquinas", "Cerrar los museos"], answer: "B", order: 2 },
      { text: "El cubismo se caracteriza por representar los objetos desde:", options: ["Un solo lado", "Múltiples puntos de vista simultáneos", "La oscuridad total", "El microscopio"], answer: "B", order: 3 },
      { text: "La vanguardia que alababa la velocidad y las máquinas se llama:", options: ["Dadaísmo", "Futurismo", "Impresionismo", "Arte Rupestre"], answer: "B", order: 4 },
      { text: "¿Qué artista es famoso por sus pinturas de 'relojes blandos'?", options: ["Joan Miró", "Salvador Dalí", "Frida Kahlo", "Diego Rivera"], answer: "B", order: 5 },
      { text: "El Fauvismo es conocido por el uso de:", options: ["Colores apagados", "Colores intensos y arbitrarios (fauves = fieras)", "Solo blanco y negro", "Solo lápiz"], answer: "B", order: 6 },
      { text: "La técnica del 'collage' fue una gran innovación de los:", options: ["Egipcios", "Cubistas", "Griegos", "Impresionistas"], answer: "B", order: 7 },
      { text: "¿Cuál fue el principal objetivo de las Vanguardias?", options: ["Seguir la tradición", "Rompimiento con el arte tradicional del pasado", "Pintar solo paisajes", "Hacer todo más caro"], answer: "B", order: 8 },
      { text: "El Pop Art se inspira principalmente en:", options: ["Los sueños", "La publicidad y la cultura de masas", "La prehistoria", "La religión"], answer: "B", order: 9 },
      { text: "¿Qué significa el término 'Ismos' en el arte?", options: ["Sonídos", "Tendencias o movimientos de vanguardia", "Países", "Colores"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "La obra 'Guernica' de Picasso es una crítica a:", options: ["La contaminación", "El horror de la guerra", "La tecnología", "La comida rápida"], answer: "B", order: 1 },
      { text: "El 'Dadaísmo' nació como una respuesta de:", options: ["Amor a la burguesía", "Anti-arte y absurdo contra la lógica racional", "Paz profunda", "Respeto a las reglas"], answer: "B", order: 2 },
      { text: "Mondrian es el máximo exponente de la abstracción:", options: ["Lírica", "Geométrica (Neoplasticismo)", "Surrealista", "Orgánica"], answer: "B", order: 3 },
      { text: "¿Qué buscaba el Expresionismo alemán?", options: ["Pintar cosas bonitas", "Deformar la realidad para expresar sentimientos internos", "Usar solo regla", "Ser invisible"], answer: "B", order: 4 },
      { text: "El término 'Surrealismo' significa:", options: ["Debajo de la realidad", "Por encima o más allá de la realidad", "Cerca de la realidad", "Sin realidad"], answer: "B", order: 5 },
      { text: "¿Qué artista fundó junto con Picasso el Cubismo?", options: ["Georges Braque", "Claude Monet", "Leonardo", "Rembrandt"], answer: "A", order: 6 },
      { text: "El arte abstracto abandona la representación de:", options: ["Colores", "Figuras y objetos reconocibles", "Emociones", "Líneas"], answer: "B", order: 7 },
      { text: "La pintura 'El Grito' de Munch es un antecedente de la corriente:", options: ["Cubista", "Expresionista", "Pop Art", "Renacentista"], answer: "B", order: 8 },
      { text: "Vassily Kandinsky es considerado el pionero de:", options: ["La fotografía", "La pintura abstracta", "El cine", "La escultura"], answer: "B", order: 9 },
      { text: "Los surrealistas usaban una técnica de escritura y dibujo sin pensar llamada:", options: ["Cálculo", "Automatismo", "Dictado", "Copia"], answer: "B", order: 10 }
    ]
  },
  c2: {
    ex: [
      { text: "En el arte conceptual, ¿qué es lo más importante?", options: ["El marco del cuadro", "La idea o el concepto", "El precio de la pintura", "El tamaño de la obra"], answer: "B", order: 1 },
      { text: "¿Quién presentó un urinario como una obra de arte titulada 'Fuente'?", options: ["Picasso", "Marcel Duchamp", "Dalí", "Van Gogh"], answer: "B", order: 2 },
      { text: "¿Cómo se llama el estilo de usar objetos comunes directamente como arte?", options: ["Realismo", "Ready-made", "Óleo", "Xilografía"], answer: "B", order: 3 },
      { text: "Una obra de arte que se crea para un espacio específico se llama:", options: ["Escultura móvil", "Instalación", "Retrato", "Paisaje"], answer: "B", order: 4 },
      { text: "¿Qué es una performance en el arte?", options: ["Un tipo de pincel", "Una acción artística con el cuerpo y el tiempo", "Un color", "Una forma de vender cuadros"], answer: "B", order: 5 },
      { text: "El arte conceptual busca que el espectador:", options: ["Se duerma", "Reflexione y piense", "Se asuste", "Solo vea colores"], answer: "B", order: 6 },
      { text: "El Land Art consiste en intervenir:", options: ["Los museos", "La naturaleza (desiertos, campos, etc.)", "Internet", "Solo casas"], answer: "B", order: 7 },
      { text: "Joseph Beuys es un artista famoso por sus:", options: ["Cómics", "Performances e instalaciones conceptuales", "Pinturas de reyes", "Estatuas de mármol"], answer: "B", order: 8 },
      { text: "¿Se puede considerar arte una instrucción escrita?", options: ["No, nunca", "Sí, en el arte conceptual", "Solo si está en inglés", "Solo si tiene dibujos"], answer: "B", order: 9 },
      { text: "El arte efímero es aquel que:", options: ["Dura para siempre", "Tiene una duración corta y luego desaparece", "Es muy barato", "No tiene color"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "¿A qué movimiento pertenece la obra 'Una y tres sillas' de Joseph Kosuth?", options: ["Pop Art", "Arte Conceptual", "Cubismo", "Surrealismo"], answer: "B", order: 1 },
      { text: "El Ready-made cuestiona principalmente:", options: ["La técnica del artista", "La definición de lo que es o no es arte", "El color rojo", "La altura de los techos"], answer: "B", order: 2 },
      { text: "La artista Marina Abramović es conocida mundialmente por sus:", options: ["Pinturas al óleo", "Performances radicales", "Fotos de gatitos", "Castillos de arena"], answer: "B", order: 3 },
      { text: "El Minimalismo busca la expresión artística mediante:", options: ["Muchísimos colores", "La mínima cantidad de elementos posibles", "Dibujos de Disney", "Gritos"], answer: "B", order: 4 },
      { text: "El término 'Happening' se refiere a:", options: ["Dormir en clase", "Un evento artístico participativo y espontáneo", "Una marca de pintura", "Una película"], answer: "B", order: 5 },
      { text: "¿Qué material no convencional usaba Beuys en sus obras?", options: ["Oro y plata", "Fieltro y grasa", "Diamantes", "Plástico"], answer: "B", order: 6 },
      { text: "Yoko Ono es una figura clave del movimiento:", options: ["Renacentista", "Fluxus", "Impresionista", "Gótico"], answer: "B", order: 7 },
      { text: "El arte conceptual nació con fuerza en la década de:", options: ["1920", "1960", "1500", "1800"], answer: "B", order: 8 },
      { text: "Una instalación artística suele ser:", options: ["Solo para ver", "Inmersiva (el espectador puede entrar)", "Invisible", "De cemento"], answer: "B", order: 9 },
      { text: "¿Cuál es el rol del artista conceptual?", options: ["Ser un gran dibujante", "Ser un generador de ideas y significados", "Hacer todo con las manos", "Cerrar los ojos"], answer: "B", order: 10 }
    ]
  },
  c3: {
    ex: [
      { text: "¿Qué significa la palabra 'Fotografía'?", options: ["Pintura rápida", "Escribir con luz", "Dibujar en papel", "Cámara oscura"], answer: "B", order: 1 },
      { text: "¿Cómo se llama el cuadro que el fotógrafo elige capturar?", options: ["Marco", "Encuadre", "Pincelada", "Sombra"], answer: "B", order: 2 },
      { text: "La regla de los tercios en fotografía sirve para:", options: ["No gastar batería", "Mejorar la composición y el interés visual", "Poner todo en el medio", "Que la foto salga oscura"], answer: "B", order: 3 },
      { text: "¿Qué es el 'Retrato' fotográfico?", options: ["Foto de una montaña", "Foto que captura la esencia de una persona", "Foto de un coche", "Foto movida"], answer: "B", order: 4 },
      { text: "La profundidad de campo se refiere a:", options: ["Qué tan grande es la cámara", "La zona de la imagen que aparece enfocada", "El color verde", "La velocidad de disparo"], answer: "B", order: 5 },
      { text: "¿En qué siglo se inventó la fotografía?", options: ["Siglo XV", "Siglo XIX", "Siglo XXI", "Siglo X"], answer: "B", order: 6 },
      { text: "El fotoperiodismo se encarga de:", options: ["Hacer fotos de comida", "Documentar hechos reales y noticias", "Vender cámaras", "Hacer selfies"], answer: "B", order: 7 },
      { text: "¿Qué elemento es fundamental para que exista la fotografía?", options: ["Agua", "Luz", "Viento", "Electricidad"], answer: "B", order: 8 },
      { text: "La fotografía 'Macro' permite ver:", options: ["Cosas muy grandes", "Detalles muy pequeños (insectos, flores)", "Solo el cielo", "Nada"], answer: "B", order: 9 },
      { text: "¿Cuál es el componente de la cámara que deja pasar la luz?", options: ["Batería", "Obturador", "Botón", "Pantalla"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "¿Quién tomó la primera fotografía de la historia (Vista desde la ventana)?", options: ["Daguerre", "Joseph Nicéphore Niépce", "Eastman", "Steve Jobs"], answer: "B", order: 1 },
      { text: "El 'Instante Decisivo' fue una teoría del fotógrafo:", options: ["Ansel Adams", "Henri Cartier-Bresson", "Annie Leibovitz", "Robert Capa"], answer: "B", order: 2 },
      { text: "Sebastião Salgado es famoso por sus fotos sobre:", options: ["Moda en París", "Condición humana, justicia social y naturaleza", "Carreras de autos", "Juguetes"], answer: "B", order: 3 },
      { text: "El 'Daguerrotipo' fue:", options: ["Un tipo de lente", "Uno de los primeros procesos fotográficos de éxito", "Una marca de software", "Un tipo de avión"], answer: "B", order: 4 },
      { text: "Ansel Adams es el maestro de la fotografía de:", options: ["Retratos de famosos", "Paisajes épicos en blanco y negro", "Comida", "Microscopía"], answer: "B", order: 5 },
      { text: "¿Qué mide la sensibilidad ISO en una cámara?", options: ["El tamaño", "La capacidad del sensor para captar luz", "La temperatura", "La memoria"], answer: "B", order: 6 },
      { text: "La fotografía en blanco y negro resalta principalmente:", options: ["Los colores", "Texturas, formas y contrastes", "La alegría", "La mentira"], answer: "B", order: 7 },
      { text: "La palabra 'Cámara' proviene de 'Cámara Oscura', que era:", options: ["Un cuarto de revelado", "Una habitación cerrada con un pequeño orificio", "Una linterna", "Un juguete"], answer: "B", order: 8 },
      { text: "El retoque digital (como Photoshop) es:", options: ["Una trampa", "Una herramienta artística contemporánea", "Solo para selfies", "Aburrido"], answer: "B", order: 9 },
      { text: "¿Qué lente se usa para paisajes amplios?", options: ["Teleobjetivo", "Gran Angular", "Macro", "Microscopio"], answer: "B", order: 10 }
    ]
  },
  c4: {
    ex: [
      { text: "¿Qué es el arte digital?", options: ["Pintar con pinceles en papel", "Cualquier obra creada o presentada con tecnología digital", "Cerrar la computadora", "Hacer dibujos en la arena"], answer: "B", order: 1 },
      { text: "¿Cómo se llama la unidad mínima de color de una imagen digital?", options: ["Átomo", "Píxel", "Capa", "Brocha"], answer: "B", order: 2 },
      { text: "La herramienta usada para dibujar en la computadora con un lápiz especial es:", options: ["Mouse común", "Tableta gráfica", "Teclado", "Impresora"], answer: "B", order: 3 },
      { text: "El Modelado 3D es fundamental para crear:", options: ["Solo libros", "Personajes de videojuegos y cine", "Solo fotos viejas", "Esculturas de mármol"], answer: "B", order: 4 },
      { text: "¿Qué es el Pixel Art?", options: ["Pintar con agua", "Estética retro donde se ven los píxeles", "Hacer arte con flores", "Escribir"], answer: "B", order: 5 },
      { text: "Un NFT en el arte digital sirve para:", options: ["Borrar la foto", "Certificar que una obra digital es única y original", "Hacer la foto más grande", "No sirve para nada"], answer: "B", order: 6 },
      { text: "¿Cuál es una ventaja del dibujo digital?", options: ["No se puede borrar", "Uso de capas, deshacer (Ctrl+Z) y pinceles infinitos", "Es más lento", "Solo hay color negro"], answer: "B", order: 7 },
      { text: "El 'GIF' se usa en arte digital para crear:", options: ["Esculturas", "Pequeñas animaciones en bucle", "Sonidos", "Hambre"], answer: "B", order: 8 },
      { text: "¿Qué programa es estándar para retoque fotográfico digital?", options: ["Excel", "Photoshop", "Calculadora", "Bloc de notas"], answer: "B", order: 9 },
      { text: "La Realidad Virtual (RV) permite al espectador:", options: ["Ni ver la obra", "Sumergirse dentro de la obra en 360 grados", "Solo tocarla", "Olerla"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "¿Qué es el 'Arte Generativo'?", options: ["Cómics", "Arte creado mediante algoritmos y código", "Pintar con las manos", "Hacer música"], answer: "B", order: 1 },
      { text: "El término 'Cyberart' o 'Net Art' nació en los años:", options: ["1850", "1990 (con la llegada de la Web)", "1500", "2024"], answer: "B", order: 2 },
      { text: "Un 'Render' es:", options: ["Un tipo de papel", "El proceso de generar una imagen final desde un modelo 3D", "Un borrador", "Una firma"], answer: "B", order: 3 },
      { text: "La Inteligencia Artificial (IA) en el arte se usa para:", options: ["Solo jugar", "Generar imágenes a partir de descripciones de texto", "Hacer la limpieza", "Gobernar el mundo"], answer: "B", order: 4 },
      { text: "Las capas (layers) en software de arte permiten:", options: ["Pintar solo una vez", "Trabajar elementos por separado sin dañar el resto", "Hacer la compu más lenta", "Nada"], answer: "B", order: 5 },
      { text: "¿Qué artista es pionero del arte generado por computadora?", options: ["Picasso", "Manfred Mohr", "Van Gogh", "Monet"], answer: "B", order: 6 },
      { text: "El arte digital ha permitido:", options: ["Que nadie pinte más", "Nuevas formas de interacción y democratización creativa", "Solo virus", "Nada"], answer: "B", order: 7 },
      { text: "Un formato de imagen sin pérdida de calidad es:", options: ["JPG", "PNG o TIFF", "Texto", "MP3"], answer: "B", order: 8 },
      { text: "La 'Cripto-art' se basa en la tecnología:", options: ["Papel", "Blockchain", "Agua", "Radio"], answer: "B", order: 9 },
      { text: "¿Cuál es el mayor reto del arte digital?", options: ["El color", "La conservación a largo plazo de archivos", "Que no hay papel", "Que no se puede tocar"], answer: "B", order: 10 }
    ]
  },
  c5: {
    ex: [
      { text: "¿Qué es el muralismo?", options: ["Hacer estatuas", "Pintura monumental realizada sobre muros permanentes", "Cantar en el teatro", "Dibujar en hojas"], answer: "B", order: 1 },
      { text: "¿Quién es un famoso muralista mexicano?", options: ["Dalí", "Diego Rivera", "Picasso", "Mondrian"], answer: "B", order: 2 },
      { text: "El arte urbano (Street Art) se realiza principalmente en:", options: ["Museos privados", "Espacios públicos y calles", "El desierto", "Bajo el agua"], answer: "B", order: 3 },
      { text: "El 'Graffiti' se enfoca principalmente en:", options: ["Pintar paisajes", "El diseño y rotulado de nombres/letras", "Hacer copias de fotos", "Nada"], answer: "B", order: 4 },
      { text: "¿Qué es un Estencil (Stencil)?", options: ["Un tipo de zapato", "Una plantilla calada para aplicar pintura rápidamente", "Una marca de spray", "Un pincel muy largo"], answer: "B", order: 5 },
      { text: "El muralismo latinoamericano tenía un fuerte contenido:", options: ["Deportivo", "Social, político y educativo", "De cocina", "Infantil"], answer: "B", order: 6 },
      { text: "¿Quién es el artista urbano anónimo más famoso hoy?", options: ["Banksy", "Picasso", "Rembrandt", "Messi"], answer: "A", order: 7 },
      { text: "Un mural suele ser de tamaño:", options: ["Miniatura", "Grande o monumental", "No tiene tamaño", "Invisible"], answer: "B", order: 8 },
      { text: "¿Qué material es icónico del Street Art moderno?", options: ["Lápiz de cera", "Aerosol (Spray)", "Acuarela", "Aceite de cocina"], answer: "B", order: 9 },
      { text: "El arte urbano permite:", options: ["Cerrar las calles", "Embellecer el entorno y dar mensajes a la comunidad", "Que nadie trabaje", "Dormir"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "¿Cómo se llama el grupo de 'Los Tres Grandes' del muralismo mexicano?", options: ["Picasso, Miro y Dali", "Rivera, Siqueiros y Orozco", "Messi, Ronaldo y Neymar", "Lennon, McCartney y Harrison"], answer: "B", order: 1 },
      { text: "Banksy usa principalmente la técnica de:", options: ["Óleo lento", "Estencil (Stencil) por su rapidez", "Marmolina", "Escultura"], answer: "B", order: 2 },
      { text: "El muralismo peruano tuvo como gran exponente a:", options: ["Jose Sabogal", "Teodoro Núñez Ureta", "Ambos son correctos", "Ninguno"], answer: "C", order: 3 },
      { text: "El graffiti nació con fuerza en la ciudad de:", options: ["Londres", "Nueva York (años 70)", "Tokio", "Lima"], answer: "B", order: 4 },
      { text: "¿Cuál es la diferencia entre el graffiti ilegal y el muralismo?", options: ["No hay diferencia", "El mural suele ser autorizado y el graffiti espontáneo", "El color", "El precio"], answer: "B", order: 5 },
      { text: "El arte urbano busca:", options: ["Destruir la ciudad", "Interactuar con el ciudadano en su ruta diaria", "Vender hamburguesas", "Nada"], answer: "B", order: 6 },
      { text: "Un 'Mural Efímero' es aquel que:", options: ["Dura 100 años", "Desaparece por el clima o el borrado rápido", "No tiene pintura", "Es azul"], answer: "B", order: 7 },
      { text: "¿Qué es un 'Tag' en el graffiti?", options: ["Un dibujo de un animal", "La firma o seudónimo del graffitero", "Un color brillante", "Un spray vacío"], answer: "B", order: 8 },
      { text: "El muralismo educativo servía en México para:", options: ["Hacer publicidad", "Contar la historia a personas que no sabían leer", "Vender casas", "Hacer gimnasia"], answer: "B", order: 9 },
      { text: "Pintar un mural requiere principalmente:", options: ["Miedo", "Planificación, escala y equipo de protección", "Solo suerte", "Un lápiz"], answer: "B", order: 10 }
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
    console.log('🚀 Iniciando Carga de Arte y Cultura Semana 4: CONTEMPORANEIDAD...');
    
    await updateLesson(client, 4, 1, THEORIES.c1, 'Clase 1: Vanguardias: Rompiendo los Moldes del Pasado', QUESTIONS.c1);
    await updateLesson(client, 4, 2, THEORIES.c2, 'Clase 2: Arte Conceptual: Cuando la Idea es el Mensaje', QUESTIONS.c2);
    await updateLesson(client, 4, 3, THEORIES.c3, 'Clase 3: Fotografía: De la Realidad Documental a la Narrativa Visual', QUESTIONS.c3);
    await updateLesson(client, 4, 4, THEORIES.c4, 'Clase 4: Arte Digital: La Rebelión de los Píxeles y el Nuevo Canvas', QUESTIONS.c4);
    await updateLesson(client, 4, 5, THEORIES.c5, 'Clase 5: El Arte en la Calle: Muralismo y Street Art Social', QUESTIONS.c5);

    console.log('✅ ARTE Y CULTURA SEMANA 4 COMPLETADA CON ÉXITO.');
  } catch (err) {
    console.error('❌ Error general durante el proceso:', err.message);
  } finally {
    client.release();
    await pool.end();
  }
}

populate();
