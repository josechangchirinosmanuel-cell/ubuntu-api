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
        <h2 style="color: #0891b2; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 4px solid #a5f3fc; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">🔬</span> Clase 1: El Método Científico
        </h2>
        
        <p style="font-size: 1.15rem; margin-bottom: 2rem; font-weight: 300;">
            La ciencia no es solo un conjunto de conocimientos, es un <strong>camino</strong> para llegar a la verdad. El método científico es el lenguaje universal que usan los investigadores para entender cómo funciona el universo.
        </p>

        <div style="background: linear-gradient(135deg, #ecfeff 0%, #cffafe 100%); border-radius: 24px; padding: 2.5rem; margin-bottom: 3rem; border: 1px solid #a5f3fc;">
            <h3 style="color: #164e63; margin-top: 0; font-size: 1.6rem; border-left: 5px solid #0891b2; padding-left: 1rem;">Pasos del Método Científico</h3>
            <ol style="margin-top: 1rem; padding-left: 1.5rem;">
                <li style="margin-bottom: 1rem;"><strong>Observación:</strong> Usar los sentidos para notar un fenómeno.</li>
                <li style="margin-bottom: 1rem;"><strong>Planteamiento del Problema:</strong> ¿Por qué ocurre esto? (Pregunta de investigación).</li>
                <li style="margin-bottom: 1rem;"><strong>Hipótesis:</strong> Una posible respuesta o explicación provisional que debe ser probada.</li>
                <li style="margin-bottom: 1rem;"><strong>Experimentación:</strong> Realizar pruebas controladas para validar o descartar la hipótesis.</li>
                <li style="margin-bottom: 1rem;"><strong>Análisis de Datos:</strong> Organizar los resultados en tablas o gráficos.</li>
                <li><strong>Conclusiones:</strong> Determinar si la hipótesis era correcta y comunicar los resultados.</li>
            </ol>
        </div>

        <div style="background: white; border-radius: 20px; padding: 2.5rem; margin-bottom: 3rem; box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.05); border: 1px solid #e2e8f0;">
            <h3 style="color: #1e1b4b; margin-top: 0; font-size: 1.6rem;">💡 Ejemplo Práctico</h3>
            <p><strong>Observación:</strong> Veo que una planta que está en la sombra crece menos que una que está al sol.</p>
            <p><strong>Hipótesis:</strong> "Si la planta recibe más luz solar, entonces crecerá más rápido".</p>
            <p><strong>Experimento:</strong> Pongo dos plantas iguales con la misma cantidad de agua, pero una al sol y otra en la sombra durante 15 días.</p>
        </div>

        <div style="padding: 2rem; background: #1e293b; color: white; border-radius: 16px;">
            <h4 style="margin-top: 0; color: #67e8f9;">⚠️ Importante: Las Variables</h4>
            <p>En ciencia, controlamos variables. La <strong>Variable Independiente</strong> es la que nosotros cambiamos (Luz), y la <strong>Variable Dependiente</strong> es la que observamos (Crecimiento).</p>
        </div>
    </div>
  `,
  c2: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #334155; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #0d9488; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 4px solid #99f6e4; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">⚛️</span> Clase 2: La Materia y sus Propiedades
        </h2>
        
        <p style="font-size: 1.15rem; margin-bottom: 2rem;">
            Todo lo que nos rodea, desde las estrellas hasta el aire que respiramos, es <strong>materia</strong>. La materia se define como todo aquello que tiene masa y ocupa un lugar en el espacio (volumen).
        </p>

        <h3 style="color: #0f766e; font-size: 1.6rem;">1. Propiedades Generales (Extrínsecas)</h3>
        <p>Son comunes a toda la materia y no permiten identificar una sustancia de otra:</p>
        <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; margin-bottom: 3rem;">
            <div style="background: #f0fdfa; border: 1px solid #5eead4; padding: 1.5rem; border-radius: 16px; text-align: center;">
                <h4 style="color: #0d9488; margin-top: 0;">Masa</h4>
                <p style="font-size: 0.9rem;">Cantidad de materia en un cuerpo (Kg, g).</p>
            </div>
            <div style="background: #f0fdfa; border: 1px solid #5eead4; padding: 1.5rem; border-radius: 16px; text-align: center;">
                <h4 style="color: #0d9488; margin-top: 0;">Volumen</h4>
                <p style="font-size: 0.9rem;">Espacio que ocupa un cuerpo (L, m³).</p>
            </div>
            <div style="background: #f0fdfa; border: 1px solid #5eead4; padding: 1.5rem; border-radius: 16px; text-align: center;">
                <h4 style="color: #0d9488; margin-top: 0;">Peso</h4>
                <p style="font-size: 0.9rem;">Fuerza de gravedad sobre la masa (N).</p>
            </div>
        </div>

        <div style="background: #111827; color: white; border-radius: 20px; padding: 2.5rem; margin-bottom: 3rem; border: 1px solid #374151;">
            <h3 style="color: #2dd4bf; margin-top: 0;">2. Propiedades Específicas (Intrínsecas)</h3>
            <p>Permiten diferenciar una sustancia de otra (son como su "huella digital"):</p>
            <ul style="list-style: none; padding-left: 0; display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem;">
                <li><strong style="color: #5eead4;">Densidad:</strong> Relación entre masa y volumen (d = m/v).</li>
                <li><strong style="color: #5eead4;">Punto de Fusión:</strong> Temperatura a la que un sólido se vuelve líquido.</li>
                <li><strong style="color: #5eead4;">Dureza:</strong> Resistencia a ser rayado (Escala de Mohs).</li>
                <li><strong style="color: #5eead4;">Solubilidad:</strong> Capacidad de disolverse en un líquido.</li>
            </ul>
        </div>

        <div style="border: 2px dashed #99f6e4; border-radius: 16px; padding: 2rem; background: #f0fdfa;">
            <h4 style="color: #0f766e; margin-top: 0;">📊 Ejercicio Resuelto: Densidad</h4>
            <p>Si un bloque de hierro tiene una masa de 78 gramos y un volumen de 10 cm³, ¿cuál es su densidad?</p>
            <p><strong>Solución:</strong> Densidad = 78g / 10cm³ = <strong>7.8 g/cm³</strong>.</p>
        </div>
    </div>
  `,
  c3: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #334155; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #2563eb; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 4px solid #bfdbfe; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">🔥</span> Clase 3: Estados de Agregación de la Materia
        </h2>
        
        <p style="font-size: 1.15rem; margin-bottom: 2rem;">
            La materia se presenta en diferentes estados dependiendo de la fuerza de atracción entre sus moléculas y de la energía (calor) que tengan.
        </p>

        <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 1.5rem; margin-bottom: 3rem;">
            <div style="background: #eff6ff; padding: 1.5rem; border-radius: 16px; border-top: 6px solid #2563eb;">
                <h4 style="color: #1e40af; margin-top: 0;">Sólido</h4>
                <p style="font-size: 0.85rem;">Forma y volumen definidos. Moléculas muy juntas y ordenadas. Movimiento solo de vibración.</p>
            </div>
            <div style="background: #eff6ff; padding: 1.5rem; border-radius: 16px; border-top: 6px solid #3b82f6;">
                <h4 style="color: #1e40af; margin-top: 0;">Líquido</h4>
                <p style="font-size: 0.85rem;">Volumen definido, pero forma variable (toma la del recipiente). Movimiento de deslizamiento.</p>
            </div>
            <div style="background: #eff6ff; padding: 1.5rem; border-radius: 16px; border-top: 6px solid #60a5fa;">
                <h4 style="color: #1e40af; margin-top: 0;">Gaseoso</h4>
                <p style="font-size: 0.85rem;">Forma y volumen variables. Moléculas muy separadas con gran energía cinética.</p>
            </div>
        </div>

        <div style="background: #1e293b; color: white; border-radius: 16px; padding: 2rem; margin-bottom: 3rem;">
            <h3 style="color: #93c5fd; margin-top: 0;">⚡ El Cuarto Estado: Plasma</h3>
            <p>Es un gas ionizado a temperaturas altísimas (como en el sol o las estrellas). Es el estado más abundante en el universo, aunque en la Tierra lo vemos en los rayos y luces de neón.</p>
        </div>

        <h3 style="color: #1e3a8a; font-size: 1.6rem;">🔄 Cambios de Estado</h3>
        <table style="width: 100%; border-collapse: collapse; background: white; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1);">
            <thead style="background: #2563eb; color: white;">
                <tr>
                    <th style="padding: 1rem; text-align: left;">Proceso</th>
                    <th style="padding: 1rem; text-align: left;">Transformación</th>
                </tr>
            </thead>
            <tbody>
                <tr style="border-bottom: 1px solid #e2e8f0;">
                    <td style="padding: 1rem;"><strong>Fusión</strong></td>
                    <td style="padding: 1rem;">Sólido a Líquido (Calentado)</td>
                </tr>
                <tr style="border-bottom: 1px solid #e2e8f0;">
                    <td style="padding: 1rem;"><strong>Solidificación</strong></td>
                    <td style="padding: 1rem;">Líquido a Sólido (Enfriado)</td>
                </tr>
                <tr style="border-bottom: 1px solid #e2e8f0;">
                    <td style="padding: 1rem;"><strong>Vaporización</strong></td>
                    <td style="padding: 1rem;">Líquido a Gas (Calentado)</td>
                </tr>
                <tr>
                    <td style="padding: 1rem;"><strong>Condensación</strong></td>
                    <td style="padding: 1rem;">Gas a Líquido (Enfriado)</td>
                </tr>
            </tbody>
        </table>
    </div>
  `,
  c4: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #334155; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #7c2d12; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 4px solid #fed7aa; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">🔀</span> Clase 4: Cambios Físicos y Químicos
        </h2>
        
        <p style="font-size: 1.15rem; margin-bottom: 2rem;">
            La materia está en constante cambio. Sin embargo, no todos los cambios son iguales: unos solo afectan la apariencia y otros cambian la identidad misma de la sustancia.
        </p>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; margin-bottom: 3rem;">
            <div style="padding: 2.5rem; background: #fff7ed; border-radius: 24px; border-top: 10px solid #ea580c;">
                <h4 style="color: #9a3412; margin-top: 0; font-size: 1.4rem;">♻️ Cambios Físicos</h4>
                <p>La sustancia <strong>NO cambia</strong> su composición. Es reversible en la mayoría de los casos.</p>
                <ul style="color: #c2410c;">
                    <li>Doblar un papel.</li>
                    <li>Derretir hielo.</li>
                    <li>Disolver sal en agua.</li>
                    <li>Cortar leña.</li>
                </ul>
            </div>
            <div style="padding: 2.5rem; background: #fff7ed; border-radius: 24px; border-top: 10px solid #b91c1c;">
                <h4 style="color: #991b1b; margin-top: 0; font-size: 1.4rem;">🔥 Cambios Químicos</h4>
                <p>La sustancia <strong>SE TRANSFORMA</strong> en otra diferente. Suele ser irreversible.</p>
                <ul style="color: #991b1b;">
                    <li>Quemar madera (combustión).</li>
                    <li>Oxidación de un clavo.</li>
                    <li>Cocinar un huevo.</li>
                    <li>Digestión de alimentos.</li>
                </ul>
            </div>
        </div>

        <div style="background: white; border: 2px solid #fdba74; border-radius: 16px; padding: 2rem;">
            <h4 style="color: #7c2d12; margin-top: 0;">🧐 Señales de un Cambio Químico</h4>
            <ul style="margin-bottom: 0;">
                <li>Cambio repentino de color.</li>
                <li>Liberación de calor o luz.</li>
                <li>Desprendimiento de gases (burbujas).</li>
                <li>Formación de un sedimento o sólido (precipitado).</li>
            </ul>
        </div>
    </div>
  `,
  c5: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #334155; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #1e1b4b; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 4px solid #cbd5e1; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">⚗️</span> Clase 5: Mezclas y Sustancias Puras
        </h2>
        
        <p style="font-size: 1.15rem; margin-bottom: 2rem;">
            ¿El aire es puro? ¿Y el agua que bebemos? En ciencia, distinguimos entre niveles de pureza para entender cómo se combinan los elementos.
        </p>

        <div style="background: #f8fafc; border-radius: 24px; padding: 2.5rem; margin-bottom: 3rem; border: 1px solid #e2e8f0;">
            <h3 style="color: #1e293b; margin-top: 0; font-size: 1.6rem;">1. Sustancias Puras</h3>
            <p>Tienen una composición fija y propiedades constantes.</p>
            <ul>
                <li><strong>Elementos:</strong> Formados por un solo tipo de átomo (como el Oro, Oxígeno, Hierro). Figuran en la Tabla Periódica.</li>
                <li><strong>Compuestos:</strong> Combinación química de dos o más elementos (como el Agua: H₂O o la Sal: NaCl).</li>
            </ul>
        </div>

        <div style="background: white; border-radius: 24px; padding: 2.5rem; margin-bottom: 3rem; border: 1px solid #e2e8f0; box-shadow: 0 4px 6px rgba(0,0,0,0.05);">
            <h3 style="color: #1e293b; margin-top: 0; font-size: 1.6rem;">2. Mezclas (Unión Física)</h3>
            <p>Los componentes mantienen sus propiedades y pueden separarse físicamente.</p>
            <div style="display: flex; gap: 2rem;">
                <div style="flex: 1; background: #f1f5f9; padding: 1.5rem; border-radius: 12px;">
                    <h4 style="color: #334155;">Homogéneas</h4>
                    <p style="font-size: 0.9rem;">No se distinguen sus partes a simple vista (ej: Aire, Agua con azúcar, Bronce).</p>
                </div>
                <div style="flex: 1; background: #f1f5f9; padding: 1.5rem; border-radius: 12px;">
                    <h4 style="color: #334155;">Heterogéneas</h4>
                    <p style="font-size: 0.9rem;">Se distinguen sus partes fácilmente (ej: Ensalada, Arena con agua, Aceite con agua).</p>
                </div>
            </div>
        </div>

        <div style="padding: 2rem; background: #0f172a; color: white; border-radius: 16px;">
            <h4 style="margin-top: 0; color: #94a3b8;">👨‍🔬 Pro-Tip de Laboratorio</h4>
            <p style="margin-bottom: 0;">Para separar mezclas usamos métodos físicos como la <strong>decantación</strong> (para aceite y agua) o la <strong>filtración</strong> (para arena y agua). ¡Ninguno de estos cambia las moléculas de los ingredientes!</p>
        </div>
    </div>
  `
};

const QUESTIONS = {
  c1: {
    ex: [
      { text: "¿Qué paso del método científico implica usar los sentidos?", options: ["Hipótesis", "Observación", "Conclusión", "Experimentación"], answer: "B", order: 1 },
      { text: "¿Qué es una hipótesis en ciencia?", options: ["Una verdad absoluta", "Una explicación provisional o posible respuesta", "Un dibujo", "El resultado final"], answer: "B", order: 2 },
      { text: "El paso donde se prueban las ideas mediante pruebas controladas es:", options: ["Análisis", "Observación", "Experimentación", "Planteamiento"], answer: "C", order: 3 },
      { text: "¿A qué se le llama 'Variable Independiente'?", options: ["La que observamos al final", "La que el investigador manipula o cambia", "La que siempre es igual", "El nombre del científico"], answer: "B", order: 4 },
      { text: "Un buen experimento debe ser:", options: ["Secreto", "Repetible por otros", "Muy caro", "Solo para genios"], answer: "B", order: 5 },
      { text: "¿Cuál es el último paso del proceso de investigación?", options: ["Hipótesis", "Planteamiento", "Comunicación de resultados/Conclusión", "Dudar"], answer: "C", order: 6 },
      { text: "Para organizar los datos de un experimento solemos usar:", options: ["Canciones", "Tablas y gráficos", "Solo la memoria", "Poemas"], answer: "B", order: 7 },
      { text: "Si mi experimento no confirma mi hipótesis, ¿qué debo hacer?", options: ["Borrar los datos", "Rechazar mi hipótesis y plantear una nueva", "Llorar", "Mentir con los resultados"], answer: "B", order: 8 },
      { text: "¿Por qué es importante el método científico?", options: ["Para aprobar cursos", "Para obtener conocimiento objetivo y confiable", "Para ser famoso", "No es importante"], answer: "B", order: 9 },
      { text: "Observar que el cielo es azul es un ejemplo de:", options: ["Experimentación", "Observación", "Ley universal", "Conclusión"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "¿Cuál de estos NO es un paso del método científico?", options: ["Adivinación", "Planteamiento del problema", "Análisis de datos", "Conclusiones"], answer: "A", order: 1 },
      { text: "La pregunta '¿Cómo afecta la temperatura a la velocidad de una reacción?' es un:", options: ["Análisis", "Planteamiento del problema", "Hipótesis", "Diseño experimental"], answer: "B", order: 2 },
      { text: "En un experimento, la variable dependiente es:", options: ["La causa", "El efecto o respuesta que se mide", "El tiempo siempre", "Lo que no cambia"], answer: "B", order: 3 },
      { text: "Cuando una hipótesis ha sido probada muchas veces y es aceptada, se convierte en:", options: ["Duda", "Teoría o Ley científica", "Idea descartada", "Opinión"], answer: "B", order: 4 },
      { text: "¿Qué sentido usamos para percibir olores en la observación?", options: ["Vista", "Olfato", "Gusto", "Tacto"], answer: "B", order: 5 },
      { text: "El grupo que no recibe tratamiento en un experimento se llama:", options: ["Grupo de riesgo", "Grupo de control", "Grupo activo", "Grupo final"], answer: "B", order: 6 },
      { text: "¿Qué significa que la ciencia sea falible?", options: ["Que nunca se equivoca", "Que las verdades pueden cambiar con nuevos descubrimientos", "Que la ciencia es mala", "Que no funciona"], answer: "B", order: 7 },
      { text: "Un investigador anota los centímetros que creció una planta. Esto es:", options: ["Dato cualitativo", "Dato cuantitativo", "Opinión", "Hipótesis"], answer: "B", order: 8 },
      { text: "Si digo 'Parece que va a llover porque el cielo está gris', estoy haciendo:", options: ["Un experimento", "Una inferencia basada en observación", "Una conclusión final", "Ciencia pura"], answer: "B", order: 9 },
      { text: "El método científico se aplica en:", options: ["Solo medicina", "Todas las ramas de la ciencia", "Solo química", "Solo en la escuela"], answer: "B", order: 10 }
    ]
  },
  c2: {
    ex: [
      { text: "¿Qué es la materia?", options: ["Solo lo que podemos ver", "Todo aquello que tiene masa y volumen", "Solo los sólidos", "Energía luminosa"], answer: "B", order: 1 },
      { text: "¿Qué propiedad mide la cantidad de materia de un cuerpo?", options: ["Peso", "Masa", "Densidad", "Dureza"], answer: "B", order: 2 },
      { text: "El espacio que ocupa un cuerpo se denomina:", options: ["Volumen", "Inercia", "Masa", "Gravedad"], answer: "A", order: 3 },
      { text: "¿Cuál de estas es una propiedad específica de la materia?", options: ["Masa", "Color/Densidad", "Peso", "Volumen"], answer: "B", order: 4 },
      { text: "La resistencia de un material a ser rayado se llama:", options: ["Tenacidad", "Dureza", "Elasticidad", "Fragilidad"], answer: "B", order: 5 },
      { text: "¿Qué instrumento usamos para medir la masa?", options: ["Regla", "Balanza", "Termómetro", "Cronómetro"], answer: "B", order: 6 },
      { text: "La fórmula de la densidad es:", options: ["d = m + v", "d = m x v", "d = m / v", "d = v / m"], answer: "C", order: 7 },
      { text: "¿Qué sucede con el peso de un objeto si viaja a la Luna?", options: ["Aumenta", "Se mantiene igual", "Disminuye porque hay menos gravedad", "Se vuelve cero"], answer: "C", order: 8 },
      { text: "La propiedad por la cual un cuerpo no puede ocupar el lugar de otro al mismo tiempo es:", options: ["Inercia", "Impenetrabilidad", "Divisibilidad", "Porosidad"], answer: "B", order: 9 },
      { text: "El agua hierve a 100°C. Esta es una propiedad:", options: ["General", "Específica (Punto de ebullición)", "Falsa", "Mágica"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "La masa de un astronauta en la Tierra y en la Luna es:", options: ["Diferente", "La misma", "Cero en la Luna", "Doble en la Tierra"], answer: "B", order: 1 },
      { text: "Si un objeto flota en el agua, su densidad es:", options: ["Mayor que la del agua", "Menor que la del agua", "Igual que la del agua", "Extrema"], answer: "B", order: 2 },
      { text: "Las propiedades que dependen de la cantidad de materia se llaman:", options: ["Intensivas", "Extensivas", "Misteriosas", "Pequeñas"], answer: "B", order: 3 },
      { text: "La inercia es la tendencia de los cuerpos a:", options: ["Caerse siempre", "Mantener su estado de reposo o movimiento", "Disolverse", "Brillar"], answer: "B", order: 4 },
      { text: "¿Qué unidad de medida usamos para el volumen de los líquidos?", options: ["Kilogramos", "Litros o mililitros", "Metros", "Segundos"], answer: "B", order: 5 },
      { text: "La ductilidad es la capacidad de algunos metales para convertirse en:", options: ["Láminas", "Hilos o alambres", "Polvo", "Gas"], answer: "B", order: 6 },
      { text: "Un material que se quiebra fácilmente al golpearlo es:", options: ["Duro", "Frágil", "Elástico", "Tenaz"], answer: "B", order: 7 },
      { text: "¿Cuál es la densidad del agua pura?", options: ["0 g/cm³", "1 g/cm³", "10 g/cm³", "0.5 g/cm³"], answer: "B", order: 8 },
      { text: "El olor y el sabor son propiedades:", options: ["Generales", "Organolépticas (específicas)", "Invisibles", "De los gases"], answer: "B", order: 9 },
      { text: "Un objeto de 100g ocupa 20cm³. ¿Cuál es su densidad?", options: ["2 g/cm³", "5 g/cm³", "2000 g/cm³", "0.2 g/cm³"], answer: "B", order: 10 }
    ]
  },
  c3: {
    ex: [
      { text: "¿En qué estado las moléculas están muy separadas y se mueven rápido?", options: ["Sólido", "Líquido", "Gaseoso", "Cristalino"], answer: "C", order: 1 },
      { text: "El paso de líquido a sólido se llama:", options: ["Fusión", "Solidificación", "Vaporización", "Condensación"], answer: "B", order: 2 },
      { text: "¿Qué estado tiene forma y volumen definidos?", options: ["Sólido", "Líquido", "Gaseoso", "Plasma"], answer: "A", order: 3 },
      { text: "El estado de la materia presente en el sol y los rayos es el:", options: ["Sólido", "Líquido", "Gas", "Plasma"], answer: "D", order: 4 },
      { text: "El agua se convierte en vapor mediante la:", options: ["Fusión", "Ebullición/Vaporización", "Sublimación", "Solidificación"], answer: "B", order: 5 },
      { text: "¿Qué estado toma la forma del recipiente pero tiene volumen fijo?", options: ["Sólido", "Líquido", "Gaseoso", "Nebulosa"], answer: "B", order: 6 },
      { text: "La nieve es agua en estado:", options: ["Líquido", "Sólido", "Gaseoso", "Ígneo"], answer: "B", order: 7 },
      { text: "El proceso inverso a la vaporización es la:", options: ["Solidificación", "Condensación", "Fusión", "Liofilización"], answer: "B", order: 8 },
      { text: "¿Aumentar la temperatura favorece cuál cambio?", options: ["Solidificación", "Fusión", "Condensación", "Líquido a sólido"], answer: "B", order: 9 },
      { text: "Un ejemplo de gas en la vida cotidiana es:", options: ["El hielo", "El aceite", "El aire", "La leche"], answer: "C", order: 10 }
    ],
    exam: [
      { text: "La fuerza de atracción es máxima en el estado:", options: ["Gaseoso", "Líquido", "Sólido", "Plasma"], answer: "C", order: 1 },
      { text: "¿Cómo se llama el cambio directo de sólido a gas sin pasar por líquido?", options: ["Fusión", "Sublimación directa", "Condensación", "Vaporización"], answer: "B", order: 2 },
      { text: "Las moléculas en un líquido tienen un movimiento de:", options: ["Vibración fija", "Deslizamiento", "Choque violento", "Ninguno"], answer: "B", order: 3 },
      { text: "El helio dentro de un globo está en estado:", options: ["Líquido", "Sólido", "Gaseoso", "Metálico"], answer: "C", order: 4 },
      { text: "El vapor de agua que sale de una olla se condensa al tocar la tapa fría. Esto forma:", options: ["Hielo", "Gotitas de agua líquida", "Más vapor", "Humos"], answer: "B", order: 5 },
      { text: "El plasma se caracteriza por ser un gas:", options: ["Frío", "Ionizado", "Dulce", "Pesado"], answer: "B", order: 6 },
      { text: "La naftalina se hace pequeña sin derretirse. Esto es:", options: ["Vaporización", "Sublimación", "Fusión", "Truco"], answer: "B", order: 7 },
      { text: "¿Cuál es el factor principal que causa los cambios de estado?", options: ["El color", "La energía térmica (calor)", "La luz solar", "El viento"], answer: "B", order: 8 },
      { text: "En el estado gaseoso, el volumen es variable porque las moléculas:", options: ["Son gordas", "Tienden a expandirse y ocupar todo el espacio", "Se quedan quietas", "Se mueren"], answer: "B", order: 9 },
      { text: "Congelar jugo para hacer marcianos es un ejemplo de:", options: ["Fusión", "Solidificación", "Vaporización", "Condensación"], answer: "B", order: 10 }
    ]
  },
  c4: {
    ex: [
      { text: "¿Qué tipo de cambio no altera la composición de la materia?", options: ["Químico", "Físico", "Nuclear", "Biológico"], answer: "B", order: 1 },
      { text: "Quemar un papel es un cambio:", options: ["Físico", "Químico", "Geológico", "Astronómico"], answer: "B", order: 2 },
      { text: "Doblar una cuchara de metal es un cambio:", options: ["Químico", "Físico", "Electrónico", "Social"], answer: "B", order: 3 },
      { text: "La formación de óxido en un clavo es un cambio:", options: ["Físico", "Químico", "Atómico", "Nutricional"], answer: "B", order: 4 },
      { text: "¿Cuál de estos cambios es químico?", options: ["Hielo derritiéndose", "Leche cortándose", "Agua hirviendo", "Sal disolviéndose"], answer: "B", order: 5 },
      { text: "Cortar una manzana en trozos es un cambio:", options: ["Físico", "Químico", "Fatal", "Inexistente"], answer: "A", order: 6 },
      { text: "La digestión de la comida en el estómago es un cambio:", options: ["Físico", "Químico", "Solo mecánico", "No es un cambio"], answer: "B", order: 7 },
      { text: "Estirar una liga elástica es un cambio:", options: ["Químico", "Físico", "Duro", "Pesado"], answer: "B", order: 8 },
      { text: "Un cambio físico suele ser:", options: ["Irreversible", "Reversible", "Gris", "Caliente"], answer: "B", order: 9 },
      { text: "Hacer leña de un árbol muerto es un cambio:", options: ["Químico", "Físico", "Ambiental", "Artificial"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "En un cambio químico se forman:", options: ["Misma sustancia", "Nuevas sustancias con propiedades diferentes", "Solo burbujas de aire", "Nada nuevo"], answer: "B", order: 1 },
      { text: "La fermentación de la uva para hacer vino es un cambio:", options: ["Físico", "Químico", "Fácil", "Inversible"], answer: "B", order: 2 },
      { text: "La fotosíntesis de las plantas es un cambio:", options: ["Físico", "Químico", "Luminoso solamente", "No es cambio"], answer: "B", order: 3 },
      { text: "Si al mezclar dos líquidos transparentes se pone rojo, es una señal de cambio:", options: ["Físico", "Químico", "Visual solamente", "No es cambio"], answer: "B", order: 4 },
      { text: "Masticar una manzana es físico, pero la saliva actuando sobre ella es:", options: ["También físico", "Químico", "Eléctrico", "Un sueño"], answer: "B", order: 5 },
      { text: "La evaporación de un perfume es un cambio:", options: ["Químico", "Físico", "Ira", "Olfativo"], answer: "B", order: 6 },
      { text: "¿Qué proceso libera energía en forma de calor y luz?", options: ["Filtraje", "Combustión (cambio químico)", "Condensación", "Fusión"], answer: "B", order: 7 },
      { text: "Romper un vidrio es un cambio:", options: ["Químico", "Físico", "Malo", "Caro"], answer: "B", order: 8 },
      { text: "La respiración humana (intercambio de gases) es un proceso:", options: ["Solo físico", "Químico (reacción celular)", "Manual", "Innecesario"], answer: "B", order: 9 },
      { text: "Un ejemplo de cambio químico cotidiano es:", options: ["Hacer jugo", "Cocinar un bistec", "Lavar ropa", "Cortar el césped"], answer: "B", order: 10 }
    ]
  },
  c5: {
    ex: [
      { text: "¿Cómo se clasifican las sustancias puras?", options: ["Mezclas y Gases", "Elementos y Compuestos", "Líquidos y Sólidos", "Frutas y Verduras"], answer: "B", order: 1 },
      { text: "El agua destilada (H₂O) es:", options: ["Un elemento", "Un compuesto", "Una mezcla", "Un ser vivo"], answer: "B", order: 2 },
      { text: "El Oro (Au) es un ejemplo de:", options: ["Mezcla", "Elemento", "Compuesto", "Líquido"], answer: "B", order: 3 },
      { text: "Una mezcla donde NO se distinguen sus partes es:", options: ["Heterogénea", "Homogénea", "Pura", "Pesada"], answer: "B", order: 4 },
      { text: "La ensalada de frutas es una mezcla:", options: ["Homogénea", "Heterogénea", "Pura", "Elemento"], answer: "B", order: 5 },
      { text: "El aire que respiramos es una mezcla:", options: ["Heterogénea", "Homogénea (gases)", "Compuesto químico", "Pura libre"], answer: "B", order: 6 },
      { text: "Para separar arena de clavos de hierro usamos:", options: ["Agua", "Imantación", "Calor", "Viento"], answer: "B", order: 7 },
      { text: "¿Cuál de estos es un compuesto químico?", options: ["Hierro", "Dióxido de Carbono (CO₂)", "Oxígeno", "Helio"], answer: "B", order: 8 },
      { text: "El método para separar agua y arena se llama:", options: ["Cristalización", "Filtración", "Fusión", "Mezcla"], answer: "B", order: 9 },
      { text: "La unión de dos o más elementos mediante una reacción química forma un:", options: ["Mezcla", "Compuesto", "Elemento nuevo", "Grumo"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "¿Dónde encontramos todos los elementos químicos conocidos?", options: ["En el periódico", "En la Tabla Periódica", "En el diccionario", "En el mercado"], answer: "B", order: 1 },
      { text: "Una mezcla heterogénea de sólidos de diferente tamaño se separa por:", options: ["Decantación", "Tamizado", "Filtración", "Evaporación"], answer: "B", order: 2 },
      { text: "El bronce (mezcla de cobre y estaño) es una solución sólida:", options: ["Pura", "Homogénea", "Heterogénea", "Mágica"], answer: "B", order: 3 },
      { text: "La destilación sirve para separar mezcla de líquidos con diferente:", options: ["Color", "Punto de ebullición", "Sabor", "Peso"], answer: "B", order: 4 },
      { text: "Las mezclas se caracterizan porque sus componentes:", options: ["Pierden sus propiedades", "Mantienen sus propiedades individuales", "Se transforman en oro", "Explotan"], answer: "B", order: 5 },
      { text: "El agua potable de caño es una:", options: ["Sustancia pura", "Mezcla homogénea (agua y sales)", "Elemento", "Compuesto solo"], answer: "B", order: 6 },
      { text: "¿Cuál es el símbolo químico del Oxígeno?", options: ["Ox", "O", "Ox2", "H"], answer: "B", order: 7 },
      { text: "Si echo aceite en agua, obtengo una mezcla:", options: ["Homogénea", "Heterogénea", "Compuesto", "Desconocida"], answer: "B", order: 8 },
      { text: "Un átomo de Hidrógeno es un:", options: ["Compuesto", "Elemento", "Mezcla", "Ser"], answer: "B", order: 9 },
      { text: "Separar alcohol de agua requiere:", options: ["Filtración", "Destilación", "Decantación", "Tamizado"], answer: "B", order: 10 }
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
    console.log('🚀 Iniciando Carga de Ciencia y Tecnología Semana 1: EL MÉTODO Y LA MATERIA...');
    
    await updateLesson(client, 1, 1, THEORIES.c1, 'Clase 1: El Método Científico: El Camino del Descubrimiento', QUESTIONS.c1);
    await updateLesson(client, 1, 2, THEORIES.c2, 'Clase 2: La Materia y sus Fascinantes Propiedades', QUESTIONS.c2);
    await updateLesson(client, 1, 3, THEORIES.c3, 'Clase 3: Los Estados de la Materia y sus Transformaciones', QUESTIONS.c3);
    await updateLesson(client, 1, 4, THEORIES.c4, 'Clase 4: Cambios Físicos y Químicos: La Materia en Movimiento', QUESTIONS.c4);
    await updateLesson(client, 1, 5, THEORIES.c5, 'Clase 5: Mezclas y Sustancias: Pureza y Combinación Química', QUESTIONS.c5);

    console.log('✅ CIENCIA Y TECNOLOGÍA SEMANA 1 COMPLETADA CON ÉXITO.');
  } catch (err) {
    console.error('❌ Error general durante el proceso:', err.message);
  } finally {
    client.release();
    await pool.end();
  }
}

populate();
