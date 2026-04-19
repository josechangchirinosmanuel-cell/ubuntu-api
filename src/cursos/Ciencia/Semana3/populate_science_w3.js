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
        <h2 style="color: #0369a1; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 4px solid #bae6fd; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">🌍</span> Clase 1: Ecosistemas: La Red de la Vida
        </h2>
        
        <p style="font-size: 1.15rem; margin-bottom: 2rem;">
            Un <strong>ecosistema</strong> es el lugar donde conviven los seres vivos y el ambiente físico que los rodea. Es un sistema dinámico donde todo está conectado: nada sobra y nada falta.
        </p>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; margin-bottom: 3rem;">
            <div style="padding: 2.5rem; background: #f0f9ff; border-radius: 24px; border-top: 10px solid #0ea5e9;">
                <h4 style="color: #0c4a6e; margin-top: 0; font-size: 1.4rem;">🌳 Factores Bióticos</h4>
                <p>Son todos los seres que tienen <strong>vida</strong> dentro del ecosistema.</p>
                <ul style="color: #0369a1;">
                    <li>Plantas (Productores).</li>
                    <li>Animales (Consumidores).</li>
                    <li>Bacterias y Hongos (Descomponedores).</li>
                </ul>
            </div>
            <div style="padding: 2.5rem; background: #f8fafc; border-radius: 24px; border-top: 10px solid #64748b;">
                <h4 style="color: #1e293b; margin-top: 0; font-size: 1.4rem;">☀️ Factores Abióticos</h4>
                <p>Son los elementos <strong>sin vida</strong> que determinan el ambiente.</p>
                <ul style="color: #475569;">
                    <li>Luz solar (Energía).</li>
                    <li>Agua y Aire.</li>
                    <li>Suelo y Temperatura.</li>
                </ul>
            </div>
        </div>

        <div style="background: #1e293b; color: white; border-radius: 20px; padding: 2.5rem;">
            <h3 style="color: #7dd3fc; margin-top: 0;">Niveles de Organización Ecológica</h3>
            <ol style="margin-bottom: 0;">
                <li style="margin-bottom: 0.5rem;"><strong>Individuo:</strong> Un solo ser vivo (ej: un lobo).</li>
                <li style="margin-bottom: 0.5rem;"><strong>Población:</strong> Grupo de individuos de la misma especie (ej: una manada de lobos).</li>
                <li style="margin-bottom: 0.5rem;"><strong>Comunidad:</strong> Conjunto de diferentes poblaciones en un área (ej: lobos, conejos y pinos).</li>
                <li><strong>Ecosistema:</strong> La comunidad más los factores abióticos del lugar.</li>
            </ol>
        </div>
    </div>
  `,
  c2: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #1e293b; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #be123c; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 4px solid #fecdd3; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">🤝</span> Clase 2: Relaciones en la Naturaleza
        </h2>
        
        <p style="font-size: 1.15rem; margin-bottom: 2rem;">
            En la naturaleza, nadie vive solo. Los seres vivos interactúan constantemente para alimentarse, protegerse o reproducirse. Estas relaciones se llaman <strong>interespecíficas</strong>.
        </p>

        <div style="background: #fff1f2; border-radius: 24px; padding: 2.5rem; border: 1px solid #fda4af; margin-bottom: 3rem;">
            <h3 style="color: #9f1239; margin-top: 0;">1. Relaciones de Beneficio</h3>
            <ul style="list-style: none; padding-left: 0;">
                <li style="margin-bottom: 1rem; padding: 1rem; background: white; border-radius: 12px; border-left: 6px solid #fb7185;">
                    <strong>Mutualismo:</strong> Ambos se benefician (ej: la abeja y la flor). La abeja come y la flor se poliniza.
                </li>
                <li style="margin-bottom: 1rem; padding: 1rem; background: white; border-radius: 12px; border-left: 6px solid #fb7185;">
                    <strong>Comensalismo:</strong> Uno se beneficia y al otro ni le ayuda ni le daña (ej: el pez rémora que viaja con el tiburón).
                </li>
            </ul>
        </div>

        <div style="background: #f8fafc; border-radius: 24px; padding: 2.5rem; border: 1px solid #e2e8f0;">
            <h3 style="color: #334155; margin-top: 0;">2. Relaciones de Conflicto</h3>
            <ul style="list-style: none; padding-left: 0;">
                <li style="margin-bottom: 1rem; padding: 1rem; background: white; border-radius: 12px; border-left: 6px solid #475569;">
                    <strong>Depredación:</strong> Uno caza y mata al otro para comer (ej: león y cebra).
                </li>
                <li style="margin-bottom: 1rem; padding: 1rem; background: white; border-radius: 12px; border-left: 6px solid #475569;">
                    <strong>Parasitismo:</strong> Uno vive a expensas del otro causándole daño sin matarlo de inmediato (ej: pulga en un perro).
                </li>
                <li style="margin-bottom: 0; padding: 1rem; background: white; border-radius: 12px; border-left: 6px solid #475569;">
                    <strong>Competencia:</strong> Dos seres luchan por el mismo recurso (comida, pareja o territorio).
                </li>
            </ul>
        </div>
    </div>
  `,
  c3: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #1e293b; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #b45309; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 4px solid #fde68a; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">⛓️</span> Clase 3: Cadena y Redes Tróficas
        </h2>
        
        <p style="font-size: 1.15rem; margin-bottom: 2rem;">
            La energía fluye en el ecosistema a través de la comida. Este flujo se representa mediante una <strong>cadena trófica</strong>, pero en la realidad es mucho más complejo: una <strong>red trófica</strong>.
        </p>

        <div style="background: linear-gradient(135deg, #fffbeb 0%, #fef3c7 100%); border-radius: 24px; padding: 2.5rem; border: 1px solid #fcd34d; margin-bottom: 3rem;">
            <h3 style="color: #78350f; margin-top: 0;">Eslabones de la Cadena</h3>
            <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem;">
                <div style="background: white; padding: 1.5rem; border-radius: 16px; text-align: center; border: 2px solid #fbbf24;">
                    <span style="font-size: 2rem;">🌱</span>
                    <h5 style="margin: 0.5rem 0;">Productores</h5>
                    <p style="font-size: 0.8rem;">Plantas. Capturan energía del sol.</p>
                </div>
                <div style="background: white; padding: 1.5rem; border-radius: 16px; text-align: center; border: 2px solid #fbbf24;">
                    <span style="font-size: 2rem;">🐰</span>
                    <h5 style="margin: 0.5rem 0;">Consumidores</h5>
                    <p style="font-size: 0.8rem;">Primarios (herbívoros) y Secundarios (carnívoros).</p>
                </div>
                <div style="background: white; padding: 1.5rem; border-radius: 16px; text-align: center; border: 2px solid #fbbf24;">
                    <span style="font-size: 2rem;">🍄</span>
                    <h5 style="margin: 0.5rem 0;">Descomponedores</h5>
                    <p style="font-size: 0.8rem;">Hongos y bacterias. Reciclan la materia.</p>
                </div>
            </div>
        </div>

        <div style="background: #1e293b; color: white; border-radius: 20px; padding: 2.5rem;">
            <h4 style="color: #fbbf24; margin-top: 0;">La Pirámide de Energía</h4>
            <p>Solo el <strong>10%</strong> de la energía pasa de un nivel a otro. Por eso, siempre hay más plantas que depredadores en un ecosistema saludable.</p>
        </div>
    </div>
  `,
  c4: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #1e293b; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #0d9488; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 4px solid #ccfbf1; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">♻️</span> Clase 4: Ciclos de la Vida: Agua y Carbono
        </h2>
        
        <p style="font-size: 1.15rem; margin-bottom: 2rem;">
            La materia no desaparece, se recicla. Los elementos químicos viajan de la atmósfera a los seres vivos y de regreso a la tierra en un movimiento infinito llamado <strong>ciclos biogeoquímicos</strong>.
        </p>

        <div style="background: #f0fdfa; border-radius: 24px; padding: 2.5rem; border: 1px solid #5eead4; margin-bottom: 3rem;">
            <h3 style="color: #0f766e; margin-top: 0;">1. El Ciclo del Agua</h3>
            <p>El agua viaja por el planeta en 4 etapas principales:</p>
            <ul style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; list-style: none; padding-left: 0;">
                <li style="padding: 1rem; background: white; border-radius: 12px; border: 1px solid #99f6e4;"><strong>Evaporación:</strong> El sol calienta el agua y sube como vapor.</li>
                <li style="padding: 1rem; background: white; border-radius: 12px; border: 1px solid #99f6e4;"><strong>Condensación:</strong> El vapor forma las nubes.</li>
                <li style="padding: 1rem; background: white; border-radius: 12px; border: 1px solid #99f6e4;"><strong>Precipitación:</strong> El agua cae como lluvia o nieve.</li>
                <li style="padding: 1rem; background: white; border-radius: 12px; border: 1px solid #99f6e4;"><strong>Infiltración:</strong> El agua regresa a los ríos y océanos.</li>
            </ul>
        </div>

        <div style="padding: 2.5rem; background: #111827; color: white; border-radius: 24px;">
            <h3 style="color: #2dd4bf; margin-top: 0;">2. El Ciclo del Carbono</h3>
            <p>Es vital para la vida. Las plantas atrapan el carbono (CO2) del aire por fotosíntesis. Los animales lo liberan al respirar. ¡El problema es que las fábricas hoy liberan demasiado carbono, causando el cambio climático!</p>
        </div>
    </div>
  `,
  c5: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #1e293b; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #15803d; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 4px solid #bbf7d0; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">🇵🇪</span> Clase 5: Biodiversidad Peruana y Protección
        </h2>
        
        <p style="font-size: 1.15rem; margin-bottom: 2rem;">
            El Perú es un país <strong>megadiverso</strong>. Gracias a la Cordillera de los Andes y las corrientes marinas, tenemos casi todos los climas del mundo y una riqueza única de especies.
        </p>

        <div style="background: #f0fdf4; border-radius: 24px; padding: 2.5rem; border: 1px solid #86efac; margin-bottom: 3rem;">
            <h3 style="color: #166534; margin-top: 0;">Riqueza Natural en Números</h3>
            <ul style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; list-style: none; padding-left: 0;">
                <li style="padding: 1.5rem; background: white; border-radius: 16px; border: 1px solid #bbf7d0; text-align: center;">
                    <span style="font-size: 1.5rem; display: block;">🦜</span> <strong>1° en Aves</strong> (en el mundo).
                </li>
                <li style="padding: 1.5rem; background: white; border-radius: 16px; border: 1px solid #bbf7d0; text-align: center;">
                    <span style="font-size: 1.5rem; display: block;">🦋</span> <strong>1° en Mariposas</strong>.
                </li>
                <li style="padding: 1.5rem; background: white; border-radius: 16px; border: 1px solid #bbf7d0; text-align: center;">
                    <span style="font-size: 1.5rem; display: block;">🥔</span> <strong>3,000+ tipos de Papas</strong>.
                </li>
                <li style="padding: 1.5rem; background: white; border-radius: 16px; border: 1px solid #bbf7d0; text-align: center;">
                    <span style="font-size: 1.5rem; display: block;">🐟</span> <strong>Enorme riqueza marina</strong>.
                </li>
            </ul>
        </div>

        <div style="background: #1e293b; color: white; padding: 2.5rem; border-radius: 20px;">
            <h4 style="color: #4ade80; margin-top: 0;">🛡️ Áreas Naturales Protegidas (ANP)</h4>
            <p>Para cuidar esta riqueza, el Estado crea espacios vigilados por el SERNANP:</p>
            <ul style="margin-bottom: 0;">
                <li><strong>Parques Nacionales:</strong> Intocables (ej: Manu, Huascarán).</li>
                <li><strong>Reservas Nacionales:</strong> Uso sostenible permitido (ej: Paracas, Titicaca).</li>
                <li><strong>Santuarios Históricos:</strong> Protegen cultura y naturaleza (ej: Machu Picchu).</li>
            </ul>
        </div>
    </div>
  `
};

const QUESTIONS = {
  c1: {
    ex: [
      { text: "¿Qué estudia la ecología?", options: ["Las rocas", "La relación entre los seres vivos y su ambiente", "Las estrellas", "La historia"], answer: "B", order: 1 },
      { text: "Un factor biótico es aquel que:", options: ["No tiene vida", "Tiene vida", "Es invisible", "Produce luz"], answer: "B", order: 2 },
      { text: "¿Cuál de estos es un factor abiótico?", options: ["Una bacteria", "La temperatura", "Un conejo", "Un hongo"], answer: "B", order: 3 },
      { text: "El conjunto de individuos de la misma especie en un área se llama:", options: ["Comunidad", "Población", "Biósfera", "Ecosistema"], answer: "B", order: 4 },
      { text: "¿Qué es un ecosistema?", options: ["Solo los animales", "Solo el suelo", "La interacción de factores bióticos y abióticos", "Un tipo de planta"], answer: "C", order: 5 },
      { text: "¿Cuál es la principal fuente de energía de casi todos los ecosistemas?", options: ["El viento", "La electricidad", "La luz solar", "El agua fría"], answer: "C", order: 6 },
      { text: "Los seres que fabrican su propio alimento se llaman:", options: ["Consumidores", "Productores", "Descomponedores", "Cazadores"], answer: "B", order: 7 },
      { text: "Una comunidad ecológica está formada por:", options: ["Varios individuos iguales", "Diferentes poblaciones conviviendo", "Solo factores abióticos", "Ninguna"], answer: "B", order: 8 },
      { text: "La Biósfera es:", options: ["Una capa del suelo", "El nivel más alto que incluye a todos los seres vivos del planeta", "Un tipo de hongo", "Un laboratorio"], answer: "B", order: 9 },
      { text: "¿Qué sucede si eliminamos un factor biótico clave?", options: ["Nada", "El ecosistema puede perder su equilibrio", "Todo mejora", "Aparece más agua"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "¿Cómo se llama el lugar físico donde vive una especie?", options: ["Nicho ecológico", "Hábitat", "Casa pública", "Sector"], answer: "B", order: 1 },
      { text: "El rol o 'profesión' que cumple un animal en el ecosistema se llama:", options: ["Hábitat", "Nicho ecológico", "Trabajo biótico", "Rango"], answer: "B", order: 2 },
      { text: "¿Cuál de estos es un ecosistema acuático?", options: ["Un desierto", "Un arrecife de coral", "Un bosque de pinos", "La puna"], answer: "B", order: 3 },
      { text: "Los descomponedores tienen la función de:", options: ["Cazar presas grandes", "Reciclar la materia orgánica muerta", "Producir oxígeno", "Calentar el suelo"], answer: "B", order: 4 },
      { text: "¿Qué factor abiótico es fundamental para la fotosíntesis?", options: ["Luz solar", "Suelo duro", "Viento", "Gravedad"], answer: "A", order: 5 },
      { text: "Un ejemplo de ecosistema terrestre es:", options: ["El océano Pacífico", "La selva amazónica", "Un lago", "Un río"], answer: "B", order: 6 },
      { text: "La ecología proviene del griego 'oikos', que significa:", options: ["Cielo", "Casa / Hogar", "Animal", "Verde"], answer: "B", order: 7 },
      { text: "Si un animal come plantas, es un factor biótico del tipo:", options: ["Productor", "Consumidor primario", "Descomponedor", "Abiótico"], answer: "B", order: 8 },
      { text: "La humedad y la presión atmosférica son factores:", options: ["Bióticos", "Abióticos", "Vivos", "Pequeños"], answer: "B", order: 9 },
      { text: "Un jardín pequeño, ¿puede ser considerado un ecosistema?", options: ["No, debe ser muy grande", "Sí, si hay interacción de vida y ambiente", "Solo si tiene piscina", "Solo si es un parque"], answer: "B", order: 10 }
    ]
  },
  c2: {
    ex: [
      { text: "¿Qué relación hay cuando ambos seres se benefician?", options: ["Parasitismo", "Mutualismo", "Depredación", "Competencia"], answer: "B", order: 1 },
      { text: "El león que caza una cebra realiza:", options: ["Mutualismo", "Depredación", "Comensalismo", "Amistad"], answer: "B", order: 2 },
      { text: "¿Cómo se llama la relación donde uno se daña y el otro se beneficia sin matarlo?", options: ["Comensalismo", "Parasitismo", "Inquilinismo", "Alianza"], answer: "B", order: 3 },
      { text: "La abeja y la flor son un ejemplo clásico de:", options: ["Competencia", "Mutualismo", "Depredación", "Parasitismo"], answer: "B", order: 4 },
      { text: "Cuando dos aves luchan por el mismo nido, hay:", options: ["Amor", "Competencia", "Mutualismo", "Comensalismo"], answer: "B", order: 5 },
      { text: "El pez rémora que se pega al tiburón para viajar y comer restos es:", options: ["Un parásito", "Un comensal", "Un depredador", "Un productor"], answer: "B", order: 6 },
      { text: "Un piojo en la cabeza de un niño es un ejemplo de:", options: ["Mutualismo", "Parasitismo", "Inquilinismo", "Depredación"], answer: "B", order: 7 },
      { text: "La relación entre el cocodrilo y el pájaro que limpia sus dientes es:", options: ["Negativa", "Mutualismo", "Depredación", "Competencia"], answer: "B", order: 8 },
      { text: "La competencia puede ser por:", options: ["Comida", "Territorio", "Pareja", "Todas las anteriores"], answer: "D", order: 9 },
      { text: "Un pájaro que hace su nido en un árbol sin dañarlo realiza:", options: ["Inquilinismo (tipo de comensalismo)", "Depredación", "Parasitismo", "Mutualismo"], answer: "A", order: 10 }
    ],
    exam: [
      { text: "¿Cuál es la principal característica del parasitismo?", options: ["Mueren ambos", "El parásito se beneficia y el hospedero se perjudica", "Se ayudan", "Es muy rápido"], answer: "B", order: 1 },
      { text: "La simbiosis es un término general para:", options: ["Peleas", "Vivir juntos en relación estrecha", "Cazar de noche", "Morir solo"], answer: "B", order: 2 },
      { text: "Un depredador suele ser:", options: ["Más pequeño que la presa", "Más fuerte o rápido que la presa", "Una planta", "Un descomponedor"], answer: "B", order: 3 },
      { text: "¿Qué sucede en el mutualismo si se separan los individuos?", options: ["Están mejor", "Ambos pueden verse afectados seriamente", "No pasa nada", "Se vuelven depredadores"], answer: "B", order: 4 },
      { text: "La relación entre las bacterias del colon y el humano es:", options: ["Mala", "Mutualismo (nos dan vitaminas y les damos comida)", "Parasitismo", "Competencia"], answer: "B", order: 5 },
      { text: "El camuflaje es una defensa típica contra la:", options: ["Competencia", "Depredación", "Mutualismo", "Luz"], answer: "B", order: 6 },
      { text: "Cuando dos leones luchan por ser el líder de la manada es competencia:", options: ["Interespecífica", "Intraespecífica (misma especie)", "Injusta", "Débil"], answer: "B", order: 7 },
      { text: "Un ejemplo de endoparásito (vive dentro) es:", options: ["La pulga", "La tenia o solitaria", "El mosquito", "La garrapata"], answer: "B", order: 8 },
      { text: "Las plantas también compiten, principalmente por:", options: ["Caminar", "Luz solar y nutrientes del suelo", "Pareja", "Agua destilada"], answer: "B", order: 9 },
      { text: "El antibiosis es una relación donde un ser:", options: ["Ayuda al otro", "Produce sustancias que impiden el crecimiento de otro (ej: hongos)", "Caza", "Huye"], answer: "B", order: 10 }
    ]
  },
  c3: {
    ex: [
      { text: "¿Quiénes ocupan el primer nivel en una cadena trófica?", options: ["Animales", "Plantas (Productores)", "Hongos", "Humanos"], answer: "B", order: 1 },
      { text: "Un conejo que come pasto es un consumidor:", options: ["Primario", "Secundario", "Terciario", "Descomponedor"], answer: "A", order: 2 },
      { text: "El tigre que come al venado es un consumidor:", options: ["Primario", "Secundario/Carnívoro", "Productor", "Hervíboro"], answer: "B", order: 3 },
      { text: "¿Cuál es la función de los descomponedores?", options: ["Cazar", "Transformar restos orgánicos en inorgánicos (abono)", "Volar", "Hacer fotosíntesis"], answer: "B", order: 4 },
      { text: "¿Qué representa la flecha en una cadena alimenticia?", options: ["Quién corre más", "El flujo de energía (quién es comido por quién)", "La dirección del viento", "La edad"], answer: "B", order: 5 },
      { text: "Una red trófica es:", options: ["Una cadena simple", "La unión de muchas cadenas alimenticias entrelazadas", "Algo para pescar", "Un grupo de científicos"], answer: "B", order: 6 },
      { text: "¿Qué sucede con la energía al subir de nivel en la pirámide?", options: ["Aumenta", "Se mantiene igual", "Disminuye (regla del 10%)", "Se vuelve azul"], answer: "C", order: 7 },
      { text: "Los animales que comen de todo (plantas y carne) son:", options: ["Herbívoros", "Omnívoros", "Carnívoros", "Autótrofos"], answer: "B", order: 8 },
      { text: "Un ejemplo de consumidor terciario es:", options: ["La vaca", "El hálcon (que come culebras)", "El pasto", "El grillo"], answer: "B", order: 9 },
      { text: "¿Quiénes inician el flujo de energía captando el sol?", options: ["Leones", "Seres humanos", "Plantas y Algas", "Bacterias"], answer: "C", order: 10 }
    ],
    exam: [
      { text: "¿Por qué los productores son la base del ecosistema?", options: ["Porque son verdes", "Porque transforman energía luminosa en alimento", "Porque son grandes", "Porque no se mueven"], answer: "B", order: 1 },
      { text: "Si desaparecen los descomponedores, el suelo:", options: ["Se vuelve más rico", "Se llenaría de desechos y perdería nutrientes", "Se pondría azul", "No pasaría nada"], answer: "B", order: 2 },
      { text: "En una pirámide de números, ¿qué hay usualmente más?", options: ["Depredadores top", "Productores", "Consumidores secundarios", "Hongos"], answer: "B", order: 3 },
      { text: "La energía en un ecosistema:", options: ["Se recicla infinitamente", "Fluye de forma unidireccional y se pierde calor", "Se crea de la nada", "No existe"], answer: "B", order: 4 },
      { text: "Un buitre que come animales muertos es un:", options: ["Productoe", "Carroñero (Detritívoro)", "Cazador activo", "Productor"], answer: "B", order: 5 },
      { text: "¿A qué nivel pertenece un hongo que crece sobre un tronco muerto?", options: ["Productor", "Descomponedor", "Consumidor primario", "Consumidor secundario"], answer: "B", order: 6 },
      { text: "El ser humano en la red trófica suele ser un:", options: ["Productor", "Consumidor omnívoro", "Descomponedor", "Abiótico"], answer: "B", order: 7 },
      { text: "Cuando un carnívoro come a otro carnívoro, es un consumidor de:", options: ["1er orden", "2do orden", "3er orden", "4to orden"], answer: "C", order: 8 },
      { text: "La biomasa es:", options: ["La cantidad de agua", "La cantidad total de materia viva en un nivel", "Un tipo de motor", "El color verde"], answer: "B", order: 9 },
      { text: "Si un pesticida mata a todos los insectos, el ave insectívora:", options: ["Muere de hambre o debe migrar", "Come piedras", "Se vuelve planta", "No le pasa nada"], answer: "A", order: 10 }
    ]
  },
  c4: {
    ex: [
      { text: "¿Qué estudia los ciclos biogeoquímicos?", options: ["El reciclaje de la materia en el planeta", "La historia de las guerras", "La música", "Los planetas"], answer: "A", order: 1 },
      { text: "¿En qué etapa del ciclo del agua se forman las nubes?", options: ["Evaporación", "Condensación", "Precipitación", "Infiltración"], answer: "B", order: 2 },
      { text: "¿Cómo regresa el agua de las nubes a la tierra?", options: ["Vaporización", "Precipitación (lluvia/nieve)", "Filtración", "Bebiendo"], answer: "B", order: 3 },
      { text: "Las plantas absorben el carbono mediante la:", options: ["Respiración", "Fotosíntesis", "Transpiración", "Combustión"], answer: "B", order: 4 },
      { text: "¿Qué gas liberamos los humanos al respirar?", options: ["Oxígeno", "Dióxido de Carbono (CO2)", "Helio", "Nitrógeno"], answer: "B", order: 5 },
      { text: "El proceso por el cual el sol convierte el agua líquida en gas es:", options: ["Solidificación", "Evaporación", "Fusión", "Lluvia"], answer: "B", order: 6 },
      { text: "El exceso de CO2 en la atmósfera causa:", options: ["Más frío", "Calentamiento Global / Efecto invernadero", "Más oxígeno", "Que el cielo sea rojo"], answer: "B", order: 7 },
      { text: "¿Qué elemento es fundamental para formar proteínas y está en el aire (78%)?", options: ["Oro", "Nitrógeno", "Hierro", "Carbono"], answer: "B", order: 8 },
      { text: "La mayor parte del agua del planeta es:", options: ["Agua dulce", "Agua salada", "Hielo puro", "Vapor"], answer: "B", order: 9 },
      { text: "Los combustibles fósiles (petróleo) al quemarse liberan:", options: ["Agua", "Carbono", "Helio", "Nada"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "¿Qué papel juegan los descomponedores en el ciclo del nitrógeno?", options: ["Lo crean de la nada", "Devuelven el nitrógeno al suelo desde cuerpos muertos", "Lo queman", "No hacen nada"], answer: "B", order: 1 },
      { text: "La transpiración es la pérdida de agua en forma de vapor por parte de:", options: ["Las rocas", "Las plantas y animales", "Los ríos", "Las nubes"], answer: "B", order: 2 },
      { text: "El ciclo del agua es impulsado principalmente por:", options: ["El viento", "La energía solar", "Los peces", "Las nubes"], answer: "B", order: 3 },
      { text: "¿Qué sucede con el carbono cuando un animal muere y se descompone?", options: ["Desaparece", "Vuelve al suelo o a la atmósfera", "Se convierte en oro", "Se congela"], answer: "B", order: 4 },
      { text: "Las plantas 'fijadoras' de nitrógeno suelen ser las:", options: ["Rosas", "Leguminosas (frijoles, habas)", "Pinos", "Cactus"], answer: "B", order: 5 },
      { text: "La lluvia ácida es causada por la contaminación del ciclo del:", options: ["Agua", "Azufre y Nitrógeno", "Carbono solamente", "Oxígeno"], answer: "B", order: 6 },
      { text: "¿Dónde se almacena la mayor cantidad de carbono en forma de fósiles?", options: ["En el aire", "Bajo el suelo y en rocas", "En las hojas", "En el agua"], answer: "B", order: 7 },
      { text: "¿Qué pasaría si el ciclo del agua se detuviera?", options: ["Habría más sol", "Se acabaría la vida tal como la conocemos", "No habría viento", "Todo sería más limpio"], answer: "B", order: 8 },
      { text: "El aumento de temperatura global altera el ciclo del agua provocando:", options: ["Solo sol", "Sequías e inundaciones extremas", "Más nieve siempre", "Nada"], answer: "B", order: 9 },
      { text: "El oxígeno que respiramos se produce en el ciclo del:", options: ["Nitrógeno", "Carbono / Fotosíntesis", "Agua", "Fósforo"], answer: "B", order: 10 }
    ]
  },
  c5: {
    ex: [
      { text: "¿Qué significa que el Perú sea un país megadiverso?", options: ["Que tiene mucha gente", "Que posee una inmensa variedad de especies y ecosistemas", "Que es muy grande en tamaño", "Que tiene muchos museos"], answer: "B", order: 1 },
      { text: "¿Qué institución peruana protege las áreas naturales?", options: ["FIFA", "SERNANP", "DNI", "RENIEC"], answer: "B", order: 2 },
      { text: "Un Parque Nacional es una unidad de protección:", options: ["Donde se puede cazar", "De carácter intangible (no se toca)", "Para hacer centros comerciales", "Privada"], answer: "B", order: 3 },
      { text: "¿En qué área protegida encontramos los manglares?", options: ["Huascarán", "Santuario Nacional Los Manglares de Tumbes", "Paracas", "Machu Picchu"], answer: "B", order: 4 },
      { text: "El Perú tiene el mayor número de especies de:", options: ["Elefantes", "Aves y Mariposas", "Pingüinos polares", "Dragones"], answer: "B", order: 5 },
      { text: "Un ejemplo de animal endémico del Perú (único en el mundo) es:", options: ["León", "Pava aliblanca / Mono choro", "Tigre", "Jirafa"], answer: "B", order: 6 },
      { text: "La Reserva Nacional de Paracas protege principalmente:", options: ["Cactus de nieve", "Ecosistemas marinos y aves guaneras", "Oro", "Bosques de pinos"], answer: "B", order: 7 },
      { text: "¿Qué factor favorece la biodiversidad en el Perú?", options: ["La Cordillera de los Andes", "Las corrientes marinas", "La ubicación tropical", "Todas las anteriores"], answer: "D", order: 8 },
      { text: "Machu Picchu es un ejemplo de:", options: ["Reserva Nacional", "Santuario Histórico", "Zoológico", "Parque de diversiones"], answer: "B", order: 9 },
      { text: "¿Cuál es el cultivo peruano con más de 3,000 variedades?", options: ["Arroz", "Papa", "Trigo", "Manzana"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "¿Cuál es la principal amenaza para la biodiversidad peruana?", options: ["La lluvia", "La deforestación y minería ilegal", "La falta de gente", "El sol"], answer: "B", order: 1 },
      { text: "Las Áreas Naturales Protegidas sirven para:", options: ["Vender madera", "Conservar la biodiversidad y servicios ambientales", "Hacer casas", "Cerrar el paso"], answer: "B", order: 2 },
      { text: "¿Cuál es el Parque Nacional más grande y biodiverso del Perú?", options: ["Manu", "Exposición", "Kennedy", "Huascarán"], answer: "A", order: 3 },
      { text: "Un bosque 'nublado' se encuentra usualmente en:", options: ["La costa", "La selva alta / ceja de selva", "El desierto", "El fondo del mar"], answer: "B", order: 4 },
      { text: "La especie Cinchona officinalis (Árbol de la Quina) figura en el:", options: ["Libro de cocina", "Escudo Nacional del Perú", "Himno Nacional", "Mapa"], answer: "B", order: 5 },
      { text: "El desarrollo sostenible busca:", options: ["Gastar todo hoy", "Usar recursos sin comprometer a las futuras generaciones", "No usar nada", "Vivir en cuevas"], answer: "B", order: 6 },
      { text: "¿Qué área protege la Puya Raimondi y el nevado más alto del Perú?", options: ["Paracas", "Parque Nacional Huascarán", "Tumbes", "Manu"], answer: "B", order: 7 },
      { text: "El Perú posee 84 de las 117 ____ que existen en el planeta.", options: ["Ciudades", "Zonas de vida", "Idiomas", "Fábricas"], answer: "B", order: 8 },
      { text: "La vicuña es un recurso natural peruano cuya lana es valiosa y habita en:", options: ["La selva", "La puna / zona andina alta", "La playa", "Los ríos"], answer: "B", order: 9 },
      { text: "¿Por qué es importante proteger el mar peruano?", options: ["Porque es azul", "Porque es uno de los más productivos del mundo", "Porque no tiene fondo", "Para que no se evapore"], answer: "B", order: 10 }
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
    console.log('🚀 Iniciando Carga de Ciencia y Tecnología Semana 3: ECOLOGÍA...');
    
    await updateLesson(client, 3, 1, THEORIES.c1, 'Clase 1: Ecosistemas: La Red Invisible que nos Sostiene', QUESTIONS.c1);
    await updateLesson(client, 3, 2, THEORIES.c2, 'Clase 2: Relaciones en la Naturaleza: De la Simbiosis a la Lucha', QUESTIONS.c2);
    await updateLesson(client, 3, 3, THEORIES.c3, 'Clase 3: Flujo de Energía: Cadenas y Redes Alimenticias', QUESTIONS.c3);
    await updateLesson(client, 3, 4, THEORIES.c4, 'Clase 4: Ciclos Biogeoquímicos: El Reciclaje Infinito de la Materia', QUESTIONS.c4);
    await updateLesson(client, 3, 5, THEORIES.c5, 'Clase 5: Biodiversidad Peruana: Un Tesoro para Proteger', QUESTIONS.c5);

    console.log('✅ CIENCIA Y TECNOLOGÍA SEMANA 3 COMPLETADA CON ÉXITO.');
  } catch (err) {
    console.error('❌ Error general durante el proceso:', err.message);
  } finally {
    client.release();
    await pool.end();
  }
}

populate();
