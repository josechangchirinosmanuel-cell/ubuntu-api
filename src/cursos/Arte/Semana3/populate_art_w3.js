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
        <h2 style="color: #475569; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 4px solid #cbd5e1; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">✏️</span> Clase 1: El Dibujo: Sombreado y Proporción
        </h2>
        
        <p style="font-size: 1.15rem; margin-bottom: 2rem;">
            El dibujo es la base de todas las artes visuales. Es el lenguaje directo entre la mano y el pensamiento. Para dibujar bien, no solo necesitamos habilidad manual, sino principalmente aprender a <strong>observar</strong>.
        </p>

        <div style="background: #f8fafc; border-radius: 24px; padding: 2.5rem; margin-bottom: 3rem; border: 1px solid #e2e8f0;">
            <h3 style="color: #1e293b; margin-top: 0; font-size: 1.6rem; border-left: 5px solid #475569; padding-left: 1rem;">1. El Dominio del Grafito</h3>
            <p>Los lápices de dibujo se clasifican por su dureza. Entender esto es fundamental para lograr texturas y sombras realistas.</p>
            <ul style="margin-top: 1rem;">
                <li><strong>Lápices H (Hard):</strong> Minas duras, trazos finos y claros. Ideales para dibujo técnico y bocetos iniciales.</li>
                <li><strong>Lápices B (Black):</strong> Minas blandas, trazos gruesos y oscuros. Ideales para sombreado y dibujo artístico.</li>
                <li><strong>HB:</strong> El punto medio, el lápiz estándar para escribir y dibujar.</li>
            </ul>
        </div>

        <div style="background: white; border-radius: 20px; padding: 2.5rem; margin-bottom: 3rem; box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.05); border: 1px solid #e2e8f0;">
            <h3 style="color: #1e1b4b; margin-top: 0; font-size: 1.6rem;">2. La Proporción de la Figura Humana</h3>
            <p>Usamos el tamaño de la <strong>cabeza</strong> como unidad de medida. Un cuerpo adulto "proporcionado" suele medir entre 7.5 y 8 cabezas de altura.</p>
            <div style="margin-top: 1.5rem; padding: 1.5rem; background: #fffbeb; border-radius: 12px; border: 1px dashed #f59e0b;">
                <strong>💡 Pro-Tip:</strong> El codo suele alinearse con la cintura, y las muñecas con la parte superior del muslo. ¡Mídete y compruébalo!
            </div>
        </div>

        <h3 style="color: #0f172a; font-size: 1.7rem;">🌙 Técnica del Sombreado</h3>
        <p>El sombreado crea la ilusión de volumen. Podemos usar el <strong>tramado</strong> (líneas cruzadas), el <strong>difuminado</strong> (suavizar con un esfumino o el dedo) o el <strong>manchado</strong>.</p>
    </div>
  `,
  c2: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #334155; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #2563eb; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 4px solid #bfdbfe; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">💧</span> Clase 2: Pintura con Acuarela: El Juego del Agua
        </h2>
        
        <p style="font-size: 1.15rem; margin-bottom: 2rem;">
            La acuarela es una técnica fascinante y difícil porque se basa en la transparencia y la falta de control total sobre el agua. A diferencia del óleo, aquí el <strong>blanco</strong> es el papel mismo.
        </p>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; margin-bottom: 3rem;">
            <div style="padding: 2rem; background: #eff6ff; border-radius: 20px; border-top: 8px solid #3b82f6;">
                <h4 style="color: #1e40af; margin-top: 0;">Pincelada Húmedo sobre Húmedo</h4>
                <p>Mojar el papel antes de aplicar el color. Crea efectos suaves, nubes y fondos difusos.</p>
            </div>
            <div style="padding: 2rem; background: #eff6ff; border-radius: 20px; border-top: 8px solid #3b82f6;">
                <h4 style="color: #1e40af; margin-top: 0;">Pincelada Húmedo sobre Seco</h4>
                <p>Aplicar pintura sobre el papel seco. Permite mayor control y detalles precisos.</p>
            </div>
        </div>

        <h3 style="color: #1e3a8a; font-size: 1.6rem;">🌈 Características Fundamentales</h3>
        <ul style="list-style: none; padding-left: 0;">
            <li style="margin-bottom: 1rem; padding: 1rem; background: white; border-radius: 8px; border-left: 5px solid #2563eb; box-shadow: 2px 2px 5px rgba(0,0,0,0.05);">
                <strong>Transparencia:</strong> Permitir que la capa inferior se vea a través de la superior (veladuras).
            </li>
            <li style="margin-bottom: 1rem; padding: 1rem; background: white; border-radius: 8px; border-left: 5px solid #2563eb; box-shadow: 2px 2px 5px rgba(0,0,0,0.05);">
                <strong>Espontaneidad:</strong> Aprovechar las manchas accidentales del agua.
            </li>
            <li style="margin-bottom: 1rem; padding: 1rem; background: white; border-radius: 8px; border-left: 5px solid #2563eb; box-shadow: 2px 2px 5px rgba(0,0,0,0.05);">
                <strong>Pureza:</strong> Los colores suelen ser muy vibrantes y luminosos.
            </li>
        </ul>
    </div>
  `,
  c3: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #334155; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #dc2626; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 4px solid #fecaca; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">🖌️</span> Clase 3: Óleo y Acrílico: Cuerpo y Fuerza
        </h2>
        
        <p style="font-size: 1.15rem; margin-bottom: 2rem;">
            A diferencia de la acuarela, el óleo y el acrílico son técnicas de <strong>opacidad</strong> y cuerpo. Permiten corregir errores pintando encima y crear texturas reales (relieves) sobre el lienzo.
        </p>

        <div style="background: #fef2f2; border-radius: 20px; padding: 2.5rem; margin-bottom: 3rem; border: 1px solid #fee2e2;">
            <h3 style="color: #991b1b; margin-top: 0;">🛢️ El Óleo (Aceite)</h3>
            <p>Es la técnica clásica por excelencia. Usa aceites vegetales para aglutinar el pigmento.</p>
            <ul>
                <li><strong>Secado muy lento:</strong> Permite mezclar colores en el lienzo durante días.</li>
                <li><strong>Gran durabilidad:</strong> Las obras duran siglos con un brillo característico.</li>
                <li><strong>Solventes:</strong> Requiere aguarrás o trementina para limpiar los pinceles.</li>
            </ul>
        </div>

        <div style="background: #fef2f2; border-radius: 20px; padding: 2.5rem; margin-bottom: 3rem; border: 1px solid #fee2e2;">
            <h3 style="color: #991b1b; margin-top: 0;">🧪 El Acrílico (Plástico)</h3>
            <p>Es una técnica moderna que usa resina plástica soluble en agua.</p>
            <ul>
                <li><strong>Secado instantáneo:</strong> Puedes pintar muchas capas en una sola sesión.</li>
                <li><strong>Versatilidad:</strong> Se puede usar muy aguado (como acuarela) o espeso (como óleo).</li>
                <li><strong>Limpieza fácil:</strong> Solo agua y jabón son necesarios.</li>
            </ul>
        </div>
    </div>
  `,
  c4: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #334155; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #7c2d12; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 4px solid #fed7aa; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">🗿</span> Clase 4: Escultura: El Arte del Tridimensionismo
        </h2>
        
        <p style="font-size: 1.15rem; margin-bottom: 2rem;">
            La escultura es arte que puedes rodear y tocar. Trabaja con el volumen real y se clasifica según cómo se crea la forma.
        </p>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; margin-bottom: 3rem;">
            <div style="padding: 2rem; background: #fff7ed; border-radius: 20px; border-bottom: 10px solid #ea580c;">
                <h4 style="color: #9a3412; margin-top: 0;">➕ Modelado (Adición)</h4>
                <p>Ir añadiendo material blando (arcilla, plastilina, cera) para construir la forma desde adentro.</p>
            </div>
            <div style="padding: 2rem; background: #fff7ed; border-radius: 20px; border-bottom: 10px solid #ea580c;">
                <h4 style="color: #9a3412; margin-top: 0;">➖ Tallado (Sustracción)</h4>
                <p>Quitar material de un bloque sólido (piedra, madera, mármol) hasta encontrar la figura oculta.</p>
            </div>
        </div>

        <h3 style="color: #7c2d12; font-size: 1.6rem;">🛠️ El Ensamblaje Moderno</h3>
        <p>A diferencia de las técnicas clásicas, el ensamblaje consiste en unir objetos preexistentes (reciclados, industriales) para crear un nuevo significado.</p>
        
        <div style="margin-top: 2rem; padding: 1.5rem; background: #1e293b; color: white; border-radius: 12px; text-align: center;">
            <p style="margin: 0; font-style: italic;">"Vi el ángel en el mármol y tallé hasta que lo puse en libertad."</p>
            <p style="color: #fdba74; margin-top: 0.5rem;">— Miguel Ángel</p>
        </div>
    </div>
  `,
  c5: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #334155; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #0d9488; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 4px solid #99f6e4; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">📜</span> Clase 5: Grabado y Estampa: El Arte Multiplicado
        </h2>
        
        <p style="font-size: 1.15rem; margin-bottom: 2rem;">
            El grabado rompe la idea de la "obra única". Permite al artista crear una matriz (molde) de la cual se pueden obtener múltiples impresiones originales.
        </p>

        <div style="background: #f0fdfa; border-radius: 20px; padding: 2.5rem; border: 1px solid #ccfbf1; margin-bottom: 3rem;">
            <h3 style="color: #0f766e; margin-top: 0;">🌲 Xilografía (Madera)</h3>
            <p>Es la forma más antigua de grabado. Se talla sobre un trozo de madera (taco), dejando en relieve lo que se quiere imprimir.</p>
        </div>

        <div style="background: #f0fdfa; border-radius: 20px; padding: 2.5rem; border: 1px solid #ccfbf1; margin-bottom: 3rem;">
            <h3 style="color: #0f766e; margin-top: 0;">🔨 Calcografía (Metal)</h3>
            <p>Se graba sobre una plancha de cobre o zinc. A diferencia de la madera, aquí la tinta se deposita en los surcos (profunidad).</p>
        </div>

        <div style="border: 2px dashed #0d9488; border-radius: 16px; padding: 2rem; background: white;">
            <h4 style="color: #0f766e; margin-top: 0;">💡 ¿Por qué es importante?</h4>
            <p style="margin-bottom: 0;">El grabado permitió que el arte llegara a mucha más gente, ya que las copias eran más económicas que una pintura. Fue el antepasado de la imprenta moderna.</p>
        </div>
    </div>
  `
};

const QUESTIONS = {
  c1: {
    ex: [
      { text: "¿A qué se refiere la letra 'B' en un lápiz de dibujo?", options: ["Dureza (Hard)", "Oscuridad/Blandura (Black)", "Brillo", "Boceto"], answer: "B", order: 1 },
      { text: "¿Cuántas 'cabezas' de altura suele medir el cuerpo humano adulto?", options: ["4 cabezas", "6 cabezas", "7.5 a 8 cabezas", "10 cabezas"], answer: "C", order: 2 },
      { text: "¿Qué técnica usa líneas cruzadas para crear sombras?", options: ["Difuminado", "Tramado (Hatching)", "Acuarela", "Escultura"], answer: "B", order: 3 },
      { text: "El lápiz ideal para bocetos claros y técnicos es el:", options: ["4B", "6B", "HB o H", "Carboncillo"], answer: "C", order: 4 },
      { text: "¿Qué parte del cuerpo humano se alinea generalmente con el codo?", options: ["Los ojos", "La cintura", "Las rodillas", "Los tobillos"], answer: "B", order: 5 },
      { text: "Un esfumino sirve para:", options: ["Pintar con agua", "Suavizar y difuminar las sombras", "Cortar papel", "Borrar todo"], answer: "B", order: 6 },
      { text: "¿Qué lápiz deja una marca más negra y blanda?", options: ["2H", "HB", "8B", "4H"], answer: "C", order: 7 },
      { text: "La proporción se refiere a:", options: ["Solo al color", "La relación de tamaño entre las partes", "El precio de la obra", "La velocidad del trazo"], answer: "B", order: 8 },
      { text: "El dibujo es considerado la base de:", options: ["Solo la pintura", "Todas las artes visuales", "Solo la arquitectura", "Ninguna"], answer: "B", order: 9 },
      { text: "¿Cómo se llama el dibujo rápido para captar una idea?", options: ["Obra maestra", "Boceto o croquis", "Retrato", "Mural"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "Si un dibujo humano tiene 5 cabezas de altura, se verá como:", options: ["Un gigante", "Un niño o personaje de caricatura", "Un atleta", "Un adulto normal"], answer: "B", order: 1 },
      { text: "El uso del grafito permite crear una escala de:", options: ["Colores primarios", "Valores tonales (grises)", "Texturas rugosas reales", "Sonidos"], answer: "B", order: 2 },
      { text: "¿Qué artista renacentista es famoso por sus estudios anatómicos?", options: ["Picasso", "Leonardo da Vinci", "Dalí", "Van Gogh"], answer: "B", order: 3 },
      { text: "La línea de contorno sirve para:", options: ["Dar sombra", "Definit las formas y límites", "Mezclar colores", "Nada"], answer: "B", order: 4 },
      { text: "El sombreado por 'estofado' se usa en:", options: ["Escultura de madera policromada", "Dibujo a lápiz", "Acuarela", "Grabado"], answer: "A", order: 5 },
      { text: "¿Qué es el canon en dibujo?", options: ["Un arma antigua", "Un conjunto de reglas de proporción", "Un tipo de papel", "Un color"], answer: "B", order: 6 },
      { text: "La luz frontal en un dibujo produce:", options: ["Mucha sombra", "Poca sombra y formas planas", "Mucha profundidad", "Invisibilidad"], answer: "B", order: 7 },
      { text: "Un dibujo realista requiere principalmente:", options: ["Pinceles caros", "Observación precisa de luces y formas", "Mucha agua", "Suerte"], answer: "B", order: 8 },
      { text: "¿Qué sensación da un dibujo con sombras muy oscuras y luces muy blancas?", options: ["Paz", "Drama y tensión (Alto contraste)", "Aburrimiento", "Sueño"], answer: "B", order: 9 },
      { text: "Las manos extendidas suelen medir lo mismo que:", options: ["Dos piernas", "La altura total (Hombre de Vitruvio)", "Una cabeza", "Un brazo"], answer: "B", order: 10 }
    ]
  },
  c2: {
    ex: [
      { text: "¿Cuál es el elemento principal de la acuarela?", options: ["Aceite", "Agua", "Plástico", "Huevo"], answer: "B", order: 1 },
      { text: "En la acuarela, ¿cómo se logra el blanco?", options: ["Usando pintura blanca", "Dejando el papel sin pintar", "Usando borrador", "Mezclando todos los colores"], answer: "B", order: 2 },
      { text: "¿Qué técnica consiste en mojar el papel antes de pintar?", options: ["Húmedo sobre seco", "Húmedo sobre húmedo", "Seco sobre seco", "Frotado"], answer: "B", order: 3 },
      { text: "La principal característica de la acuarela es la:", options: ["Opacidad", "Transparencia", "Dureza", "Rugosidad"], answer: "B", order: 4 },
      { text: "¿Qué tipo de papel se recomienda para acuarela?", options: ["Papel periódico", "Papel de alto gramaje (absorbente)", "Papel manteca", "Plástico"], answer: "B", order: 5 },
      { text: "Una 'veladura' en acuarela es:", options: ["Pintar muy rápido", "Una capa de color transparente sobre otra seca", "Mezclar pintura con arena", "Taparlo con una tela"], answer: "B", order: 6 },
      { text: "Los pinceles de acuarela deben ser:", options: ["Muy duros", "Suaves y con buena carga de agua", "De metal", "Muy cortos"], answer: "B", order: 7 },
      { text: "¿Qué sucede al añadir más agua a la mezcla?", options: ["El color es más intenso", "El color es más claro y transparente", "El color se vuelve negro", "No cambia nada"], answer: "B", order: 8 },
      { text: "¿Cómo se llama el exceso de agua que corre por el papel?", options: ["Gota", "Aguada o Lavado", "Mancha fea", "Río"], answer: "B", order: 9 },
      { text: "La acuarela se seca:", options: ["Muy lento (días)", "Muy rápido (minutos)", "Nunca", "Solo con fuego"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "¿Qué artista famoso es conocido por sus acuarelas de liebres y naturaleza?", options: ["Van Gogh", "Alberto Durero", "Picasso", "Dalí"], answer: "B", order: 1 },
      { text: "El término 'Aquerello' proviene del:", options: ["Inglés", "Italiano", "Chino", "Quechua"], answer: "B", order: 2 },
      { text: "¿Qué se usa para enmascarar zonas y que no se pinten?", options: ["Pegamento fuerte", "Líquido de enmascarar (reservas)", "Lápiz rojo", "Agua oxigenada"], answer: "B", order: 3 },
      { text: "¿Cuál es el orden de aplicación en acuarela?", options: ["De oscuro a claro", "De claro a oscuro", "Cualquier orden", "Solo un color por día"], answer: "B", order: 4 },
      { text: "La acuarela 'seca' produce colores que se ven:", options: ["Más brillantes", "Ligeramente más claros que cuando estaban húmedos", "Iguales", "Negros"], answer: "B", order: 5 },
      { text: "¿Por qué el papel de acuarela suele ser rugoso?", options: ["Para que sea difícil pintar", "Para retener el agua y el pigmento", "Por error de fábrica", "Para desgastar el pincel"], answer: "B", order: 6 },
      { text: "La técnica de 'Pincel Seco' sirve para crear:", options: ["Fondos suaves", "Texturas rugosas y detalles de luz", "Nubes", "Agua profunda"], answer: "B", order: 7 },
      { text: "Si el papel se dobla mucho al mojarlo, se debe:", options: ["Tirarlo", "Tensarlo o encintarlo a una tabla", "Plancharlo", "No usar agua"], answer: "B", order: 8 },
      { text: "Al mezclar colores en el papel húmedo se crean:", options: ["Bordes duros", "Transiciones suaves y fundidos", "Líneas rectas", "Agujeros"], answer: "B", order: 9 },
      { text: "¿Qué sensación transmite tradicionalmente la acuarela?", options: ["Pesadez y oscuridad", "Luminosidad, frescura y ligereza", "Violencia", "Indiferencia"], answer: "B", order: 10 }
    ]
  },
  c3: {
    ex: [
      { text: "¿Qué aglutinante usa la pintura al óleo?", options: ["Agua", "Aceite de linaza", "Plástico", "Leche"], answer: "B", order: 1 },
      { text: "¿Cuál de estas seca más rápido?", options: ["Óleo", "Acrílico", "Ambas igual", "Ninguna seca"], answer: "B", order: 2 },
      { text: "El acrílico es soluble en:", options: ["Aceite", "Agua", "Gasolina", "Alcohol"], answer: "B", order: 3 },
      { text: "¿Qué técnica permite texturas con relieve (Impasto)?", options: ["Acuarela", "Óleo y Acrílico", "Lápiz de color", "Carboncillo"], answer: "B", order: 4 },
      { text: "Para limpiar pinceles de óleo se usa:", options: ["Agua", "Trementina o aguarrás", "Jabón de manos solamente", "Aire"], answer: "B", order: 5 },
      { text: "El acrílico está hecho de una resina de tipo:", options: ["Natural", "Sintética/Plástica", "Vegetal", "Metálica"], answer: "B", order: 6 },
      { text: "¿Cuál permite hacer cambios después de varios días?", options: ["Acrílico", "Óleo", "Acuarela", "Tiza"], answer: "B", order: 7 },
      { text: "La pintura al óleo fue perfeccionada en:", options: ["El siglo XX", "El Renacimiento", "La Prehistoria", "Grecia"], answer: "B", order: 8 },
      { text: "¿Qué técnica es más resistente al paso del tiempo?", options: ["Acuarela", "Óleo", "Tiza", "Cera"], answer: "B", order: 9 },
      { text: "Se llama 'Lienzo' a:", options: ["El pincel", "La tela preparada para pintar", "El color rojo", "La paleta"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "La regla 'Graso sobre Magro' en óleo significa:", options: ["No importa el orden", "Las capas superiores deben tener más aceite", "Las capas inferiores deben ser más aceitosas", "Solo usar color negro"], answer: "B", order: 1 },
      { text: "El acrílico al secarse se vuelve:", options: ["Soluble en agua", "Insoluble e impermeable", "Líquido", "Polvo"], answer: "B", order: 2 },
      { text: "¿Qué artista es famoso por sus gruesos impastos de óleo?", options: ["Monet", "Van Gogh", "Mondrian", "Malevich"], answer: "B", order: 3 },
      { text: "Una ventaja del acrílico sobre el óleo es:", options: ["Huele mejor", "Secado rápido y menos toxicidad", "Es más antiguo", "Es más caro"], answer: "B", order: 4 },
      { text: "La mezcla de colores en el óleo se llama:", options: ["Fusión", "Mezcla húmeda o 'Wet-on-wet'", "Secado", "Cristalización"], answer: "B", order: 5 },
      { text: "El 'Gesso' sirve para:", options: ["Pintar el cuadro", "Preparar y sellar la superficie (imprimación)", "Brillo final", "Limpiar manos"], answer: "B", order: 6 },
      { text: "¿Qué técnica permite usar espátulas para aplicar pintura?", options: ["Acuarela", "Óleo y Acrílico", "Lápiz", "Grabado"], answer: "B", order: 7 },
      { text: "Las 'Veladuras' en óleo sirven para:", options: ["Tapar errores con negro", "Dar profundidad y luminosidad con capas finas", "Ensuciar el cuadro", "Nada"], answer: "B", order: 8 },
      { text: "El óleo nació principalmente con los pintores:", options: ["Italianos", "Flamencos (como Van Eyck)", "Españoles", "Aztecas"], answer: "B", order: 9 },
      { text: "El acrílico permite acabados tipo:", options: ["Mate o Brillante", "Solo Mate", "Solo Brillante", "Solo transparentes"], answer: "A", order: 10 }
    ]
  },
  c4: {
    ex: [
      { text: "¿Qué es la escultura?", options: ["Arte de pintar", "Arte de crear formas en el espacio (3D)", "Arte de cantar", "Arte de escribir"], answer: "B", order: 1 },
      { text: "La técnica de quitar material de un bloque se llama:", options: ["Modelado", "Tallado", "Ensamblaje", "Pintura"], answer: "B", order: 2 },
      { text: "Modelar con arcilla es una técnica de:", options: ["Sustracción", "Adición", "Destrucción", "Invisibilidad"], answer: "B", order: 3 },
      { text: "¿Qué material es típico del tallado?", options: ["Agua", "Mármol o madera", "Aire", "Luz"], answer: "B", order: 4 },
      { text: "Un bajorrelieve es una escultura que:", options: ["Se puede rodear totalmente", "Sobresale poco de una superficie plana", "Está bajo tierra", "Es gigante"], answer: "B", order: 5 },
      { text: "La escultura 'bulto redondo' es aquella que:", options: ["Es aburrida", "Se puede ver por todos sus lados", "Está pegada a la pared", "Es plana"], answer: "B", order: 6 },
      { text: "¿Qué material usa el escultor para el modelado?", options: ["Piedra dura", "Arcilla o cera", "Acero", "Hielo"], answer: "B", order: 7 },
      { text: "El ensamblaje consiste en:", options: ["Romper cosas", "Unir diferentes objetos o materiales", "Solo usar una pieza", "Pintar la escultura"], answer: "B", order: 8 },
      { text: "¿Cómo se llama la escultura que se mueve con el aire?", options: ["Estatua", "Móvil", "Fijo", "Rápido"], answer: "B", order: 9 },
      { text: "La fundición se usa para esculturas de:", options: ["Papel", "Metal (bronce)", "Hielo", "Arena"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "¿Quién esculpió 'La Piedad' y 'El David'?", options: ["Leonardo", "Miguel Ángel", "Donatello", "Bernini"], answer: "B", order: 1 },
      { text: "La escultura moderna usa materiales como:", options: ["Solo mármol", "Hierro, plástico y materiales reciclados", "Solo oro", "Nubes"], answer: "B", order: 2 },
      { text: "El 'vaciado' permite:", options: ["Destruir la obra", "Crear copias de una escultura original", "Limpiar el taller", "Nada"], answer: "B", order: 3 },
      { text: "Un busto es una escultura que representa:", options: ["Todo el cuerpo", "Solo la cabeza, hombros y pecho", "Solo los pies", "Un animal"], answer: "B", order: 4 },
      { text: "¿Qué es el armazón en una escultura de arcilla?", options: ["La decoración", "La estructura interna de soporte", "El nombre", "La firma"], answer: "B", order: 5 },
      { text: "La terracota es:", options: ["Piedra", "Arcilla cocida", "Madera", "Plástico"], answer: "B", order: 6 },
      { text: "Bernini es famoso por el estilo:", options: ["Renacentista", "Barroco (movimiento y drama)", "Cubista", "Pop"], answer: "B", order: 7 },
      { text: "La escultura 'Cinética' se caracteriza por:", options: ["El color", "El movimiento real o ilusorio", "La quietud total", "Ser muy pequeña"], answer: "B", order: 8 },
      { text: "El 'Ready-made' de Duchamp consistía en:", options: ["Tallar mármol", "Presentar un objeto común como arte", "Pintar grafiti", "Bailar"], answer: "B", order: 9 },
      { text: "¿Cuál es el elemento plástico dominante en escultura?", options: ["Color", "Volumen y Espacio", "Línea fina", "Sonido"], answer: "B", order: 10 }
    ]
  },
  c5: {
    ex: [
      { text: "¿Qué permite el grabado?", options: ["Hacer una sola obra", "Producir múltiples copias originales", "Borrar la pintura", "Hacer música"], answer: "B", order: 1 },
      { text: "La 'Xilografía' se realiza sobre:", options: ["Metal", "Madera", "Piedra", "Agua"], answer: "B", order: 2 },
      { text: "En la xilografía, ¿qué parte se imprime?", options: ["Lo que se talla (hueco)", "Lo que queda en relieve", "Todo el bloque", "Nada"], answer: "B", order: 3 },
      { text: "¿Cómo se llama el molde original de un grabado?", options: ["Copia", "Matriz", "Papel", "Pincel"], answer: "B", order: 4 },
      { text: "La técnica de grabado en metal se llama:", options: ["Xilografía", "Calcografía", "Litografía", "Serigrafía"], answer: "B", order: 5 },
      { text: "Para imprimir un grabado se suele usar una máquina llamada:", options: ["Impresora láser", "Tórculo o prensa", "Licuadora", "Ventilador"], answer: "B", order: 6 },
      { text: "La serigrafía usa como matriz una:", options: ["Piedra", "Malla o seda", "Madera", "Manzana"], answer: "B", order: 7 },
      { text: "El grabado permitió al arte ser más:", options: ["Caro", "Democrático y accesible", "Difícil de ver", "Aburrido"], answer: "B", order: 8 },
      { text: "Un artista famoso por sus grabados y xilografías es:", options: ["Dalí", "Durero", "Monet", "Van Gogh"], answer: "B", order: 9 },
      { text: "La litografía se basa en el rechazo entre:", options: ["Luz y sombra", "Agua y grasa (aceite)", "Fuego y aire", "Niños y adultos"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "¿Qué significa la firma 'P.A.' en un grabado?", options: ["Papel Azul", "Prueba de Artista", "Pintura Acrílica", "Punto Aparte"], answer: "B", order: 1 },
      { text: "El grabado 'al aguafuerte' usa:", options: ["Solo agua dulce", "Ácido para corroer el metal", "Fuego", "Cuchillos"], answer: "B", order: 2 },
      { text: "La numeración '1/50' indica que:", options: ["Es la copia 1 de un total de 50", "Cuesta 50 soles", "Tiene 50 colores", "Mide 1 metro"], answer: "A", order: 3 },
      { text: "La xilografía moderna suele usar madera de:", options: ["Hierro", "Densidad media (MDF) o linóleo", "Oro", "Nubes"], answer: "B", order: 4 },
      { text: "La serigrafía es muy popular para imprimir:", options: ["Camisetas y carteles", "Solo libros viejos", "Esculturas", "Comida"], answer: "A", order: 5 },
      { text: "Goya realizó una famosa serie de grabados titulada:", options: ["Los Nenúfares", "Los Caprichos / Desastres de la Guerra", "La Gioconda", "Mickey Mouse"], answer: "B", order: 6 },
      { text: "¿Cuál es el antepasado directo de la imprenta de libros?", options: ["La pintura", "El grabado", "La televisión", "El teléfono"], answer: "B", order: 7 },
      { text: "En el grabado, la imagen impresa sale:", options: ["Igual que la matriz", "Invertida (en espejo)", "De otro color", "Borrrosa"], answer: "B", order: 8 },
      { text: "La 'Buril' es una herramienta para:", options: ["Pintar nubes", "Tallar surcos en el metal o madera", "Comer", "Dormir"], answer: "B", order: 9 },
      { text: "El grabado japonés influyó mucho en el:", options: ["Barroco", "Impresionismo", "Arte Egipcio", "Cine mudo"], answer: "B", order: 10 }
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
    console.log('🚀 Iniciando Carga de Arte y Cultura Semana 3: TÉCNICAS Y EXPRESIÓN...');
    
    await updateLesson(client, 3, 1, THEORIES.c1, 'Clase 1: El Dibujo: La Ciencia del Trazo y la Proporción', QUESTIONS.c1);
    await updateLesson(client, 3, 2, THEORIES.c2, 'Clase 2: Acuarela: El Dominio de la Transparencia y el Agua', QUESTIONS.c2);
    await updateLesson(client, 3, 3, THEORIES.c3, 'Clase 3: Óleo y Acrílico: La Fuerza del Color y la Textura', QUESTIONS.c3);
    await updateLesson(client, 3, 4, THEORIES.c4, 'Clase 4: Escultura: Construyendo Formas en el Espacio Tridimensional', QUESTIONS.c4);
    await updateLesson(client, 3, 5, THEORIES.c5, 'Clase 5: Grabado: La Matriz y el Arte de la Multiplicidad', QUESTIONS.c5);

    console.log('✅ ARTE Y CULTURA SEMANA 3 COMPLETADA CON ÉXITO.');
  } catch (err) {
    console.error('❌ Error general durante el proceso:', err.message);
  } finally {
    client.release();
    await pool.end();
  }
}

populate();
