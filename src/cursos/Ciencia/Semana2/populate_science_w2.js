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
        <h2 style="color: #059669; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 4px solid #a7f3d0; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">🧬</span> Clase 1: La Célula: Unidad de la Vida
        </h2>
        
        <p style="font-size: 1.15rem; margin-bottom: 2rem;">
            Todo ser vivo, desde una pequeña bacteria hasta la ballena más grande, está formado por <strong>células</strong>. La célula es la unidad anatómica, fisiológica y genética de todos los organismos.
        </p>

        <div style="background: linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%); border-radius: 24px; padding: 2.5rem; margin-bottom: 3rem; border: 1px solid #86efac;">
            <h3 style="color: #064e3b; margin-top: 0; font-size: 1.6rem; border-left: 5px solid #059669; padding-left: 1rem;">Teoría Celular</h3>
            <p>Postulada por Schwann, Schleiden y Virchow, establece tres pilares fundamentales:</p>
            <ol style="margin-top: 1rem; padding-left: 1.5rem;">
                <li style="margin-bottom: 0.5rem;">Todos los seres vivos están compuestos de células.</li>
                <li style="margin-bottom: 0.5rem;">Las células son las unidades funcionales de los seres vivos.</li>
                <li>Toda célula proviene de otra célula preexistente.</li>
            </ol>
        </div>

        <h3 style="color: #065f46; font-size: 1.7rem;">Funciones Vitales Celulares</h3>
        <ul style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; padding-left: 0; list-style: none;">
            <li style="padding: 1rem; background: #fff; border: 1px solid #e2e8f0; border-radius: 12px;"><strong>Nutrición:</strong> Obtener materia y energía del entorno.</li>
            <li style="padding: 1rem; background: #fff; border: 1px solid #e2e8f0; border-radius: 12px;"><strong>Relación:</strong> Reaccionar ante estímulos externos.</li>
            <li style="padding: 1rem; background: #fff; border: 1px solid #e2e8f0; border-radius: 12px;"><strong>Reproducción:</strong> Capacidad de generar nuevas células.</li>
        </ul>
    </div>
  `,
  c2: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #1e293b; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #0891b2; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 4px solid #a5f3fc; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">🔬</span> Clase 2: Procariotas vs Eucariotas
        </h2>
        
        <p style="font-size: 1.15rem; margin-bottom: 2rem;">
            No todas las células son iguales. La gran diferencia evolutiva reside en cómo guardan su centro de mando: el material genético (ADN).
        </p>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; margin-bottom: 3rem;">
            <div style="background: #f0f9ff; border-radius: 20px; padding: 2rem; border-top: 8px solid #0891b2;">
                <h4 style="color: #164e63; margin-top: 0; font-size: 1.4rem;">Célula Procariota</h4>
                <p>Del griego <i>pro</i> (antes) y <i>karion</i> (núcleo). Son células primitivas y simples.</p>
                <ul style="padding-left: 1.2rem;">
                    <li><strong>SIN núcleo definido.</strong> El ADN flota en el citoplasma.</li>
                    <li>Suelen ser unicelulares (Bacterias).</li>
                    <li>No tienen organelos con membrana.</li>
                </ul>
            </div>
            <div style="background: #f0f9ff; border-radius: 20px; padding: 2rem; border-top: 8px solid #0284c7;">
                <h4 style="color: #0c4a6e; margin-top: 0; font-size: 1.4rem;">Célula Eucariota</h4>
                <p>Del griego <i>eu</i> (verdadero). Células complejas y modernas.</p>
                <ul style="padding-left: 1.2rem;">
                    <li><strong>CON núcleo definido</strong> por una membrana.</li>
                    <li>Forman parte de plantas, animales y hongos.</li>
                    <li>Poseen organelos especializados (mitocondrias, cloroplastos).</li>
                </ul>
            </div>
        </div>

        <div style="background: #f8fafc; border: 1px dashed #cbd5e1; padding: 2rem; border-radius: 16px;">
            <h4 style="margin-top:0;">🌱 ¿Animal o Vegetal?</h4>
            <p>Dentro de las eucariotas hay diferencias clave: Las células <strong>vegetales</strong> tienen pared celular de celulosa y cloroplastos para la fotosíntesis, mientras que las <strong>animales</strong> tienen centriolos para la división celular.</p>
        </div>
    </div>
  `,
  c3: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #1e293b; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #4f46e5; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 4px solid #c7d2fe; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">🏗️</span> Clase 3: Los Organelos: La Fábrica Celular
        </h2>
        
        <p style="font-size: 1.15rem; margin-bottom: 2rem;">
            Imagina la célula como una ciudad llena de fábricas, almacenes y centrales eléctricas. Estos "mini-órganos" especializados se llaman <strong>organelos</strong>.
        </p>

        <div style="background: #1e293b; color: white; border-radius: 24px; padding: 2.5rem; margin-bottom: 3rem;">
            <h3 style="color: #818cf8; margin-top: 0; font-size: 1.5rem;">Principales Organelos y su Función</h3>
            <table style="width: 100%; border-collapse: collapse; margin-top: 1rem;">
                <tr style="border-bottom: 1px solid #334155;">
                    <td style="padding: 1rem;"><strong>Núcleo</strong></td>
                    <td style="padding: 1rem;">Cerebro de la célula, contiene el ADN.</td>
                </tr>
                <tr style="border-bottom: 1px solid #334155;">
                    <td style="padding: 1rem;"><strong>Mitocondria</strong></td>
                    <td style="padding: 1rem;">Central eléctrica: produce energía (ATP).</td>
                </tr>
                <tr style="border-bottom: 1px solid #334155;">
                    <td style="padding: 1rem;"><strong>Ribosomas</strong></td>
                    <td style="padding: 1rem;">Fábrica de proteínas.</td>
                </tr>
                <tr style="border-bottom: 1px solid #334155;">
                    <td style="padding: 1rem;"><strong>Retículo Endoplasmático</strong></td>
                    <td style="padding: 1rem;">Sistema de transporte de materiales.</td>
                </tr>
                <tr style="border-bottom: 1px solid #334155;">
                    <td style="padding: 1rem;"><strong>Aparato de Golgi</strong></td>
                    <td style="padding: 1rem;">Empaquetado y envío de productos útiles.</td>
                </tr>
                <tr style="border-bottom: 1px solid #334155;">
                    <td style="padding: 1rem;"><strong>Lisosomas</strong></td>
                    <td style="padding: 1rem;">Sistema de limpieza y digestión celular.</td>
                </tr>
                <tr>
                    <td style="padding: 1rem;"><strong>Vacuolas</strong></td>
                    <td style="padding: 1rem;">Almacenamiento de agua y nutrientes.</td>
                </tr>
            </table>
        </div>

        <div style="padding: 2rem; background: #eef2ff; border-radius: 16px; border-left: 8px solid #4f46e5;">
            <h4 style="color: #3730a3; margin-top: 0;">💡 Dato Maestro: La Mitocondria</h4>
            <p style="margin-bottom: 0;">Las mitocondrias tienen su propio ADN, diferente al del núcleo. Se cree que hace millones de años eran bacterias libres que se unieron a otras células en una relación llamada endosimbiosis.</p>
        </div>
    </div>
  `,
  c4: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #1e293b; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #9333ea; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 4px solid #f3e8ff; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">🍄</span> Clase 4: Los Reinos Monera, Protista y Fungi
        </h2>
        
        <p style="font-size: 1.15rem; margin-bottom: 2rem;">
            La vida en la Tierra es increíblemente diversa. Para entenderla, los científicos clasifican a los seres vivos en grandes grupos llamados <strong>Trinomios o Reinos</strong>.
        </p>

        <div style="display: grid; grid-template-columns: 1fr; gap: 1.5rem; margin-bottom: 3rem;">
            <div style="padding: 2rem; background: #faf5ff; border-radius: 20px; border-left: 10px solid #a855f7;">
                <h4 style="color: #6b21a8; margin-top: 0;">🦠 Reino Monera (Bacterias)</h4>
                <p>Seres unicelulares procariotas. Son los organismos más antiguos de la Tierra. Algunos son beneficiosos (como los de nuestro intestino) y otros causan enfermedades.</p>
            </div>
            <div style="padding: 2rem; background: #faf5ff; border-radius: 20px; border-left: 10px solid #d946ef;">
                <h4 style="color: #701a75; margin-top: 0;">👾 Reino Protista</h4>
                <p>Eucariotas simples. Incluye a los <i>protozoarios</i> (como la ameba) y las <i>algas</i>. Viven principalmente en el agua.</p>
            </div>
            <div style="padding: 2rem; background: #faf5ff; border-radius: 20px; border-left: 10px solid #db2777;">
                <h4 style="color: #831843; margin-top: 0;">🍄 Reino Fungi (Hongos)</h4>
                <p>Eucariotas que no hacen fotosíntesis. Son <strong>descomponedores</strong>: absorben nutrientes de materia orgánica. Incluye setas, moho y levaduras.</p>
            </div>
        </div>

        <p style="font-size: 1.1rem; color: #6b7280; font-style: italic; text-align: center;">
            "Sin los hongos, la Tierra estaría cubierta de materia muerta, ya que son los grandes recicladores de la naturaleza."
        </p>
    </div>
  `,
  c5: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #1e293b; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #15803d; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 4px solid #bbf7d0; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">🐾</span> Clase 5: Reinos Plantae y Animalia
        </h2>
        
        <p style="font-size: 1.15rem; margin-bottom: 2rem;">
            Llegamos a los reinos más visibles y complejos. Aunque parecen opuestos, ambos son fundamentales para el equilibrio de la vida en nuestro planeta.
        </p>

        <div style="display: flex; gap: 2.5rem; margin-bottom: 3rem;">
            <div style="flex: 1; background: #f0fdf4; padding: 2.5rem; border-radius: 24px;">
                <h3 style="color: #166534; margin-top: 0;">🌲 Reino Plantae</h3>
                <p>Organismos pluricelulares <strong>autótrofos</strong>: fabrican su propio alimento mediante la fotosíntesis usando la luz solar.</p>
                <div style="margin-top: 1rem; border-top: 2px solid #bbf7d0; padding-top: 1rem;">
                    <strong>Importancia:</strong> Producen el oxígeno que respiramos y son la base de la cadena alimenticia.
                </div>
            </div>
            <div style="flex: 1; background: #f8fafc; padding: 2.5rem; border-radius: 24px;">
                <h3 style="color: #1e293b; margin-top: 0;">🦁 Reino Animalia</h3>
                <p>Organismos pluricelulares <strong>heterótrofos</strong>: deben ingerir otros seres vivos para obtener energía.</p>
                <div style="margin-top: 1rem; border-top: 2px solid #cbd5e1; padding-top: 1rem;">
                    <strong>Características:</strong> Poseen capacidad de movimiento (en su mayoría) y sistema nervioso para reaccionar al entorno.
                </div>
            </div>
        </div>

        <div style="background: #0f172a; color: white; padding: 2.5rem; border-radius: 20px;">
            <h4 style="color: #4ade80; margin-top: 0;">🔍 Clasificación de Animales</h4>
            <p>Se dividen en dos grandes grupos:</p>
            <ul style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; list-style: none; padding-left: 0;">
                <li style="padding: 1rem; background: #1e293b; border-radius: 12px;"><strong>Invertebrados:</strong> Sin columna vertebral (insectos, moluscos).</li>
                <li style="padding: 1rem; background: #1e293b; border-radius: 12px;"><strong>Vertebrados:</strong> Con columna vertebral (peces, aves, mamíferos).</li>
            </ul>
        </div>
    </div>
  `
};

const QUESTIONS = {
  c1: {
    ex: [
      { text: "¿Quién es considerado el descubridor de la célula?", options: ["Charles Darwin", "Robert Hooke", "Isaac Newton", "Albert Einstein"], answer: "B", order: 1 },
      { text: "La teoría celular afirma que toda célula proviene de:", options: ["El agua", "Otra célula preexistente", "Polvo estelar", "La nada"], answer: "B", order: 2 },
      { text: "¿Cuál es la unidad básica de la vida?", options: ["El átomo", "La célula", "El gen", "La bacteria"], answer: "B", order: 3 },
      { text: "La función que permite a la célula generar descendencia es:", options: ["Nutrición", "Relación", "Reproducción", "Respiración"], answer: "C", order: 4 },
      { text: "Un organismo formado por una sola célula se llama:", options: ["Pluricelular", "Unicelular", "Multicelular", "Acelular"], answer: "B", order: 5 },
      { text: "¿Qué función permite a la célula obtener energía?", options: ["Reproducción", "Relación", "Nutrición", "Movimiento"], answer: "C", order: 6 },
      { text: "La célula es la unidad genética porque:", options: ["Tiene colores", "Contiene el ADN", "Es muy pequeña", "No se mueve"], answer: "B", order: 7 },
      { text: "Un ejemplo de organismo unicelular es:", options: ["Un gato", "Una bacteria", "Un pino", "Un hongo champiñón"], answer: "B", order: 8 },
      { text: "La célula es la unidad anatómica porque:", options: ["Permite pensar", "Forma la estructura de los seres vivos", "Come sola", "Se divide"], answer: "B", order: 9 },
      { text: "¿Qué permite a la célula detectar cambios en su entorno?", options: ["Reproducción", "Nutrición", "Relación", "Crecimiento"], answer: "C", order: 10 }
    ],
    exam: [
      { text: "¿Cuál de estos científicos NO participó en la Teoría Celular?", options: ["Schleiden", "Schwann", "Galileo Galilei", "Virchow"], answer: "C", order: 1 },
      { text: "El microscopio fue fundamental para el descubrimiento de la célula porque:", options: ["Permite ver objetos a gran distancia", "Permite ver objetos invisibles al ojo humano", "Mide la temperatura", "Hace fotos a color"], answer: "B", order: 2 },
      { text: "¿Cuál es el postulado funcional de la teoría celular?", options: ["Todas las células tienen núcleo", "La célula realiza todas las actividades vitales", "Las células son cuadradas", "Las células no mueren"], answer: "B", order: 3 },
      { text: "¿Qué componente celular contiene la información hereditaria?", options: ["Membrana", "Citoplasma", "ADN", "Pared celular"], answer: "C", order: 4 },
      { text: "Si un tejido está formado por millones de células, el organismo es:", options: ["Unicelular", "Pluricelular", "Invisible", "Inmóvil"], answer: "B", order: 5 },
      { text: "¿Qué nivel de organización sigue a la célula?", options: ["Átomo", "Tejido", "Planeta", "Electrón"], answer: "B", order: 6 },
      { text: "La frase 'Omnis cellula e cellula' significa:", options: ["Toda célula es cuadrada", "Toda célula proviene de otra célula", "La célula es el fin", "Unidad de vida"], answer: "B", order: 7 },
      { text: "¿Qué parte de la célula la separa del medio externo?", options: ["Núcleo", "Membrana plasmática", "Ribosomas", "Mitocondria"], answer: "B", order: 8 },
      { text: "La nutrición autótrofa la realizan células que:", options: ["Comen carne", "Fabrican su propio alimento", "Comen pasto", "No comen"], answer: "B", order: 9 },
      { text: "Un ser humano tiene aproximadamente:", options: ["100 células", "Billones de células", "10 células", "Ninguna"], answer: "B", order: 10 }
    ]
  },
  c2: {
    ex: [
      { text: "¿Cuál es la principal diferencia entre procariotas y eucariotas?", options: ["El tamaño", "La presencia de núcleo", "El color", "El precio"], answer: "B", order: 1 },
      { text: "¿Qué tipo de célula tienen las bacterias?", options: ["Eucariota", "Procariota", "Vegetal", "Fúngica"], answer: "B", order: 2 },
      { text: "¿Qué significa 'Eucariota'?", options: ["Antes del núcleo", "Núcleo verdadero", "Sin núcleo", "Célula muerta"], answer: "B", order: 3 },
      { text: "¿En qué parte flota el ADN de una procariota?", options: ["En el núcleo", "En el citoplasma", "En la pared", "En el aire"], answer: "B", order: 4 },
      { text: "¿Cuál de estas células tiene cloroplastos?", options: ["Célula animal", "Célula vegetal", "Bacterias", "Célula del músculo"], answer: "B", order: 5 },
      { text: "La pared celular de las plantas está hecha de:", options: ["Grasa", "Celulosa", "Azúcar común", "Hierro"], answer: "B", order: 6 },
      { text: "¿Qué tipo de células forman nuestro cuerpo?", options: ["Procariotas", "Eucariotas animales", "Eucariotas vegetales", "Bacterias"], answer: "B", order: 7 },
      { text: "Las células eucariotas son en comparación a las procariotas:", options: ["Más pequeñas", "Más grandes y complejas", "Iguales", "Sencillas"], answer: "B", order: 8 },
      { text: "Un organelo que solo está en la célula animal es:", options: ["Cloroplasto", "Centriolo", "Vacuolas", "Pared celular"], answer: "B", order: 9 },
      { text: "¿Dónde se encuentra el núcleo en la célula eucariota?", options: ["Fuera de la célula", "En el centro (usualmente) protegido por membrana", "En la pared", "No tiene"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "¿Qué estructura protege y da forma a la célula vegetal?", options: ["Núcleo", "Pared celular", "Membrana nuclear", "Ribosoma"], answer: "B", order: 1 },
      { text: "Las células procariotas aparecieron en la Tierra:", options: ["Después de las plantas", "Hace miles de millones de años (primeras en existir)", "Ayer", "Junto con los humanos"], answer: "B", order: 2 },
      { text: "¿Qué eucariota realiza la fotosíntesis?", options: ["Célula de ratón", "Célula de hoja de roble", "Célula de hongo", "Célula de piel"], answer: "B", order: 3 },
      { text: "El ADN de la célula eucariota se encuentra dentro del:", options: ["Citoplasma", "Núcleo", "Lisosoma", "Aparato de Golgi"], answer: "B", order: 4 },
      { text: "El término 'Procariota' significa literalmente:", options: ["Con núcleo", "Antes del núcleo", "Atómica", "Pequeñita"], answer: "B", order: 5 },
      { text: "La vacuola central grande es característica de la célula:", options: ["Animal", "Vegetal", "Bacteriana", "Neurona"], answer: "B", order: 6 },
      { text: "¿Cuál no tiene organelos membranosos?", options: ["Eucariotas", "Procariotas", "Vegetales", "Animales"], answer: "B", order: 7 },
      { text: "Los cloroplastos contienen un pigmento verde llamado:", options: ["Sangre", "Clorofila", "Agua", "Aceite"], answer: "B", order: 8 },
      { text: "Los ribosomas están presentes en:", options: ["Solo eucariotas", "Tanto en procariotas como eucariotas", "Solo vegetales", "Ninguna"], answer: "B", order: 9 },
      { text: "La membrana celular es común a:", options: ["Solo animales", "Solo plantas", "Todas las células", "Solo bacterias"], answer: "C", order: 10 }
    ]
  },
  c3: {
    ex: [
      { text: "¿Qué organelo es el cerebro de la célula?", options: ["Mitocondria", "Núcleo", "Ribosoma", "Vacuola"], answer: "B", order: 1 },
      { text: "La mitocondria se encarga de producir:", options: ["Agua", "Energía (ATP)", "Comida", "Basura"], answer: "B", order: 2 },
      { text: "¿Qué organelo fabrica las proteínas?", options: ["Lisosomas", "Ribosomas", "Golgizome", "Núcleo"], answer: "B", order: 3 },
      { text: "El aparato de Golgi tiene la función de:", options: ["Limpiar", "Empacar y distribuir sustancias", "Hacer ejercicio", "Comer"], answer: "B", order: 4 },
      { text: "¿Qué organelo digiere y recicla materiales (limpieza)?", options: ["Mitocondria", "Lisosomas", "Ribosomas", "Cloroplasto"], answer: "B", order: 5 },
      { text: "Las vacuolas sirven principalmente para:", options: ["Respirar", "Almacenar sustancias y agua", "Moverse", "Pensar"], answer: "B", order: 6 },
      { text: "¿Qué organelo vegetal captura la energía solar?", options: ["Núcleo", "Cloroplasto", "Retículo", "Centriolo"], answer: "B", order: 7 },
      { text: "El retículo endoplasmático funciona como un centro de:", options: ["Juego", "Transporte y síntesis", "Descanso", "Muerte"], answer: "B", order: 8 },
      { text: "¿Cómo se llama el fluido donde flotan los organelos?", options: ["Núcleo", "Citoplasma", "Sangre", "Agua destilada"], answer: "B", order: 9 },
      { text: "¿Qué protege el ADN dentro de la célula eucariota?", options: ["Pared", "Membrana nuclear", "Piel", "Aceite"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "¿Por qué se dice que el núcleo es el centro de control?", options: ["Porque es el más grande", "Porque contiene los planos (ADN) para el funcionamiento", "Porque es azul", "Porque tiene puerta"], answer: "B", order: 1 },
      { text: "La respiración celular ocurre en la:", options: ["Membrana", "Mitocondria", "Pared", "Ribosoma"], answer: "B", order: 2 },
      { text: "El retículo endoplasmático rugoso tiene pegados:", options: ["Lisosomas", "Ribosomas", "Núcleos", "Pelos"], answer: "B", order: 3 },
      { text: "¿Qué organelo falta en la célula procariota pero abunda en la eucariota?", options: ["Ribosoma", "Mitocondria", "Membrana plasmática", "Citoplasma"], answer: "B", order: 4 },
      { text: "Los centriolos son necesarios para:", options: ["La digestión", "La división celular animal", "La fotosíntesis", "La audición"], answer: "B", order: 5 },
      { text: "La fotosíntesis ocurre específicamente en:", options: ["Las raíces", "Los cloroplastos", "El núcleo", "Las vacuolas"], answer: "B", order: 6 },
      { text: "La autofagia (auto-comerse de la célula) la realizan los:", options: ["Ribosomas", "Lisosomas", "Núcleos", "Membranas"], answer: "B", order: 7 },
      { text: "¿Qué organelo es comparado con un 'correo' por empaquetar proteínas?", options: ["Mitocondria", "Aparato de Golgi", "Vacuola", "Lisosoma"], answer: "B", order: 8 },
      { text: "La diferencia entre RE liso y rugoso es que el liso:", options: ["No tiene ribosomas", "No tiene ADN", "Es más grande", "Se mueve"], answer: "A", order: 9 },
      { text: "El ATP es la molécula de:", options: ["Agua", "Energía química", "Sal", "Viento"], answer: "B", order: 10 }
    ]
  },
  c4: {
    ex: [
      { text: "¿En qué reino están las bacterias?", options: ["Fungi", "Monera", "Protista", "Vegetal"], answer: "B", order: 1 },
      { text: "¿Qué característica tienen los seres del Reino Monera?", options: ["Son gigantes", "Son unicelulares y procariotas", "Tienen flores", "Comen carne"], answer: "B", order: 2 },
      { text: "¿Dónde viven la mayoría de los Protistas?", options: ["En el desierto", "En medios acuáticos o húmedos", "En el fuego", "En la luna"], answer: "B", order: 3 },
      { text: "Un ejemplo de hongo es:", options: ["El rosal", "El champiñón o setas", "La ballena", "El mosquito"], answer: "B", order: 4 },
      { text: "¿Los hongos realizan fotosíntesis?", options: ["Sí, como las plantas", "No, son heterótrofos descomponedores", "Solo los lunes", "Solo si hay sol"], answer: "B", order: 5 },
      { text: "La ameba pertenece al reino:", options: ["Monera", "Protista", "Fungi", "Animal"], answer: "B", order: 6 },
      { text: "Las levaduras (usadas para el pan) son:", options: ["Bacterias", "Hongos unicelulares", "Plantas", "Animales"], answer: "B", order: 7 },
      { text: "La penicilina (antibiótico) se extrae de:", options: ["Una flor", "Un hongo (moho)", "Una piedra", "Un pez"], answer: "B", order: 8 },
      { text: "¿Cuál es el reino de los seres más antiguos?", options: ["Animal", "Monera", "Fungi", "Plantae"], answer: "B", order: 9 },
      { text: "Los mohos que salen en la fruta vieja son del reino:", options: ["Vegetal", "Fungi", "Monera", "Protista"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "Los seres del reino Protista se dividen en Protozoarios y:", options: ["Plantas", "Algas", "Bacterias", "Mamíferos"], answer: "B", order: 1 },
      { text: "Las algas se parecen a las plantas porque:", options: ["Tienen raíces", "Tienen clorofila y hacen fotosíntesis", "Caminan", "Tienen pelo"], answer: "B", order: 2 },
      { text: "¿Qué estructura NO tienen las bacterias?", options: ["ADN", "Núcleo con membrana", "Membrana celular", "Ribosomas"], answer: "B", order: 3 },
      { text: "El reino Fungi se diferencia del Vegetal principalmente por:", options: ["El color", "No fabricar su propio alimento (son saprófitos)", "Vivir en el agua", "Ser unicelulares todos"], answer: "B", order: 4 },
      { text: "Los líquenes son una unión entre un hongo y:", options: ["Una bacteria", "Un alga (protista)", "Una hormiga", "Una piedra"], answer: "B", order: 5 },
      { text: "El moho del pan crece mejor en ambientes:", options: ["Secos", "Húmedos y oscuros", "Fríos", "Limpios"], answer: "B", order: 6 },
      { text: "¿Qué protista causa enfermedades como la malaria?", options: ["Levadura", "Plasmodium", "Moho", "Lactobacillus"], answer: "B", order: 7 },
      { text: "Las bacterias 'buenas' que ayudan a digerir se llaman:", options: ["Virus", "Flora intestinal / Probióticos", "Parásitos", "Moho"], answer: "B", order: 8 },
      { text: "¿Cuál es la principal función de los hongos en la naturaleza?", options: ["Hacer comida", "Descomponer materia orgánica y reciclar nutrientes", "Producir oxígeno", "Cazar animales"], answer: "B", order: 9 },
      { text: "El reino Protista es llamado el 'reino de los descartados' porque:", options: ["Son feos", "Incluye seres que no encajan en los otros reinos", "Están muertos", "No existen"], answer: "B", order: 10 }
    ]
  },
  c5: {
    ex: [
      { text: "¿Cómo se llama el proceso por el cual las plantas fabrican su alimento?", options: ["Respiración", "Fotosíntesis", "Digestión", "Sueño"], answer: "B", order: 1 },
      { text: "¿Qué gas producen las plantas y es vital para nosotros?", options: ["Dióxido de Carbono", "Oxígeno", "Helio", "Metano"], answer: "B", order: 2 },
      { text: "Los animales que comen otros animales se llaman:", options: ["Herbívoros", "Carnívoros", "Autótrofos", "Parásitos"], answer: "B", order: 3 },
      { text: "Un animal vertebrado es aquel que:", options: ["No tiene huesos", "Tiene columna vertebral", "Es verde", "Vuela"], answer: "B", order: 4 },
      { text: "Las plantas son organismos:", options: ["Heterótrofos", "Autótrofos", "Protozoarios", "Invisibles"], answer: "B", order: 5 },
      { text: "¿Cuál de estos es un animal invertebrado?", options: ["Perro", "Mariposa", "Pez", "Humano"], answer: "B", order: 6 },
      { text: "¿Qué necesitan las plantas para la fotosíntesis?", options: ["Luz solar, agua y CO2", "Solo oscuridad", "Hamburguesas", "Viento fuerte"], answer: "A", order: 7 },
      { text: "Los animales mamíferos se caracterizan por:", options: ["Poner huevos", "Alimentar a sus crías con leche", "No tener sangre", "Vivir siempre bajo el agua"], answer: "B", order: 8 },
      { text: "Una característica común a todos los animales es:", options: ["Hacer fotosíntesis", "Ser pluricelulares y heterótrofos", "Ser verdes", "Tener alas"], answer: "B", order: 9 },
      { text: "¿Cuál es la base de la cadena alimenticia?", options: ["Los animales carnívoros", "Las plantas", "Los hongos", "Los humanos"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "¿Qué órganos usan los peces para respirar bajo el agua?", options: ["Pulmones", "Branquias", "Nariz", "Piel solamente"], answer: "B", order: 1 },
      { text: "Los animales que nacen de huevos se llaman:", options: ["Vivíparos", "Ovíparos", "Invertebrados", "Hijos"], answer: "B", order: 2 },
      { text: "¿Cuál es la diferencia nutricional entre una planta y un perro?", options: ["Ninguna", "La planta es autótrofa y el perro heterótrofo", "El perro hace fotosíntesis", "La planta come carne"], answer: "B", order: 3 },
      { text: "Los insectos pertenecen al grupo de los:", options: ["Vertebrados", "Invertebrados (Artrópodos)", "Plantas", "Monera"], answer: "B", order: 4 },
      { text: "¿En qué estructura de la planta ocurre principalmente la fotosíntesis?", options: ["Raíz", "Hojas", "Tronco", "Semilla"], answer: "B", order: 5 },
      { text: "Los reptiles tienen la piel cubierta de:", options: ["Plumas", "Escamas", "Pelo", "Nada"], answer: "B", order: 6 },
      { text: "¿Qué reino es capaz de transformar energía luminosa en energía química?", options: ["Animal", "Plantae", "Fungi", "Monera"], answer: "B", order: 7 },
      { text: "¿Qué grupo de plantas NO tienen semillas y se reproducen por esporas?", options: ["Frutales", "Helechos y Musgos", "Pinos", "Rosas"], answer: "B", order: 8 },
      { text: "Un animal con 'sangre fría' es aquel que:", options: ["No tiene sangre", "Su temperatura depende del ambiente", "Es malo", "Vive en el hielo"], answer: "B", order: 9 },
      { text: "La clasificación de Linneo es la base de la:", options: ["Cocina", "Taxonomía (Clasificación de seres vivos)", "Música", "Física"], answer: "B", order: 10 }
    ]
  }
};

async function updateLesson(client, week, order, theory, title, questionsObj) {
    const lessonRes = await client.query(`
      SELECT l.id FROM lessons l JOIN courses c ON c.id = l.course_id 
      WHERE c.name = 'Ciencia y Tecnología' AND l.week = $1 AND l.order_index = $2 LIMIT 1
    `, [week, order]);

    if (lessonRes.rows.length === 0) {
      console.error(`❌ No se encontró la lección: Ciencia W${week}C${order}`);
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
    console.log(`✅ Ciencia W${week}C${order} Enriquecida con Teoría Premium y 20 preguntas.`);
}

async function populate() {
  const client = await pool.connect();
  try {
    console.log('🚀 Iniciando Carga de Ciencia y Tecnología Semana 2: VIDA Y CÉLULAS...');
    
    await updateLesson(client, 2, 1, THEORIES.c1, 'Clase 1: La Célula: El Milagro de la Vida', QUESTIONS.c1);
    await updateLesson(client, 2, 2, THEORIES.c2, 'Clase 2: Tipos de Células: El Gran Salto Evolutivo', QUESTIONS.c2);
    await updateLesson(client, 2, 3, THEORIES.c3, 'Clase 3: La Ciudad Celular: Funciones de los Organelos', QUESTIONS.c3);
    await updateLesson(client, 2, 4, THEORIES.c4, 'Clase 4: Microorganismos y Hongos: Reinos Invisibles', QUESTIONS.c4);
    await updateLesson(client, 2, 5, THEORIES.c5, 'Clase 5: Complejidad Pluricelular: Plantas y Animales', QUESTIONS.c5);

    console.log('✅ CIENCIA Y TECNOLOGÍA SEMANA 2 COMPLETADA CON ÉXITO.');
  } catch (err) {
    console.error('❌ Error general durante el proceso:', err.message);
  } finally {
    client.release();
    await pool.end();
  }
}

populate();
