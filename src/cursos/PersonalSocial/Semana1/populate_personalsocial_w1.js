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
        <h2 style="color: #6366f1; font-size: 2.25rem; margin-bottom: 1.5rem; border-bottom: 4px solid #c7d2fe; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">🌟</span> Clase 1: Autoestima y Autoconocimiento
        </h2>
        
        <p style="font-size: 1.2rem; margin-bottom: 2rem; font-weight: 400; color: #475569;">
            El viaje más importante que emprenderás en tu vida no es hacia un lugar lejano, sino hacia <strong>tu propio interior</strong>. El autoconocimiento es la base de una vida plena y exitosa.
        </p>

        <div style="background: linear-gradient(135deg, #eef2ff 0%, #e0e7ff 100%); border-radius: 24px; padding: 2.5rem; margin-bottom: 3rem; border: 1px solid #c7d2fe; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05);">
            <h3 style="color: #3730a3; margin-top: 0; font-size: 1.6rem;">¿Qué es la Autoestima?</h3>
            <p>La autoestima es la <strong>valoración</strong>, percepción o juicio que una persona hace de sí misma en base a sus pensamientos, sentimientos y experiencias. No se trata de creerse "perfecto", sino de reconocer nuestra valía a pesar de nuestras imperfecciones.</p>
            
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; margin-top: 1.5rem;">
                <div style="background: white; padding: 1.5rem; border-radius: 16px; border-left: 6px solid #818cf8;">
                    <h4 style="color: #4338ca; margin: 0 0 0.5rem 0;">Autoestima Alta</h4>
                    <p style="font-size: 0.95rem; margin: 0;">Confianza en las propias capacidades, resiliencia ante el fracaso y respeto por los demás.</p>
                </div>
                <div style="background: white; padding: 1.5rem; border-radius: 16px; border-left: 6px solid #f87171;">
                    <h4 style="color: #b91c1c; margin: 0 0 0.5rem 0;">Autoestima Baja</h4>
                    <p style="font-size: 0.95rem; margin: 0;">Miedo al rechazo, inseguridad constante y tendencia a compararse negativamente.</p>
                </div>
            </div>
        </div>

        <h3 style="color: #1e1b4b; font-size: 1.75rem;">Elementos del Autoconocimiento</h3>
        <p>Para conocernos mejor, debemos explorar cuatro áreas fundamentales:</p>
        <ul style="list-style: none; padding: 0; display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 3rem;">
            <li style="background: #f8fafc; padding: 1.2rem; border-radius: 12px; border: 1px solid #e2e8f0;"><strong>1. Identidad:</strong> ¿Quién soy yo? Mis valores y creencias.</li>
            <li style="background: #f8fafc; padding: 1.2rem; border-radius: 12px; border: 1px solid #e2e8f0;"><strong>2. Aptitudes:</strong> ¿En qué soy bueno? Mis talentos naturales.</li>
            <li style="background: #f8fafc; padding: 1.2rem; border-radius: 12px; border: 1px solid #e2e8f0;"><strong>3. Limitaciones:</strong> ¿Qué me cuesta más? Áreas de mejora.</li>
            <li style="background: #f8fafc; padding: 1.2rem; border-radius: 12px; border: 1px solid #e2e8f0;"><strong>4. Motivaciones:</strong> ¿Qué me impulsa de verdad? Mis sueños.</li>
        </ul>

        <div style="background: #1e293b; color: white; border-radius: 20px; padding: 2.5rem; margin-bottom: 3rem;">
            <h3 style="color: #818cf8; margin-top: 0;">💡 Ejemplo: La Escalera de la Autoestima</h3>
            <p>Imagina una escalera donde cada peldaño te lleva más alto:</p>
            <ol style="color: #cbd5e1;">
                <li><strong>Autoconocimiento:</strong> Sé que soy impaciente pero artístico.</li>
                <li><strong>Autoconcepto:</strong> Creo que soy una persona creativa.</li>
                <li><strong>Autoevaluación:</strong> Mi creatividad es una virtud valiosa.</li>
                <li><strong>Autoaceptación:</strong> Acepto mi impaciencia y trabajo en ella.</li>
                <li><strong>Autorrespeto:</strong> No permito que me menosprecien.</li>
                <li><strong>AUTOESTIMA:</strong> Me quiero y confío en mí.</li>
            </ol>
        </div>

        <div style="border: 2px dashed #6366f1; border-radius: 16px; padding: 2rem; background: #f5f3ff;">
            <h4 style="color: #4338ca; margin-top: 0;">🧘 Ejercicio de Reflexión</h4>
            <p>Escribe 3 frases que empiecen con "Yo soy...", 3 con "Yo puedo..." y 3 con "Yo valgo por...". Leelas frente al espejo todas las mañanas durante un mes. Notarás cómo tu diálogo interno empieza a cambiar.</p>
        </div>
    </div>
  `,
  c2: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #334155; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #ec4899; font-size: 2.25rem; margin-bottom: 1.5rem; border-bottom: 4px solid #fbcfe8; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">🧠</span> Clase 2: Inteligencia Emocional
        </h2>
        
        <p style="font-size: 1.2rem; margin-bottom: 2rem; color: #475569;">
            Las emociones son como el clima: cambian constantemente, pero nosotros podemos aprender a ser los navegantes de nuestra propia tormenta.
        </p>

        <div style="background: #fdf2f8; border-radius: 24px; padding: 2.5rem; margin-bottom: 3rem; border: 1px solid #fbcfe8;">
            <h3 style="color: #9d174d; margin-top: 0; font-size: 1.6rem;">Los 5 Pilares de Daniel Goleman</h3>
            <ol style="margin-top: 1rem;">
                <li style="margin-bottom: 0.8rem;"><strong>Autoconciencia:</strong> Reconocer qué emoción siento ahora (miedo, ira, alegría).</li>
                <li style="margin-bottom: 0.8rem;"><strong>Autorregulación:</strong> Capacidad de manejar las emociones intensas sin explotar.</li>
                <li style="margin-bottom: 0.8rem;"><strong>Automotivación:</strong> Dirigir las emociones hacia un objetivo a pesar de los obstáculos.</li>
                <li style="margin-bottom: 0.8rem;"><strong>Empatía:</strong> "Ponerme en los zapatos del otro" y entender sus sentimientos.</li>
                <li><strong>Habilidades Sociales:</strong> Comunicarme de forma asertiva y construir vínculos sanos.</li>
            </ol>
        </div>

        <h3 style="color: #831843; font-size: 1.75rem;">¿Cómo regular la Ira y la Frustración?</h3>
        <p>No se trata de "reprimir" la emoción, sino de <strong>transformarla</strong>. Aquí tienes la técnica del semáforo:</p>
        
        <div style="display: flex; flex-direction: column; gap: 1rem; margin-bottom: 3rem;">
            <div style="display: flex; align-items: center; gap: 1.5rem; background: #fee2e2; padding: 1.5rem; border-radius: 16px;">
                <div style="width: 40px; height: 40px; background: #ef4444; border-radius: 50%;"></div>
                <div><strong>ROJO: ALTO.</strong> Siento que voy a explotar. Me detengo y respiro.</div>
            </div>
            <div style="display: flex; align-items: center; gap: 1.5rem; background: #fef3c7; padding: 1.5rem; border-radius: 16px;">
                <div style="width: 40px; height: 40px; background: #f59e0b; border-radius: 50%;"></div>
                <div><strong>AMARILLO: PIENSO.</strong> Busco soluciones. ¿Qué puedo hacer sin lastimarme ni lastimar a otros?</div>
            </div>
            <div style="display: flex; align-items: center; gap: 1.5rem; background: #dcfce7; padding: 1.5rem; border-radius: 16px;">
                <div style="width: 40px; height: 40px; background: #10b981; border-radius: 50%;"></div>
                <div><strong>VERDE: ACTÚO.</strong> Pongo en práctica la mejor solución con asertividad.</div>
            </div>
        </div>

        <div style="background: #111827; color: white; border-radius: 20px; padding: 2.5rem; margin-bottom: 3rem; border: 1px solid #374151;">
            <h3 style="color: #f472b6; margin-top: 0;">💡 Concepto Clave: Asertividad</h3>
            <p>Es la capacidad de expresar lo que sientes y piensas de manera directa y honesta, pero <strong>sin agredir</strong> al otro. Es el punto medio perfecto entre la pasividad (callarse todo) y la agresividad (gritar o insultar).</p>
        </div>
    </div>
  `,
  c3: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #334155; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #f59e0b; font-size: 2.25rem; margin-bottom: 1.5rem; border-bottom: 4px solid #fde68a; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">⚡</span> Clase 3: Pubertad y Adolescencia
        </h2>
        
        <p style="font-size: 1.2rem; margin-bottom: 2rem; color: #475569;">
            Tu cuerpo está cambiando, y tu mente también. Es como si el sistema operativo de tu vida se estuviera actualizando a una versión Pro. ¡No entres en pánico!
        </p>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; margin-bottom: 3rem;">
            <div style="background: #fffbeb; padding: 2rem; border-radius: 24px; border-top: 8px solid #f59e0b;">
                <h4 style="color: #92400e; margin-top: 0; font-size: 1.4rem;">Cambios Físicos</h4>
                <ul style="padding-left: 1.2rem;">
                    <li>Crecimiento acelerado (Estirón).</li>
                    <li>Aparición de vello corporal.</li>
                    <li>Cambios en la voz (especialmente varones).</li>
                    <li>Desarrollo de caracteres sexuales.</li>
                </ul>
            </div>
            <div style="background: #fffbeb; padding: 2rem; border-radius: 24px; border-top: 8px solid #d97706;">
                <h4 style="color: #92400e; margin-top: 0; font-size: 1.4rem;">Cambios Emocionales</h4>
                <ul style="padding-left: 1.2rem;">
                    <li>Búsqueda de mayor independencia.</li>
                    <li>Importancia extrema del grupo de amigos.</li>
                    <li>Fluctuaciones en el estado de ánimo.</li>
                    <li>Aparición de nuevas inquietudes y dudas.</li>
                </ul>
            </div>
        </div>

        <div style="background: #fafaf9; border: 1px solid #e7e5e4; border-radius: 20px; padding: 2.5rem; margin-bottom: 3rem;">
            <h3 style="color: #44403c; margin-top: 0;">El Cerebro Adolescente</h3>
            <p>¿Sabías que tu cerebro está en <strong>remodelación</strong>? La corteza prefrontal (encargada del razonamiento y control de impulsos) es la última en madurar. Por eso, a veces tomamos riesgos sin pensar. ¡Tu cerebro es como un Ferrari con frenos de bicicleta!</p>
        </div>

        <div style="padding: 2rem; background: #0f172a; color: white; border-radius: 16px; display: flex; gap: 1.5rem; align-items: center;">
            <div style="font-size: 3rem;">👂</div>
            <div>
                <h4 style="margin: 0; color: #fcd34d;">Consejo del Docente</h4>
                <p style="margin: 0.5rem 0 0 0; color: #94a3b8;">Habla con un adulto de confianza (tus padres, tíos o profesores) sobre los cambios que sientes. Lo que hoy te parece un "gran problema", ellos ya lo vivieron y pueden guiarte.</p>
            </div>
        </div>
    </div>
  `,
  c4: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #334155; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #10b981; font-size: 2.25rem; margin-bottom: 1.5rem; border-bottom: 4px solid #a7f3d0; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">⚖️</span> Clase 4: Toma de Decisiones
        </h2>
        
        <p style="font-size: 1.2rem; margin-bottom: 2rem; color: #475569;">
            Cada elección que haces es un ladrillo en la construcción de tu futuro. Aprender a decidir no significa no equivocarse, sino saber elegir con conciencia.
        </p>

        <div style="background: white; border-radius: 24px; padding: 2.5rem; margin-bottom: 3rem; border: 1px solid #e2e8f0; box-shadow: 0 10px 15px -3px rgba(0,0,0,0.05);">
            <h3 style="color: #064e3b; margin-top: 0; font-size: 1.6rem;">Proceso de Decisión Ética</h3>
            <ol style="margin-top: 1.5rem;">
                <li style="margin-bottom: 1rem;"><strong>Identificar el Dilema:</strong> ¿Qué es lo que realmente debo decidir?</li>
                <li style="margin-bottom: 1rem;"><strong>Buscar Opciones:</strong> No solo hay A o B, a veces hay una opción C que no hemos visto.</li>
                <li style="margin-bottom: 1rem;"><strong>Analizar Consecuencias:</strong> ¿Cómo me afecta a mí? ¿Cómo afecta a los demás a corto y largo plazo?</li>
                <li style="margin-bottom: 1rem;"><strong>Elegir según Valores:</strong> ¿Esta decisión va de acuerdo con lo que valoro (honestidad, respeto, salud)?</li>
                <li><strong>Evaluar el Resultado:</strong> Después de decidir, ¿fue lo correcto? ¿Qué aprendí?</li>
            </ol>
        </div>

        <div style="background: #ecfdf5; border-left: 8px solid #10b981; padding: 2rem; border-radius: 16px; margin-bottom: 3rem;">
            <h4 style="color: #065f46; margin-top: 0;">🛑 El Peligro de la Presión de Grupo</h4>
            <p>Muchos adolescentes toman decisiones equivocadas solo para "encajar". Recuerda: <strong>Tu valor no depende de la aprobación de los demás.</strong> Un verdadero amigo respetará tu decisión de decir "NO" a algo que te daña.</p>
        </div>

        <div style="background: #1e293b; color: white; border-radius: 16px; padding: 2rem;">
            <h4 style="color: #34d399; margin-top: 0;">Ejemplo del "Filtro de las 10:10:10"</h4>
            <p>Antes de decidir, pregúntate:</p>
            <ul>
                <li>¿Cómo me sentiré con esto en 10 minutos?</li>
                <li>¿Cómo me sentiré en 10 meses?</li>
                <li>¿Cómo me sentiré en 10 años?</li>
            </ul>
        </div>
    </div>
  `,
  c5: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #334155; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #8b5cf6; font-size: 2.25rem; margin-bottom: 1.5rem; border-bottom: 4px solid #ddd6fe; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">🚀</span> Clase 5: Mi Proyecto de Vida
        </h2>
        
        <p style="font-size: 1.2rem; margin-bottom: 2rem; color: #475569;">
            Tu vida es como un libro en blanco y tú eres el autor. ¿Qué historia quieres escribir?
        </p>

        <div style="background: linear-gradient(135deg, #f5f3ff 0%, #ede9fe 100%); border-radius: 24px; padding: 2.5rem; margin-bottom: 3rem; border: 1px solid #ddd6fe;">
            <h3 style="color: #4c1d95; margin-top: 0; font-size: 1.6rem;">La Técnica SMART para metas</h3>
            <p>Para que un sueño se convierta en realidad, necesita ser una meta SMART:</p>
            <ul style="list-style: none; padding: 0;">
                <li style="margin-bottom: 0.5rem;">🎯 <strong>S</strong> (Specific): Específica.</li>
                <li style="margin-bottom: 0.5rem;">📊 <strong>M</strong> (Measurable): Medible.</li>
                <li style="margin-bottom: 0.5rem;">✅ <strong>A</strong> (Achievable): Alcanzable.</li>
                <li style="margin-bottom: 0.5rem;">💡 <strong>R</strong> (Relevant): Relevante para ti.</li>
                <li>⏱️ <strong>T</strong> (Time-bound): Con un plazo de tiempo.</li>
            </ul>
        </div>

        <h3 style="color: #2e1065; font-size: 1.75rem;">El Árbol de la Vida</h3>
        <p>Una herramienta gráfica para visualizar tu proyecto:</p>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; margin-bottom: 3rem;">
            <div style="background: white; border: 1px solid #e2e8f0; padding: 1.5rem; border-radius: 16px;">
                <h4 style="color: #7c3aed; margin-top: 0;">Raíces</h4>
                <p style="font-size: 0.9rem;">Mi origen, mi familia, lo que me da soporte.</p>
            </div>
            <div style="background: white; border: 1px solid #e2e8f0; padding: 1.5rem; border-radius: 16px;">
                <h4 style="color: #7c3aed; margin-top: 0;">Tallo</h4>
                <p style="font-size: 0.9rem;">Mis fortalezas y lo que me mantiene firme.</p>
            </div>
            <div style="background: white; border: 1px solid #e2e8f0; padding: 1.5rem; border-radius: 16px;">
                <h4 style="color: #7c3aed; margin-top: 0;">Ramas y Hojas</h4>
                <p style="font-size: 0.9rem;">Mis metas, aspiraciones y deseos.</p>
            </div>
            <div style="background: white; border: 1px solid #e2e8f0; padding: 1.5rem; border-radius: 16px;">
                <h4 style="color: #7c3aed; margin-top: 0;">Frutos</h4>
                <p style="font-size: 0.9rem;">Mis logros y lo que tengo para ofrecer al mundo.</p>
            </div>
        </div>

        <div style="background: #1e1b4b; color: white; border-radius: 20px; padding: 2.5rem; border: 2px solid #8b5cf6;">
            <h4 style="margin-top: 0; color: #a5b4fc;">📢 Recuerda:</h4>
            <p style="margin-bottom: 0; font-style: italic;">"El éxito no es la clave de la felicidad. La felicidad es la clave del éxito. Si amas lo que haces, tendrás éxito". El proyecto de vida es flexible; puedes ajustarlo mientras creces y descubres nuevas pasiones.</p>
        </div>
    </div>
  `
};

const QUESTIONS = {
  c1: {
    ex: [
      { text: "¿Qué es la autoestima?", options: ["Creerse superior a los demás", "El valor que nos damos a nosotros mismos", "Tener mucho dinero", "Ser el mejor en todo"], answer: "B", order: 1 },
      { text: "El autoconocimiento consiste en:", options: ["Conocer la vida de los famosos", "Aprender historia universal", "Conocer nuestras virtudes, debilidades y valores", "Saber mucho de matemáticas"], answer: "C", order: 2 },
      { text: "Un elemento de la autoestima baja es:", options: ["Aceptar los errores", "Miedo constante al rechazo", "Confiar en los amigos", "Ser puntual"], answer: "B", order: 3 },
      { text: "¿Cuál es el primer peldaño en la formación de la autoestima?", options: ["El autorespeto", "El autoconcepto", "El autoconocimiento", "La fama"], answer: "C", order: 4 },
      { text: "Tener una buena autoestima nos ayuda a:", options: ["Nunca equivocarnos", "Ser mejores que todos", "Afrontar los problemas con resiliencia", "No necesitar amigos"], answer: "C", order: 5 },
      { text: "El autoconcepto es:", options: ["Lo que mis padres dicen de mí", "La imagen o idea que tengo de mí mismo", "Lo que publico en redes sociales", "Mi nombre completo"], answer: "B", order: 6 },
      { text: "¿Qué significa 'resiliencia'?", options: ["Saber pelear", "Capacidad de recuperarse de la adversidad", "Ser muy flexible", "No sentir dolor"], answer: "B", order: 7 },
      { text: "Para mejorar mi autoestima debo:", options: ["Compararme con influencers", "Criticarme por mis errores", "Hablarme con cariño y reconocer mis logros", "Comprar ropa cara"], answer: "C", order: 8 },
      { text: "Las limitaciones son áreas que:", options: ["Debemos ocultar", "Podemos mejorar con esfuerzo", "No tienen importancia", "Son imposibles de cambiar"], answer: "B", order: 9 },
      { text: "Aceptarse a uno mismo significa:", options: ["Conformarse con todo", "Reconocer quién soy con virtudes y defectos", "Creerse perfecto", "Ignorar lo malo"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "No es un componente de la autoestima:", options: ["Autoconcepto", "Autoaceptación", "Autoritarismo", "Autorrespeto"], answer: "C", order: 1 },
      { text: "Si una persona dice 'No sirvo para nada', está demostrando:", options: ["Humildad", "Baja autoestima", "Realismo", "Sinceridad"], answer: "B", order: 2 },
      { text: "El autoconocimiento permite:", options: ["Juzgar a los demás", "Tomar mejores decisiones para nuestra vida", "Adivinar el futuro", "Ser popular"], answer: "B", order: 3 },
      { text: "Valorar nuestras raíces y familia fortalece nuestra:", options: ["Identidad", "Estatura", "Inteligencia", "Velocidad"], answer: "A", order: 4 },
      { text: "¿Cuál de estos NO es un pilar del autoconocimiento?", options: ["Intereses", "Capacidades", "La vida de los vecinos", "Valores"], answer: "C", order: 5 },
      { text: "El autorrespeto implica:", options: ["Hacer lo que uno quiera sin importar nada", "Cuidar nuestra integridad física y emocional", "Ser arrogante", "No escuchar a nadie"], answer: "B", order: 6 },
      { text: "La comparación constante con otros suele:", options: ["Mejorar la autoestima", "Dañar la autoestima", "Ser muy útil", "No afectar"], answer: "B", order: 7 },
      { text: "Una persona con autoestima sana:", options: ["Pide perdón por todo", "Acepta críticas constructivas", "Nunca se equivoca", "Siempre está triste"], answer: "B", order: 8 },
      { text: "La identidad personal se construye:", options: ["Solo en la niñez", "A lo largo de toda la vida", "En un solo día", "Por internet"], answer: "B", order: 9 },
      { text: "El autoconocimiento es un proceso:", options: ["Terminal", "Continuo y dinámico", "Aburrido", "Innecesario"], answer: "B", order: 10 }
    ]
  },
  c2: {
    ex: [
      { text: "¿A qué autor se le atribuye la popularización de la Inteligencia Emocional?", options: ["Albert Einstein", "Daniel Goleman", "Sigmund Freud", "Stephen Hawking"], answer: "B", order: 1 },
      { text: "¿Qué es la empatía?", options: ["Sentir lástima por otros", "Entender y compartir los sentimientos de los demás", "Ser muy gracioso", "No tener problemas"], answer: "B", order: 2 },
      { text: "La autorregulación emocional sirve para:", options: ["Eliminar las emociones", "Manejar las emociones de forma saludable", "Ocultar lo que sentimos", "Hacer que otros lloren"], answer: "B", order: 3 },
      { text: "¿Qué se debe hacer en la etapa ROJA del semáforo emocional?", options: ["Gritar fuerte", "Detenerse y respirar (Parar)", "Patear algo", "Seguir hablando"], answer: "B", order: 4 },
      { text: "Ser asertivo significa:", options: ["Quedarse callado", "Gritar para que te escuchen", "Expresar sentimientos con respeto y firmeza", "Ser muy rápido"], answer: "C", order: 5 },
      { text: "Una emoción primaria es:", options: ["La nostalgia", "La alegría", "El orgullo", "La envidia"], answer: "B", order: 6 },
      { text: "La automotivación nos ayuda a:", options: ["Darnos por vencidos", "Persistir hacia nuestras metas", "Dormir más", "Ser envidiosos"], answer: "B", order: 7 },
      { text: "Las habilidades sociales permiten:", options: ["Vivir solo", "Relacionarnos mejor con los demás", "Manipular personas", "Ganar siempre"], answer: "B", order: 8 },
      { text: "Sentir miedo ante un peligro es:", options: ["Algo malo que hay que evitar", "Una respuesta natural de protección", "De cobardes", "Inútil"], answer: "B", order: 9 },
      { text: "Para manejar la ira es recomendable:", options: ["Insultar", "Realizar respiraciones profundas", "Guardárselo todo", "Culpar a otros"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "La inteligencia emocional es más importante para el éxito que el:", options: ["Dinero", "Coeficiente Intelectual (CI)", "Deporte", "Nombre"], answer: "B", order: 1 },
      { text: "La comunicación agresiva se caracteriza por:", options: ["Escuchar al otro", "Criticar, juzgar o gritar", "Pedir por favor", "Hablar bajito"], answer: "B", order: 2 },
      { text: "La escucha activa implica:", options: ["Oír ruidos", "Prestar atención total al mensaje del otro", "Esperar el turno para gritar", "Mirar el cel"], answer: "B", order: 3 },
      { text: "Un beneficio de la inteligencia emocional es:", options: ["Ser el jefe siempre", "Mejores relaciones y menor estrés", "Tener superpoderes", "No dormir"], answer: "B", order: 4 },
      { text: "¿Qué sucede si no autorregulamos nuestras emociones?", options: ["Somos más felices", "Podemos dañar vínculos y nuestra salud", "Nada", "Mejoramos el estudio"], answer: "B", order: 5 },
      { text: "Las emociones secundarias son:", options: ["Más rápidas", "Mezclas de emociones básicas y cultura", "Solo para niños", "Inexistentes"], answer: "B", order: 6 },
      { text: "Reconocer que estoy envidioso es un ejercicio de:", options: ["Maldad", "Autoconciencia", "Baja autoestima", "Orgullo"], answer: "B", order: 7 },
      { text: "La frustración aparece cuando:", options: ["Logramos algo", "No conseguimos lo que deseamos", "Dormimos mucho", "Ganamos un premio"], answer: "B", order: 8 },
      { text: "En el semáforo emocional, el verde significa:", options: ["Parar", "Actuar con la mejor solución", "Pensar", "Dormir"], answer: "B", order: 9 },
      { text: "La asertividad protege nuestro(a):", options: ["Salud física", "Dignidad y derechos", "Coche", "Dinero"], answer: "B", order: 10 }
    ]
  },
  c3: {
    ex: [
      { text: "La pubertad es una etapa de:", options: ["Solo juegos", "Cambios biológicos y maduración sexual", "Vejez", "Nacimiento"], answer: "B", order: 1 },
      { text: "¿Qué glándula inicia los cambios en la pubertad?", options: ["Hígado", "Hipófisis (Pituitaria)", "Corazón", "Pulmones"], answer: "B", order: 2 },
      { text: "Un cambio físico común en las mujeres es:", options: ["Cambio de voz profundo", "Aparición de la menstruación", "Barba", "Vello facial fuerte"], answer: "B", order: 3 },
      { text: "Un cambio físico común en los varones es:", options: ["Ensanchamiento de caderas", "Engrosamiento de la voz", "Uso de maquillaje", "Ninguno"], answer: "B", order: 4 },
      { text: "La adolescencia se caracteriza por la búsqueda de:", options: ["Reglas estrictas", "Identidad e independencia", "Volver a ser bebé", "Dinero"], answer: "B", order: 5 },
      { text: "El acné es común en la pubertad debido a:", options: ["Falta de higiene solamente", "Cambios hormonales", "La lluvia", "La mala suerte"], answer: "B", order: 6 },
      { text: "¿Por qué el grupo de amigos se vuelve tan importante?", options: ["Porque dan dinero", "Buscan pertenencia y apoyo mutuo", "Para pelear", "Para no estudiar"], answer: "B", order: 7 },
      { text: "Los cambios de ánimo repentinos se deben en gran parte a:", options: ["La comida", "Las hormonas", "El clima", "La televisión"], answer: "B", order: 8 },
      { text: "La pubertad suele empezar entre los:", options: ["2 y 5 años", "9 y 14 años", "20 y 30 años", "50 y 60 años"], answer: "B", order: 9 },
      { text: "Cuidar la higiene personal en esta etapa es:", options: ["Malo", "Fundamental por el aumento de sudoración", "Opcional", "Solo para niñas"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "La corteza prefrontal del cerebro termina de madurar aproximadamente a los:", options: ["10 años", "25 años", "5 años", "50 años"], answer: "B", order: 1 },
      { text: "La maduración sexual permite la capacidad de:", options: ["Correr rápido", "Reproducción", "Volar", "Hablar idiomas"], answer: "B", order: 2 },
      { text: "Un carácter sexual secundario es:", options: ["El nombre", "El vello axilar", "La inteligencia", "La estatura"], answer: "B", order: 3 },
      { text: "La adolescencia es una etapa:", options: ["De enfermedad", "De transición entre la niñez y la adultez", "Innecesaria", "Solo mental"], answer: "B", order: 4 },
      { text: "El 'estirón' se refiere a:", options: ["Dormir mucho", "Crecimiento rápido de la estatura", "Hacer yoga", "Enojo"], answer: "B", order: 5 },
      { text: "Enfrentar los cambios con información ayuda a:", options: ["Tener miedo", "Vivirlos con naturalidad y menos ansiedad", "Ser el más popular", "No cambiar"], answer: "B", order: 6 },
      { text: "La atracción por otras personas es:", options: ["Mala", "Normal y parte del desarrollo afectivo", "Extraña", "Grave"], answer: "B", order: 7 },
      { text: "El pensamiento de los adolescentes se vuelve más:", options: ["Simple", "Abstracto y crítico", "Irreal", "Infantil"], answer: "B", order: 8 },
      { text: "Es importante que los adolescentes tengan:", options: ["Espacios de confianza y diálogo", "Mucho dinero", "Soledad absoluta", "Solo videojuegos"], answer: "A", order: 9 },
      { text: "Los cambios en la pubertad son:", options: ["Iguales para todos", "Diferentes en ritmo para cada persona", "Instantáneos", "Secretos"], answer: "B", order: 10 }
    ]
  },
  c4: {
    ex: [
      { text: "Tener autonomía significa:", options: ["Hacer lo que manden siempre", "Capacidad de actuar según el propio criterio", "Vivir solo", "No tener reglas"], answer: "B", order: 1 },
      { text: "El primer paso para decidir es:", options: ["Elegir rápido", "Identificar el problema o dilema", "Lanzar una moneda", "Preguntar a todos"], answer: "B", order: 2 },
      { text: "¿Qué debemos evaluar en cada opción antes de decidir?", options: ["El color", "Las consecuencias a corto y largo plazo", "Si es barata", "Si a todos les gusta"], answer: "B", order: 3 },
      { text: "La presión de grupo puede ser:", options: ["Solo positiva", "Solo negativa", "Tanto positiva como negativa", "Inexistente"], answer: "C", order: 4 },
      { text: "Un valor esencial en la toma de decisiones es:", options: ["La rapidez", "La responsabilidad", "La fuerza", "La suerte"], answer: "B", order: 5 },
      { text: "Si una decisión me daña o daña a otros, entonces:", options: ["Es buena", "No es una decisión ética ni responsable", "Depende", "No importa"], answer: "B", order: 6 },
      { text: "Decidir bajo los efectos de una emoción intensa (como ira) suele ser:", options: ["Lo mejor", "Poco recomendable", "Indiferente", "Muy sabio"], answer: "B", order: 7 },
      { text: "¿Qué es un dilema ético?", options: ["Un tipo de helado", "Situación donde se debe elegir entre valores en conflicto", "Una regla matemática", "Un viaje"], answer: "B", order: 8 },
      { text: "Aprender de las malas decisiones se llama:", options: ["Fracaso", "Experiencia y aprendizaje", "Pérdida de tiempo", "Mala suerte"], answer: "B", order: 9 },
      { text: "Ser autónomo implica también:", options: ["Asumir las consecuencias de los actos", "No pedir nunca ayuda", "Ser rebelde", "Ignorar a los padres"], answer: "A", order: 10 }
    ],
    exam: [
      { text: "La presión de grupo negativa busca que tú:", options: ["Mejores tus notas", "Actúes contra tus valores o salud", "Seas puntual", "Ayudes a otros"], answer: "B", order: 1 },
      { text: "Saber decir 'NO' ante una presión negativa es una muestra de:", options: ["Debilidad", "Asertividad y carácter", "Falta de respeto", "Miedo"], answer: "B", order: 2 },
      { text: "¿Qué factor influye más en nuestras decisiones?", options: ["Nuestros valores y creencias", "El clima", "La televisión solamente", "Los horóscopos"], answer: "A", order: 3 },
      { text: "Una decisión responsable busca el bienestar de:", options: ["Solo uno mismo", "Uno mismo y de los demás", "Nadie", "Solo los amigos"], answer: "B", order: 4 },
      { text: "Las decisiones de hoy afectan:", options: ["Solo hoy", "Nuestra vida futura", "Nada", "Solo el pasado"], answer: "B", order: 5 },
      { text: "El filtro 10:10:10 sirve para:", options: ["Hacer ejercicio", "Ganar perspectiva sobre una decisión", "Contar dinero", "Cocinar"], answer: "B", order: 6 },
      { text: "Ser una persona íntegra significa actuar según:", options: ["La conveniencia", "Nuestros valores inclusos si nadie nos ve", "Lo que digan los demás", "La publicidad"], answer: "B", order: 7 },
      { text: "Delegar una decisión importante a otros es mostrar:", options: ["Mucha inteligencia", "Falta de autonomía", "Mucha confianza", "Rapidez"], answer: "B", order: 8 },
      { text: "Informarse antes de decidir reduce el:", options: ["Tiempo", "Riesgo de error", "Interés", "Hambre"], answer: "B", order: 9 },
      { text: "La ética en las decisiones se basa en el:", options: ["Egoísmo", "Respeto, justicia y honestidad", "Poder", "Dinero"], answer: "B", order: 10 }
    ]
  },
  c5: {
    ex: [
      { text: "¿Qué es un proyecto de vida?", options: ["Un dibujo", "Un plan estratégico sobre lo que queremos ser y hacer", "Una tarea escolar", "Un sueño irrealizable"], answer: "B", order: 1 },
      { text: "En la técnica SMART, la 'S' significa:", options: ["Simple", "Específica (Specific)", "Social", "Segura"], answer: "B", order: 2 },
      { text: "Una meta a corto plazo se cumple en:", options: ["10 años", "Días o semanas", "Nunca", "20 años"], answer: "B", order: 3 },
      { text: "En el 'Árbol de la Vida', las raíces representan:", options: ["Tus metas", "Tus orígenes y soporte familiar", "Tus miedos", "Tus amigos"], answer: "B", order: 4 },
      { text: "El proyecto de vida debe ser:", options: ["Rígido e incambiable", "Flexible y adaptable", "Secreto", "Solo para adultos"], answer: "B", order: 5 },
      { text: "Tener un proyecto de vida nos ayuda a:", options: ["Sentirnos presionados", "Dar sentido y dirección a nuestras acciones", "Ganar la lotería", "Dormir más"], answer: "B", order: 6 },
      { text: "Una meta medible (M) es aquella que:", options: ["Es bonita", "Se puede cuantificar o verificar su progreso", "Es muy difícil", "Es secreta"], answer: "B", order: 7 },
      { text: "Las fortalezas en un proyecto de vida son:", options: ["Nuestros puntos débiles", "Nuestras capacidades y talentos", "Los obstáculos", "La gente mala"], answer: "B", order: 8 },
      { text: "La misión personal es:", options: ["Un viaje espacial", "Nuestra razón de ser en el presente", "Lo que otros quieren de mí", "Una película"], answer: "B", order: 9 },
      { text: "La visión personal es:", options: ["Lo que veo hoy", "Cómo me veo en el futuro (sueño)", "Un examen de vista", "El pasado"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "Un proyecto de vida ayuda a prevenir:", options: ["El resfrío", "Conductas de riesgo y falta de propósito", "El crecimiento", "La lluvia"], answer: "B", order: 1 },
      { text: "La perseverancia es fundamental para:", options: ["Abandonar pronto", "Lograr nuestras metas a pesar de las dificultades", "Ser gracioso", "No hacer nada"], answer: "B", order: 2 },
      { text: "En el 'Árbol de la Vida', los frutos son:", options: ["Los miedos", "Tus logros y éxitos", "La familia", "El alimento"], answer: "B", order: 3 },
      { text: "Para cumplir un sueño, primero debemos convertirlo en:", options: ["Un secreto", "Una meta concreta", "Una queja", "Algo imposible"], answer: "B", order: 4 },
      { text: "La autoevaluación en el proyecto de vida sirve para:", options: ["Castigarse", "Revisar avances y ajustar el camino", "Presumir ante otros", "Enojarte"], answer: "B", order: 5 },
      { text: "El término 'Resiliencia' en el proyecto de vida es:", options: ["No sentir nada", "Superar fracasos y seguir adelante", "Cambiar de meta siempre", "Rendirse"], answer: "B", order: 6 },
      { text: "Un proyecto de vida integral incluye áreas:", options: ["Solo profesional", "Personal, familiar, social y profesional", "Solo deportiva", "Inexistentes"], answer: "B", order: 7 },
      { text: "Ponerle fecha a una meta (Time-bound) ayuda a:", options: ["Estresarse", "Evitar la postergación (procrastinación)", "Olvidarla", "Que no se cumpla"], answer: "B", order: 8 },
      { text: "Tu proyecto de vida depende principalmente de:", options: ["La suerte", "Tus decisiones y esfuerzo", "Tus vecinos", "El gobierno"], answer: "B", order: 9 },
      { text: "¿Qué significa que una meta sea Realista?", options: ["Que es un sueño", "Que es posible de alcanzar según recursos y tiempo", "Que es aburrida", "Que es fácil"], answer: "B", order: 10 }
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
    console.log('🚀 Iniciando Carga de Personal Social Semana 1...');
    
    await updateLesson(client, 1, 1, THEORIES.c1, 'Clase 1: El Poder de Tu Identidad y Autoestima', QUESTIONS.c1);
    await updateLesson(client, 1, 2, THEORIES.c2, 'Clase 2: Inteligencia Emocional: El Capitán de Tu Barco', QUESTIONS.c2);
    await updateLesson(client, 1, 3, THEORIES.c3, 'Clase 3: Pubertad y Adolescencia: Una Aventura de Cambios', QUESTIONS.c3);
    await updateLesson(client, 1, 4, THEORIES.c4, 'Clase 4: Toma de Decisiones: Construyendo Tu Futuro', QUESTIONS.c4);
    await updateLesson(client, 1, 5, THEORIES.c5, 'Clase 5: Mi Proyecto de Vida: Dibujando Mi Destino', QUESTIONS.c5);

    console.log('✅ SEMANA 1 COMPLETADA.');
  } catch (err) {
    console.error('❌ Error:', err.message);
  } finally {
    client.release();
    await pool.end();
  }
}

populate();
