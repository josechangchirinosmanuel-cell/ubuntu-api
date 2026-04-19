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
        <h2 style="color: #ea580c; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 4px solid #fed7aa; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">⚡</span> Clase 1: Fuentes de Energía: El Motor del Mundo
        </h2>
        
        <p style="font-size: 1.15rem; margin-bottom: 2rem;">
            La <strong>energía</strong> es la capacidad de realizar un trabajo o causar cambios en la materia. Nada en el universo se mueve o transforma sin energía. Se basa en una ley fundamental: "La energía no se crea ni se destruye, solo se transforma".
        </p>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; margin-bottom: 3rem;">
            <div style="padding: 2.5rem; background: #fff7ed; border-radius: 24px; border-top: 10px solid #f97316;">
                <h4 style="color: #9a3412; margin-top: 0; font-size: 1.4rem;">☀️ Energías Renovables</h4>
                <p>Provienen de fuentes inagotables o que se regeneran rápido.</p>
                <ul style="color: #c2410c;">
                    <li><strong>Solar:</strong> Del sol.</li>
                    <li><strong>Eólica:</strong> Del viento.</li>
                    <li><strong>Hidráulica:</strong> Del agua en movimiento.</li>
                    <li><strong>Biomasa:</strong> De materia orgánica.</li>
                </ul>
            </div>
            <div style="padding: 2.5rem; background: #fefce8; border-radius: 24px; border-top: 10px solid #ca8a04;">
                <h4 style="color: #854d0e; margin-top: 0; font-size: 1.4rem;">⛽ Energías No Renovables</h4>
                <p>Se encuentran en cantidades limitadas y tardan millones de años en formarse.</p>
                <ul style="color: #a16207;">
                    <li><strong>Petróleo:</strong> Combustible fósil.</li>
                    <li><strong>Gas Natural:</strong> Metano subterráneo.</li>
                    <li><strong>Carbón:</strong> Roca sedimentaria.</li>
                    <li><strong>Nuclear:</strong> Del núcleo de los átomos.</li>
                </ul>
            </div>
        </div>

        <div style="background: #1e293b; color: white; border-radius: 20px; padding: 2.5rem;">
            <h3 style="color: #fbbf24; margin-top: 0;">💡 El Reto de la Sostenibilidad</h3>
            <p style="margin-bottom: 0;">El uso excesivo de fuentes no renovables libera gases que calientan el planeta. El futuro depende del cambio hacia una <strong>Matriz Energética Limpia</strong>.</p>
        </div>
    </div>
  `,
  c2: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #1e293b; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #2563eb; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 4px solid #bfdbfe; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">🎡</span> Clase 2: Formas de Energía y Transformación
        </h2>
        
        <p style="font-size: 1.15rem; margin-bottom: 2rem;">
            La energía se manifiesta de muchas maneras. Lo más impresionante es cómo cambia constantemente de una forma a otra para ser útil.
        </p>

        <div style="background: #f0f9ff; border-radius: 24px; padding: 2.5rem; border: 1px solid #7dd3fc; margin-bottom: 3rem;">
            <h3 style="color: #0369a1; margin-top: 0;">Principales Formas de Energía</h3>
            <ul style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; list-style: none; padding-left: 0;">
                <li style="padding: 1rem; background: white; border-radius: 12px;"><strong>Mecánica:</strong> Suma de energía cinética (movimiento) y potencial (posición).</li>
                <li style="padding: 1rem; background: white; border-radius: 12px;"><strong>Química:</strong> Almacenada en alimentos, pilas y combustibles.</li>
                <li style="padding: 1rem; background: white; border-radius: 12px;"><strong>Térmica:</strong> Energía del calor (movimiento de moléculas).</li>
                <li style="padding: 1rem; background: white; border-radius: 12px;"><strong>Luminosa:</strong> Transportada por la luz.</li>
                <li style="padding: 1rem; background: white; border-radius: 12px;"><strong>Eléctrica:</strong> Movimiento de electrones.</li>
            </ul>
        </div>

        <div style="background: #1e293b; color: white; border-radius: 20px; padding: 2.5rem; margin-bottom: 3rem;">
            <h4 style="color: #60a5fa; margin-top: 0;">🔄 Ejemplo de Transformación</h4>
            <div style="display: flex; align-items: center; justify-content: space-between; text-align: center;">
                <div>⚡<br/>Eléctrica<br/>(Enchufe)</div>
                <div>➡️</div>
                <div>🔥<br/>Térmica<br/>(Plancha)</div>
                <div>O</div>
                <div>🔋<br/>Química<br/>(Batería)</div>
                <div>➡️</div>
                <div>💡<br/>Luminosa<br/>(Linterna)</div>
            </div>
        </div>
    </div>
  `,
  c3: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #1e293b; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #dc2626; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 4px solid #fecaca; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">🌡️</span> Clase 3: Calor y Temperatura
        </h2>
        
        <p style="font-size: 1.15rem; margin-bottom: 2rem;">
            Aunque solemos confundirlos, el calor y la temperatura son conceptos diferentes. Entenderlos es clave para comprender desde cómo cocinamos hasta el clima global.
        </p>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; margin-bottom: 3rem;">
            <div style="padding: 2.5rem; background: #fef2f2; border-radius: 24px; border-left: 10px solid #ef4444;">
                <h4 style="color: #991b1b; margin-top: 0;">🌡️ Temperatura</h4>
                <p>Es la medida del <strong>promedio</strong> de la energía de movimiento de las moléculas. Se mide con el termómetro en grados Celsius (°C).</p>
            </div>
            <div style="padding: 2.5rem; background: #fff7ed; border-radius: 24px; border-left: 10px solid #f97316;">
                <h4 style="color: #9a3412; margin-top: 0;">🔥 Calor</h4>
                <p>Es la <strong>energía en tránsito</strong> que fluye de un cuerpo más caliente a uno más frío. Se mide en Calorías o Joules.</p>
            </div>
        </div>

        <h3 style="color: #991b1b; font-size: 1.6rem;">¿Cómo se transmite el calor?</h3>
        <ul style="list-style: none; padding-left: 0;">
            <li style="margin-bottom: 1rem; padding: 1.5rem; background: white; border: 1px solid #fecaca; border-radius: 12px;">
                <strong>Conducción:</strong> Por contacto directo entre sólidos (ej: cuchara en sopa caliente).
            </li>
            <li style="margin-bottom: 1rem; padding: 1.5rem; background: white; border: 1px solid #fecaca; border-radius: 12px;">
                <strong>Convección:</strong> En líquidos y gases por movimiento de masas (ej: hervir agua).
            </li>
            <li style="margin-bottom: 0; padding: 1.5rem; background: white; border: 1px solid #fecaca; border-radius: 12px;">
                <strong>Radiación:</strong> A través del vacío por ondas electromagnéticas (ej: calor del Sol).
            </li>
        </ul>
    </div>
  `,
  c4: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #1e293b; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #1e1b4b; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 4px solid #cbd5e1; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">🌌</span> Clase 4: El Universo y el Sistema Solar
        </h2>
        
        <p style="font-size: 1.15rem; margin-bottom: 2rem;">
            Somos un pequeño punto azul en la inmensidad del cosmos. El Sistema Solar es nuestro hogar, un vecindario regido por la gravedad y la luz de nuestra estrella: el Sol.
        </p>

        <div style="background: #0f172a; color: white; border-radius: 24px; padding: 2.5rem; margin-bottom: 3rem; border: 1px solid #334155;">
            <h3 style="color: #38bdf8; margin-top: 0;">Nuestros Vecinos Planetarios</h3>
            <p>Se dividen en dos grupos principales:</p>
            <ul style="padding-left: 1.5rem;">
                <li style="margin-bottom: 1rem;"><strong style="color: #7dd3fc;">Planetas Rocosos:</strong> Pequeños y sólidos. Mercurio, Venus, Tierra y Marte.</li>
                <li><strong style="color: #7dd3fc;">Planetas Gaseosos (Gigantes):</strong> Enormes y sin superficie sólida. Júpiter, Saturno, Urano y Neptuno.</li>
            </ul>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem;">
            <div style="padding: 2rem; background: white; border: 1px solid #e2e8f0; border-radius: 16px;">
                <h4 style="color: #1e293b; margin-top:0;">☀️ El Sol</h4>
                <p style="font-size: 0.9rem;">Contiene el 99.8% de la masa de todo el sistema. Su gravedad mantiene a todos en órbita.</p>
            </div>
            <div style="padding: 2rem; background: white; border: 1px solid #e2e8f0; border-radius: 16px;">
                <h4 style="color: #1e293b; margin-top:0;">🛡️ La Tierra</h4>
                <p style="font-size: 0.9rem;">El único planeta con agua líquida constante y una atmósfera rica en oxígeno y nitrógeno.</p>
            </div>
        </div>
    </div>
  `,
  c5: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #1e293b; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #0d9488; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 4px solid #ccfbf1; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">🚀</span> Clase 5: El Futuro: Ciencia y Tecnología
        </h2>
        
        <p style="font-size: 1.15rem; margin-bottom: 2rem;">
            La ciencia no se detiene. Hoy estamos viviendo una revolución tecnológica que cambiará cómo vivimos, nos curamos y protegemos el medio ambiente.
        </p>

        <div style="background: #f0fdfa; border-radius: 24px; padding: 2.5rem; border: 1px solid #5eead4; margin-bottom: 3rem;">
            <h3 style="color: #0f766e; margin-top: 0;">Campos de Vanguardia</h3>
            <ul style="list-style: none; padding-left: 0;">
                <li style="margin-bottom: 1rem; display: flex; gap: 1rem; align-items: center;">
                    <div style="background: #5eead4; color: white; padding: 10px; border-radius: 50%;">🧬</div>
                    <div><strong>Biotecnología:</strong> Usar seres vivos para crear medicinas o mejorar cultivos.</div>
                </li>
                <li style="margin-bottom: 1rem; display: flex; gap: 1rem; align-items: center;">
                    <div style="background: #5eead4; color: white; padding: 10px; border-radius: 50%;">🤖</div>
                    <div><strong>IA y Robótica:</strong> Máquinas que aprenden y nos ayudan en tareas complejas.</div>
                </li>
                <li style="margin-bottom: 0; display: flex; gap: 1rem; align-items: center;">
                    <div style="background: #5eead4; color: white; padding: 10px; border-radius: 50%;">🌱</div>
                    <div><strong>Eco-Tecnología:</strong> Soluciones para limpiar el aire y los océanos.</div>
                </li>
            </ul>
        </div>

        <div style="padding: 2.5rem; background: #0f172a; color: white; border-radius: 20px; text-align: center;">
            <h4 style="color: #2dd4bf; margin-top: 0;">¡Tú eres el futuro!</h4>
            <p style="margin-bottom: 0; font-style: italic;">"La mejor forma de predecir el futuro es inventándolo." — Alan Kay. La ciencia te da las herramientas para ser parte de esta creación.</p>
        </div>
    </div>
  `
};

const QUESTIONS = {
  c1: {
    ex: [
      { text: "¿Cuál es la ley fundamental de la energía?", options: ["Se crea de la nada", "No se crea ni se destruye, solo se transforma", "Siempre desaparece", "Es solo para luz"], answer: "B", order: 1 },
      { text: "Una fuente de energía renovable es la que:", options: ["Se acaba pronto", "Tarda millones de años en hacerse", "Es inagotable o se regenera rápido", "Solo sale de pilas"], answer: "C", order: 2 },
      { text: "¿Qué energía obtenemos del viento?", options: ["Solar", "Eólica", "Química", "Hidráulica"], answer: "B", order: 3 },
      { text: "El petróleo y el carbón son ejemplos de:", options: ["Energía limpia", "Fuentes renovables", "Fuentes no renovables (fósiles)", "Viento"], answer: "C", order: 4 },
      { text: "¿Qué energía usa el calor del interior de la tierra?", options: ["Geotérmica", "Nuclear", "Eólica", "Biomasa"], answer: "A", order: 5 },
      { text: "La energía que obtenemos de la caída del agua es:", options: ["Atómica", "Solar", "Hidroeléctrica / Hidráulica", "Química"], answer: "C", order: 6 },
      { text: "¿Cuál es la principal desventaja de los combustibles fósiles?", options: ["Son muy baratos", "Liberan gases contaminantes (efecto invernadero)", "No se pueden transportar", "No existen"], answer: "B", order: 7 },
      { text: "Los paneles solares transforman la energía luminosa en:", options: ["Agua", "Energía Eléctrica", "Viento", "Gas"], answer: "B", order: 8 },
      { text: "Un ejemplo de biomasa es:", options: ["Un panel solar", "Leña o desechos orgánicos", "Una pila", "Un rayo"], answer: "B", order: 9 },
      { text: "La energía nuclear se obtiene de:", options: ["Quemar basura", "El núcleo de los átomos", "El viento fuerte", "Las mareas"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "La unidad de energía en el Sistema Internacional es el:", options: ["Newton", "Joule (Julio)", "Grado", "Metro"], answer: "B", order: 1 },
      { text: "¿Cuál de estos NO es un combustible fósil?", options: ["Carbón", "Gas Natural", "Uranio", "Petróleo"], answer: "C", order: 2 },
      { text: "La energía de las mareas se llama:", options: ["Eólica", "Mareomotriz", "Geotérmica", "Biomasa"], answer: "B", order: 3 },
      { text: "¿Qué fuente de energía es la base de la vida en la Tierra?", options: ["El Petróleo", "El Sol", "El Carbón", "Las Pilas"], answer: "B", order: 4 },
      { text: "Ahorrar energía en casa sirve para:", options: ["Que el recibo sea más caro", "Cuidar el planeta y reducir contaminación", "Tener más sueño", "Nada"], answer: "B", order: 5 },
      { text: "La energía lumínica viaja a través de:", options: ["Cables solamente", "Ondas electromagnéticas", "Tuberías", "El suelo"], answer: "B", order: 6 },
      { text: "Un aerogenerador transforma energía mecánica (viento) en:", options: ["Eléctrica", "Térmica", "Sonora", "Química"], answer: "A", order: 7 },
      { text: "¿Qué país destaca por su gran potencial hidroeléctrico?", options: ["Todos", "Perú (gracias a sus ríos y Andes)", "Solo desiertos", "Ninguno"], answer: "B", order: 8 },
      { text: "Las fuentes no renovables tienen en común que:", options: ["Son infinitas", "Son limitadas y se agotan", "No contaminan", "Son gratis"], answer: "B", order: 9 },
      { text: "Transformar basura en energía es un proceso de:", options: ["Solar", "Valorización energética de biomasa", "Eólica", "Nuclear"], answer: "B", order: 10 }
    ]
  },
  c2: {
    ex: [
      { text: "¿Qué es la energía mecánica?", options: ["Solo electricidad", "Suma de energía cinética y potencial", "Energía del imán", "Energía de la luz"], answer: "B", order: 1 },
      { text: "La energía asociada al movimiento se llama:", options: ["Cinética", "Potencial", "Térmica", "Nuclear"], answer: "A", order: 2 },
      { text: "Una pila o batería almacena energía:", options: ["Luminosa", "Química", "Eólica", "Hidráulica"], answer: "B", order: 3 },
      { text: "El calor es una manifestación de la energía:", options: ["Térmica", "Eléctrica", "Química", "Gravitatoria"], answer: "A", order: 4 },
      { text: "¿Qué transformación ocurre en una bombilla (foco)?", options: ["Luz a electricidad", "Eléctrica a Luminosa y Térmica", "Química a Térmica", "Mecánica a Química"], answer: "B", order: 5 },
      { text: "Un objeto a gran altura tiene mucha energía:", options: ["Cinética", "Potencial gravitatoria", "Química", "Eléctrica"], answer: "B", order: 6 },
      { text: "La energía sonora se transmite mediante:", options: ["Luz", "Vibraciones del aire o medios", "Vacío", "Imanes"], answer: "B", order: 7 },
      { text: "Comer nos da energía _____ para movernos.", options: ["Eléctrica", "Química", "Luminosa", "Atómica"], answer: "B", order: 8 },
      { text: "En un ventilador, la energía eléctrica se transforma en:", options: ["Química", "Mecánica (movimiento)", "Potencial", "Solar"], answer: "B", order: 9 },
      { text: "¿Se puede crear energía de la nada?", options: ["Sí, con magia", "No, solo se transforma", "Sí, en el laboratorio", "A veces"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "Un coche frenado en la cima de una colina tiene energía:", options: ["Cinética máxima", "Potencial máxima", "Cero total", "Química"], answer: "B", order: 1 },
      { text: "La energía que mantiene unidos los neutrones y protones es:", options: ["Eléctrica", "Nuclear", "Térmica", "Química"], answer: "B", order: 2 },
      { text: "El sonido no se propaga en:", options: ["El agua", "El vacío", "El hierro", "El aire"], answer: "B", order: 3 },
      { text: "Un volcán en erupción libera gran cantidad de energía:", options: ["Térmica y Mecánica", "Solo luminosa", "Eólica", "Nuclear"], answer: "A", order: 4 },
      { text: "¿Qué organelo celular transforma energía química (glucosa) en ATP?", options: ["Núcleo", "Mitocondria", "Ribosoma", "Lisosoma"], answer: "B", order: 5 },
      { text: "La energía interna de un cuerpo depende de:", options: ["Su color", "El movimiento de sus moléculas", "Su nombre", "Su precio"], answer: "B", order: 6 },
      { text: "El calor que sentimos de una fogata es energía térmica en:", options: ["Descanso", "Tránsito", "Hielo", "Cristal"], answer: "B", order: 7 },
      { text: "La eficiencia energética consiste en:", options: ["Gastar más", "Obtener el mismo resultado con menos energía", "No usar luz", "Tener cables gruesos"], answer: "B", order: 8 },
      { text: "Un rayo en una tormenta tiene energía:", options: ["Eléctrica, luminosa y sonora", "Solo sonora", "Solo química", "Eólica"], answer: "A", order: 9 },
      { text: "¿Qué científicos demostraron la conservación de la energía?", options: ["Mayer, Joule y Helmholtz", "Solo Einstein", "Duchamp", "Picasso"], answer: "A", order: 10 }
    ]
  },
  c3: {
    ex: [
      { text: "¿Qué es el calor?", options: ["Lo mismo que temperatura", "Energía en tránsito entre cuerpos a diferente temperatura", "Una medida de grados", "Un tipo de ropa"], answer: "B", order: 1 },
      { text: "La temperatura se mide con el:", options: ["Barómetro", "Termómetro", "Cronómetro", "Metro"], answer: "B", order: 2 },
      { text: "La unidad de temperatura más usada en Perú es:", options: ["Fahrenheit", "Celsius (°C)", "Kelvin", "Pulgadas"], answer: "B", order: 3 },
      { text: "El calor fluye siempre de:", options: ["Frío a Caliente", "Caliente a Frío", "Arriba a abajo", "Derecha a izquierda"], answer: "B", order: 4 },
      { text: "¿Cómo se llama la transmisión de calor en sólidos por contacto?", options: ["Radiación", "Conducción", "Convección", "Fusión"], answer: "B", order: 5 },
      { text: "El calor del Sol llega a la Tierra por:", options: ["Cables", "Radiación", "Tuberías", "Convección"], answer: "B", order: 6 },
      { text: "Un metal que transmite bien el calor se llama:", options: ["Aislante", "Conductor térmico", "Reflector", "Transparente"], answer: "B", order: 7 },
      { text: "La madera y el tecnopor son buenos:", options: ["Conductores", "Aislantes térmicos", "Aumentadores", "Líquidos"], answer: "B", order: 8 },
      { text: "Al calentar agua, esta hierve por:", options: ["Radiación", "Convección", "Conducción", "Pensamiento"], answer: "B", order: 9 },
      { text: "¿Qué le pasa a la mayoría de cuerpos cuando se calientan?", options: ["Se encogen", "Se dilatan (aumentan tamaño)", "Se vuelven negros", "No cambian"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "El equilibrio térmico se alcanza cuando:", options: ["Un cuerpo está más frío", "Ambos cuerpos tienen la misma temperatura", "Ambos están en el vacío", "Se queman"], answer: "B", order: 1 },
      { text: "¿A qué temperatura hierve el agua a nivel del mar?", options: ["0 °C", "100 °C", "50 °C", "200 °C"], answer: "B", order: 2 },
      { text: "¿Y a qué temperatura se congela?", options: ["-100 °C", "0 °C", "10 °C", "32 °C"], answer: "B", order: 3 },
      { text: "La escala absoluta de temperatura usada en ciencia es:", options: ["Celsius", "Kelvin (K)", "Fahrenheit", "Reaumur"], answer: "B", order: 4 },
      { text: "El calor 'específico' es la cantidad de calor necesaria para:", options: ["Cocinar un huevo", "Elevar 1 grado la temperatura de 1 gramo de sustancia", "Derretir un glaciar", "Hacer vapor"], answer: "B", order: 5 },
      { text: "¿Por qué los mangos de las sartenes son de plástico o madera?", options: ["Para que sean más feos", "Porque son aislantes y no queman la mano", "Porque son más baratos", "Porque pesan menos"], answer: "B", order: 6 },
      { text: "El aire caliente tiende a:", options: ["Bajar", "Subir (es menos denso)", "Quedarse quieto", "Desaparecer"], answer: "B", order: 7 },
      { text: "El calor latente es la energía necesaria para:", options: ["Cambiar de temperatura", "Cambiar de estado (fusión/vaporización)", "Brillar", "Moverse"], answer: "B", order: 8 },
      { text: "Las ondas de microondas calientan por:", options: ["Conducción", "Radiación", "Contacto", "Frotamiento"], answer: "B", order: 9 },
      { text: "Un abrigo de lana te mantiene caliente porque:", options: ["Produce calor", "Es un aislante que atrapa aire y evita que pierdas calor", "Es rojo", "No sirve"], answer: "B", order: 10 }
    ]
  },
  c4: {
    ex: [
      { text: "¿Cuál es el centro de nuestro Sistema Solar?", options: ["La Tierra", "El Sol", "Júpiter", "La Luna"], answer: "B", order: 1 },
      { text: "¿Cuál es el planeta más grande?", options: ["Marte", "Júpiter", "Tierra", "Neptuno"], answer: "B", order: 2 },
      { text: "El planeta rojo se llama:", options: ["Venus", "Marte", "Saturno", "Mercurio"], answer: "B", order: 3 },
      { text: "¿Cuál es el planeta más cercano al Sol?", options: ["Tierra", "Mercurio", "Venus", "Plutón"], answer: "B", order: 4 },
      { text: "El planeta famoso por sus anillos visibles es:", options: ["Urano", "Saturno", "Júpiter", "Marte"], answer: "B", order: 5 },
      { text: "Nosotros vivimos en el _____ planeta del sistema solar.", options: ["Primer", "Segundo", "Tercer", "Quinto"], answer: "C", order: 6 },
      { text: "La fuerza que atrae a los objetos hacia el centro de la Tierra es:", options: ["Viento", "Gravedad", "Magnetismo", "Luz"], answer: "B", order: 7 },
      { text: "La Luna es nuestro:", options: ["Planeta vecino", "Satélite natural", "Estrella guía", "Cometa"], answer: "B", order: 8 },
      { text: "Nuestra galaxia se llama:", options: ["Andrómeda", "Vía Láctea", "Sistema Solar", "Universo 1"], answer: "B", order: 9 },
      { text: "Los planetas gigantes gaseosos son:", options: ["Planetas muy fríos", "Júpiter, Saturno, Urano y Neptuno", "Marte y Venus", "Solo Júpiter"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "¿Qué planeta es el más caliente debido a su densa atmósfera?", options: ["Mercurio", "Venus", "Marte", "Tierra"], answer: "B", order: 1 },
      { text: "El movimiento de la Tierra sobre su propio eje causa:", options: ["Las estaciones", "El día y la noche", "Los sismos", "Los eclipses"], answer: "B", order: 2 },
      { text: "El movimiento alrededor del Sol causa:", options: ["El día", "Las estaciones del año (traslación)", "El viento", "La marea"], answer: "B", order: 3 },
      { text: "¿Cuál es la estrella más cercana a la Tierra?", options: ["Sirio", "El Sol", "Alfa Centauri", "La Estrella Polar"], answer: "B", order: 4 },
      { text: "Un eclipse solar ocurre cuando:", options: ["La Luna se pone entre la Tierra y el Sol", "La Tierra tapa al sol", "El sol explota", "No hay nubes"], answer: "A", order: 5 },
      { text: "Plutón es actualmente clasificado como:", options: ["Planeta gigante", "Planeta enano", "Asteroide", "Estrella"], answer: "B", order: 6 },
      { text: "¿Qué cinturón de rocas separa a los planetas rocosos de los gaseosos?", options: ["Cinturón de Orión", "Cinturón de Asteroides", "Cinturón de Kuiper", "Ninguno"], answer: "B", order: 7 },
      { text: "El año bisiesto ocurre cada 4 años porque el año dura:", options: ["365 días", "365 días y 6 horas", "400 días", "360 días"], answer: "B", order: 8 },
      { text: "¿Cuál es el planeta con vientos más veloces?", options: ["Tierra", "Neptuno", "Mercurio", "Venus"], answer: "B", order: 9 },
      { text: "La astronomía estudia:", options: ["Los signos del zodiaco", "Los astros y leyes del universo", "Las rocas de la tierra", "El clima"], answer: "B", order: 10 }
    ]
  },
  c5: {
    ex: [
      { text: "¿Qué es la Biotecnología?", options: ["Hacer robots", "Usar seres vivos o parte de ellos para crear productos", "Solo leer libros de ciencia", "Plantar flores"], answer: "B", order: 1 },
      { text: "Un ejemplo de biotecnología antigua es:", options: ["Hacer pan y yogur", "Hacer computadoras", "Volar aviones", "Pintar paredes"], answer: "A", order: 2 },
      { text: "La IA (Inteligencia Artificial) busca imitar:", options: ["El movimiento del agua", "La inteligencia humana en máquinas", "El sonido del viento", "La fuerza del mar"], answer: "B", order: 3 },
      { text: "¿Qué es un transgénico?", options: ["Un robot", "Un organismo modificado genéticamente", "Un tipo de coche", "Una medicina"], answer: "B", order: 4 },
      { text: "La tecnología sostenible busca:", options: ["Gastar todo rápido", "Proteger el medio ambiente mientras progresamos", "Eliminar las fábricas", "No usar celulares"], answer: "B", order: 5 },
      { text: "La nanotecnología trabaja con materiales:", options: ["Gigantes", "Extremadamente pequeños (átomos/moléculas)", "Luminosos", "Blandos"], answer: "B", order: 6 },
      { text: "Un beneficio de la robótica es:", options: ["Dormir más", "Ayudar en tareas peligrosas o cirugías de alta precisión", "Comer por nosotros", "No tiene beneficios"], answer: "B", order: 7 },
      { text: "¿Qué es el reciclaje tecnológico?", options: ["Botar las compus al río", "Recuperar materiales valiosos de aparatos viejos", "Vender celulares caros", "No existe"], answer: "B", order: 8 },
      { text: "Las vacunas modernas son un avance de:", options: ["Ingeniería Civil", "Ciencia de la salud y Biotecnología", "Mecánica", "Astronomía"], answer: "B", order: 9 },
      { text: "La ciencia ayuda a resolver problemas de:", options: ["Salud", "Alimentación", "Energía", "Todas las anteriores"], answer: "D", order: 10 }
    ],
    exam: [
      { text: "¿Cuál es una consecuencia ética de la biotecnología?", options: ["Aumentar la producción", "El riesgo de modificar la vida de forma incontrolada", "Cerrar los laboratorios", "Ser más rápidos"], answer: "B", order: 1 },
      { text: "La telemedicina permite:", options: ["Operar sin doctores", "Atención médica a distancia usando tecnología", "Hacer ejercicio solo", "Teletransportarse"], answer: "B", order: 2 },
      { text: "¿Qué técnica usa el ADN para identificar personas?", options: ["Arqueología", "Huella Genética (Prueba de ADN)", "Ecografía", "Rayos X"], answer: "B", order: 3 },
      { text: "La realidad aumentada sirve para:", options: ["Dormir bien", "Ver información digital sobre el mundo real", "Cerrar los ojos", "Borrar la memoria"], answer: "B", order: 4 },
      { text: "El hidrógeno verde es una tecnología para:", options: ["Pintar pasto", "Producir combustible limpio sin CO2", "Limpiar el mar", "No sirve"], answer: "B", order: 5 },
      { text: "¿Cuál es el objetivo final de la investigación científica?", options: ["Ganar premios", "Mejorar la calidad de vida y entender el universo", "Hacer todo más caro", "Tener muchos libros"], answer: "B", order: 6 },
      { text: "Un 'Smart City' o Ciudad Inteligente usa tecnología para:", options: ["Ser más bonita", "Gestionar mejor recursos y transporte", "Tener más luces", "Cobrar más"], answer: "B", order: 7 },
      { text: "La exploración espacial beneficia a la Tierra mediante:", options: ["Nuevos materiales y tecnologías satelitales (GPS)", "Traer marcianos", "No beneficia", "Gastar dinero"], answer: "A", order: 8 },
      { text: "La bioinformática une la biología con:", options: ["La cocina", "La computación y algoritmos", "La música", "La pintura"], answer: "B", order: 9 },
      { text: "¿Por qué es importante la curiosidad en la ciencia?", options: ["Porque causa problemas", "Es el motor para hacerse preguntas y descubrir lo desconocido", "Para ser chismoso", "No es importante"], answer: "B", order: 10 }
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
    console.log('🚀 Iniciando Carga de Ciencia y Tecnología Semana 4: ENERGÍA Y EL COSMOS...');
    
    await updateLesson(client, 4, 1, THEORIES.c1, 'Clase 1: Fuentes de Energía: El Motor que Mueve al Mundo', QUESTIONS.c1);
    await updateLesson(client, 4, 2, THEORIES.c2, 'Clase 2: La Transformación de la Energía: Un Ciclo Infinito', QUESTIONS.c2);
    await updateLesson(client, 3, 3, THEORIES.c3, 'Clase 3: Calor y Temperatura: Comprendiendo el Agite Molecular', QUESTIONS.c3);
    await updateLesson(client, 4, 4, THEORIES.c4, 'Clase 4: Nuestro Lugar en el Cosmos: El Sistema Solar', QUESTIONS.c4);
    await updateLesson(client, 4, 5, THEORIES.c5, 'Clase 5: El Futuro hoy: Ciencia, Tecnología y Sostenibilidad', QUESTIONS.c5);

    console.log('✅ CIENCIA Y TECNOLOGÍA SEMANA 4 COMPLETADA CON ÉXITO.');
  } catch (err) {
    console.error('❌ Error general durante el proceso:', err.message);
  } finally {
    client.release();
    await pool.end();
  }
}

populate();
