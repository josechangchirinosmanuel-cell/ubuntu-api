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
        <h2 style="color: #6d28d9; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 4px solid #ddd6fe; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">🏐</span> Clase 1: Voleibol: Fundamentos Técnicos
        </h2>
        
        <p style="font-size: 1.15rem; margin-bottom: 2rem;">
            El <strong>voleibol</strong> es un deporte donde el balón no puede tocar el suelo. Requiere reflejos rápidos y una técnica precisa de manos y brazos.
        </p>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; margin-bottom: 3rem;">
            <div style="padding: 2.5rem; background: #f5f3ff; border-radius: 24px; border-top: 10px solid #7c3aed;">
                <h4 style="color: #4c1d95; margin-top: 0; font-size: 1.4rem;">🖐️ El Voleo (Dedos)</h4>
                <p>Se usa para armar el juego. El contacto es solo con la yema de los dedos, formando un triángulo sobre la frente.</p>
            </div>
            <div style="padding: 2.5rem; background: #fdf4ff; border-radius: 24px; border-top: 10px solid #d946ef;">
                <h4 style="color: #701a75; margin-top: 0; font-size: 1.4rem;">🛡️ Recepción (Antebrazo)</h4>
                <p>Se utiliza para recibir el saque o un ataque. Los brazos van juntos y estirados, golpeando el balón con el tercio inferior de los antebrazos.</p>
            </div>
        </div>

        <div style="background: #1e293b; color: white; border-radius: 20px; padding: 2.5rem;">
            <h3 style="color: #a78bfa; margin-top: 0;">Posición Básica</h3>
            <p style="margin-bottom: 0;">Piernas flexionadas, tronco inclinado hacia adelante y peso sobre la punta de los pies. ¡Listo para reaccionar a cualquier dirección!</p>
        </div>
    </div>
  `,
  c2: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #1e293b; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #c026d3; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 4px solid #f5d0fe; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">⚠️</span> Clase 2: Voleibol: Reglas y Táctica
        </h2>
        
        <p style="font-size: 1.15rem; margin-bottom: 2rem;">
            Para jugar voleibol no solo hay que saber golpear; hay que saber moverse en la cancha y respetar las reglas de rotación.
        </p>

        <div style="background: #fdf4ff; border-radius: 24px; padding: 2.5rem; border: 1px solid #f0abfc; margin-bottom: 3rem;">
            <h3 style="color: #701a75; margin-top: 0;">Reglas de Oro</h3>
            <ul style="padding-left: 1.5rem;">
                <li style="margin-bottom: 0.5rem;">Máximo 3 toques por equipo antes de pasar el balón.</li>
                <li style="margin-bottom: 0.5rem;">Un jugador no puede tocar el balón dos veces seguidas.</li>
                <li style="margin-bottom: 0.5rem;">El saque debe hacerse detrás de la línea de fondo.</li>
                <li>Si el balón toca la línea, se considera <strong>DENTRO</strong>.</li>
            </ul>
        </div>

        <div style="background: #1e293b; color: white; border-radius: 20px; padding: 2.5rem;">
            <h4 style="color: #e879f9; margin-top: 0;">🔄 La Rotación</h4>
            <p>Se realiza en el sentido de las agujas del reloj cada vez que el equipo recupera el saque. Esto asegura que todos los jugadores pasen por todas las posiciones (ataque y defensa).</p>
        </div>
    </div>
  `,
  c3: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #1e293b; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #2563eb; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 4px solid #bfdbfe; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">🤾‍♂️</span> Clase 3: Balonmano (Handball): Fundamentos
        </h2>
        
        <p style="font-size: 1.15rem; margin-bottom: 2rem;">
            El balonmano es un deporte rápido e intenso donde se usa principalmente el pase y el dribbling para llegar al arco contrario.
        </p>

        <div style="background: #f0f9ff; border-radius: 24px; padding: 2.5rem; border: 1px solid #7dd3fc; margin-bottom: 3rem;">
            <h3 style="color: #1e40af; margin-top: 0;">Habilidades Básicas</h3>
            <ul style="list-style: none; padding-left: 0;">
                <li style="margin-bottom: 1rem; padding: 1rem; background: white; border-radius: 12px; border-left: 6px solid #3b82f6;">
                    <strong>Dribbling:</strong> Rebotar el balón contra el suelo con una mano para avanzar.
                </li>
                <li style="margin-bottom: 1rem; padding: 1rem; background: white; border-radius: 12px; border-left: 6px solid #3b82f6;">
                    <strong>El Pase:</strong> De pecho, sobre hombro o con pique. Es más rápido que correr con el balón.
                </li>
            </ul>
        </div>

        <div style="background: #1e293b; color: white; padding: 2.5rem; border-radius: 20px;">
            <h4 style="color: #60a5fa; margin-top: 0;">Regla de los 3 Pasos</h4>
            <p style="margin-bottom: 0;">En balonmano puedes dar máximo 3 pasos con el balón en la mano antes de picarlo, pasarlo o lanzar. ¡La velocidad mental es clave!</p>
        </div>
    </div>
  `,
  c4: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #1e293b; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #dc2626; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 4px solid #fecaca; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">🥅</span> Clase 4: Balonmano: El Lanzamiento y Defensa
        </h2>
        
        <p style="font-size: 1.15rem; margin-bottom: 2rem;">
            El objetivo final es marcar el gol. Veremos cómo lanzar con potencia y cómo defender nuestra zona sin cometer infracciones.
        </p>

        <div style="background: #fef2f2; border-radius: 24px; padding: 2.5rem; border: 1px solid #fca5a5; margin-bottom: 3rem;">
            <h3 style="color: #991b1b; margin-top: 0;">El Lanzamiento al Arco</h3>
            <ul>
                <li><strong>En Apoyo:</strong> Con los pies en el suelo para mayor puntería.</li>
                <li><strong>En Suspensión:</strong> Saltando para ganar altura y lanzar sobre los defensas.</li>
            </ul>
        </div>

        <div style="padding: 2.5rem; background: #111827; color: white; border-radius: 24px;">
            <h3 style="color: #ef4444; margin-top: 0;">Defensa en Zona</h3>
            <p>Los jugadores se sitúan alrededor del área de 6 metros (donde nadie puede entrar excepto el arquero). Nadie debe dejar "huecos" por donde el rival pueda infiltrarse.</p>
        </div>
    </div>
  `,
  c5: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #1e293b; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #15803d; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 4px solid #bbf7d0; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">🤝</span> Clase 5: Liderazgo y Trabajo en Equipo
        </h2>
        
        <p style="font-size: 1.15rem; margin-bottom: 2rem;">
            En los deportes colectivos, el talento gana partidos, pero el trabajo en equipo gana campeonatos. Aprender a colaborar es una lección para la vida.
        </p>

        <div style="background: #f0fdf4; border-radius: 24px; padding: 2.5rem; border: 1px solid #86efac; margin-bottom: 3rem;">
            <h3 style="color: #166534; margin-top: 0;">Valores del Deporte</h3>
            <ul style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; list-style: none; padding-left: 0;">
                <li style="padding: 1rem; background: white; border-radius: 12px; border: 1px solid #bbf7d0;"><strong>Respeto:</strong> Por el rival, el juez y los compañeros.</li>
                <li style="padding: 1rem; background: white; border-radius: 12px; border: 1px solid #bbf7d0;"><strong>Resiliencia:</strong> Superar la derrota y seguir intentándolo.</li>
                <li style="padding: 1rem; background: white; border-radius: 12px; border: 1px solid #bbf7d0;"><strong>Comunicación:</strong> Hablarse en la cancha mejora la táctica.</li>
                <li style="padding: 1rem; background: white; border-radius: 12px; border: 1px solid #bbf7d0;"><strong>Empatía:</strong> Ayudar al compañero que se equivoca.</li>
            </ul>
        </div>

        <p style="font-size: 1.1rem; color: #6b7280; font-style: italic; text-align: center;">
            "Ninguno de nosotros es tan bueno como todos nosotros juntos."
        </p>
    </div>
  `
};

const QUESTIONS = {
  c1: {
    ex: [
      { text: "¿Qué parte de la mano se usa en el voleo de dedos?", options: ["La palma completa", "La yema de los dedos", "El puño cerrado", "Solo el pulgar"], answer: "B", order: 1 },
      { text: "En la recepción de antebrazo, ¿cómo deben estar los brazos?", options: ["Doblados", "Separados", "Juntos y totalmente estirados", "Hacia arriba"], answer: "C", order: 2 },
      { text: "¿Qué forma deben hacer las manos sobre la frente en el voleo?", options: ["Un círculo", "Un triángulo o rombo con los dedos", "Un puño", "Una línea"], answer: "B", order: 3 },
      { text: "El voleibol es un deporte de:", options: ["Contacto fuerte", "No contacto (separados por una red)", "Lucha", "Carreras"], answer: "B", order: 4 },
      { text: "¿Qué altura aproximada tiene la red de voleibol para varones adultos?", options: ["1.50 m", "2.00 m", "2.43 m", "3.00 m"], answer: "C", order: 5 },
      { text: "¿Cuál es la función principal del voleo de dedos?", options: ["Defender un remate", "Armar o colocar el balón para el ataque", "Sacar", "Hacer tiempo"], answer: "B", order: 6 },
      { text: "Para una buena recepción, ¿qué posición deben tener las piernas?", options: ["Totalmente estiradas", "Flexionadas (posición baja)", "Cruzadas", "Sentados"], answer: "B", order: 7 },
      { text: "El balón de voleibol es:", options: ["Más pesado que el de básquet", "Más ligero y blando que el de fútbol", "De metal", "Cuadrado"], answer: "B", order: 8 },
      { text: "¿A qué zona del brazo debe golpear el balón en la recepción?", options: ["La muñeca", "El antebrazo (tercio inferior cerca a la muñeca)", "El codo", "El hombro"], answer: "B", order: 9 },
      { text: "Un equipo de voleibol en cancha tiene:", options: ["11 jugadores", "6 jugadores", "5 jugadores", "2 jugadores"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "Si el balón toca la red en el saque y pasa al otro lado, ¿qué sucede?", options: ["Punto para el otro equipo", "El juego sigue (es válido)", "Se repite el saque", "Es falta"], answer: "B", order: 1 },
      { text: "¿Quién inventó el voleibol?", options: ["James Naismith", "William G. Morgan", "Pelé", "Michael Jordan"], answer: "B", order: 2 },
      { text: "La línea que divide el campo de voleibol se llama:", options: ["Línea de saque", "Línea central", "Línea de banda", "Línea de ataque"], answer: "B", order: 3 },
      { text: "Un jugador 'Líbero' se especializa en:", options: ["Atacar fuerte", "Defensa y recepción (usa camiseta distinta)", "Sacar", "Ser el capitán siempre"], answer: "B", order: 4 },
      { text: "¿Qué acción técnica se usa para iniciar el punto?", options: ["Remate", "Saque o Servicio", "Bloqueo", "Voleo"], answer: "B", order: 5 },
      { text: "El golpe que busca enviar el balón al suelo rival con fuerza se llama:", options: ["Colocación", "Remate o Ataque", "Defensa", "Saque bajo"], answer: "B", order: 6 },
      { text: "¿Cómo se llama el bloqueo de un remate rival?", options: ["Defensa baja", "Bloqueo", "Recepción", "Esquive"], answer: "B", order: 7 },
      { text: "En voleibol, el set lo gana el equipo que llega a:", options: ["15 puntos", "25 puntos (con diferencia de 2)", "100 puntos", "21 puntos"], answer: "B", order: 8 },
      { text: "Si el balón cae sobre la línea lateral de la cancha, es:", options: ["Balón fuera", "Balón dentro", "Nulo", "Repetir"], answer: "B", order: 9 },
      { text: "La zona de ataque está delimitada por la línea de:", options: ["3 metros", "6 metros", "9 metros", "1 metro"], answer: "A", order: 10 }
    ]
  },
  c2: {
    ex: [
      { text: "¿Cuántos toques máximo puede dar un equipo por jugada?", options: ["1", "3", "5", "Ilimitados"], answer: "B", order: 1 },
      { text: "¿Puede un jugador tocar el balón dos veces seguidas (excepto tras bloqueo)?", options: ["Sí", "No", "Solo si es el capitán", "Solo con los pies"], answer: "B", order: 2 },
      { text: "¿En qué sentido se realiza la rotación?", options: ["Al azar", "Sentido de las agujas del reloj", "Sentido contrario a las agujas", "No hay sentido fijo"], answer: "B", order: 3 },
      { text: "¿Cuándo se rota en voleibol?", options: ["Cada 5 minutos", "Cuando el equipo que recibe gana el punto y recupera el saque", "Solo al final del set", "Cada vez que cae el balón"], answer: "B", order: 4 },
      { text: "¿Desde dónde se debe realizar el saque?", options: ["Desde el centro del campo", "Detrás de la línea de fondo", "Desde cualquier lado", "Sentado"], answer: "B", order: 5 },
      { text: "Si un jugador toca la red con el cuerpo durante la jugada, es:", options: ["Punto a favor", "Falta (punto para el rival)", "No pasa nada", "Vale doble"], answer: "B", order: 6 },
      { text: "¿Cuántos sets debe ganar un equipo para ganar un partido oficial?", options: ["1 set", "2 de 3 o 3 de 5 según la categoría", "10 sets", "No hay sets"], answer: "B", order: 7 },
      { text: "El saque puede ser 'tenis' o:", options: ["Bajo (o de seguridad)", "De cabeza", "Con el pie", "Lanzado"], answer: "A", order: 8 },
      { text: "Un saque que cae directamente en el campo rival y hace punto es un:", options: ["Gol", "Ace", "Home run", "Triple"], answer: "B", order: 9 },
      { text: "¿Qué pasa si un equipo gana 25-24?", options: ["Termina el set", "El juego sigue hasta que haya 2 puntos de diferencia", "Gana el de 24", "Empate"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "¿Qué jugador no puede ser capitán ni sacar?", options: ["Atacante", "Líbero", "Armador", "Central"], answer: "B", order: 1 },
      { text: "La invasión es:", options: ["Pisar el campo rival por debajo de la red estorbando al rival", "Correr fuera de la cancha", "Gritar fuerte", "Cambiarse de ropa"], answer: "A", order: 2 },
      { text: "Un tie-break (5to set) se juega a:", options: ["10 puntos", "15 puntos", "25 puntos", "Punto de oro"], answer: "B", order: 3 },
      { text: "El balón puede tocarse con cualquier parte del cuerpo (incluida la pierna).", options: ["Verdadero", "Falso (solo manos)", "Solo si es emergencia", "Solo el arquero"], answer: "A", order: 4 },
      { text: "Si el balón golpea la antena de la red, es:", options: ["Vale doble", "Fuera", "Dentro", "Let"], answer: "B", order: 5 },
      { text: "¿Qué posición tiene el jugador que saca?", options: ["Posición 1", "Posición 6", "Posición 3", "Posición 4"], answer: "A", order: 6 },
      { text: "El 'Ataque de zaguero' es cuando salta un jugador de:", options: ["La zona delantera", "La zona de defensa (detrás de la línea de 3m)", "Fuera de la cancha", "La banca"], answer: "B", order: 7 },
      { text: "Un tiempo muerto (Time-out) dura:", options: ["10 minutos", "30 segundos", "1 hora", "5 minutos"], answer: "B", order: 8 },
      { text: "¿Cuál es la medida de la cancha de voleibol?", options: ["10x10 m", "18x9 m", "40x20 m", "100x50 m"], answer: "B", order: 9 },
      { text: "¿Cómo se llama el pase que hace el armador para el ataque?", options: ["Levantamiento o Colocación", "Saque", "Defensa", "Bloqueo"], answer: "A", order: 10 }
    ]
  },
  c3: {
    ex: [
      { text: "¿Con qué parte del cuerpo se juega el balonmano?", options: ["Los pies", "Principalmente las manos", "La cabeza únicamente", "Todo el cuerpo menos manos"], answer: "B", order: 1 },
      { text: "¿Cuántos pasos puedes dar máximo con el balón en la mano sin rebotarlo?", options: ["1", "3", "5", "10"], answer: "B", order: 2 },
      { text: "¿Qué sucede si tocas el balón con el pie (siendo jugador de campo)?", options: ["Es penal", "Es falta (tiro libre rival)", "No pasa nada", "Punto"], answer: "B", order: 3 },
      { text: "El rebote del balón contra el suelo se llama:", options: ["Voleo", "Dribbling o Bote", "Pase", "Tackle"], answer: "B", order: 4 },
      { text: "¿Qué jugador puede estar dentro del área de portería?", options: ["Cualquiera", "Solo el portero", "Nadie", "Solo el capitán"], answer: "B", order: 5 },
      { text: "¿Cuál es el pase más básico y seguro en balonmano?", options: ["Pase por detrás", "Pase de pecho o sobre hombro", "Pase con el pie", "Pase de cabeza"], answer: "B", order: 6 },
      { text: "Un equipo de balonmano en cancha tiene:", options: ["11 jugadores", "7 jugadores (6 + portero)", "5 jugadores", "4 jugadores"], answer: "B", order: 7 },
      { text: "El objetivo del balonmano es marcar en el arco contrario. Esto se llama:", options: ["Canasta", "Gol", "Punto", "Ace"], answer: "B", order: 8 },
      { text: "¿Cuánto dura un partido oficial de balonmano (adultos)?", options: ["90 min", "2 tiempos de 30 min", "4 tiempos de 10 min", "15 min"], answer: "B", order: 9 },
      { text: "Si un jugador da 4 pasos sin picar el balón, el árbitro cobra:", options: ["Gol", "Pasos (falta)", "Foul", "Nada"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "La regla del 'Pasivo' se aplica cuando:", options: ["Un jugador se duerme", "Un equipo no muestra intención de atacar después de advertido", "El balon sale", "Hay gol"], answer: "B", order: 1 },
      { text: "¿Qué medida tiene el arco de balonmano?", options: ["5m x 2m", "3m de ancho por 2m de alto", "1m x 1m", "7m x 2m"], answer: "B", order: 2 },
      { text: "Una falta grave se sanciona con una exclusión de:", options: ["5 minutos", "2 minutos", "10 minutos", "No se excluye"], answer: "B", order: 3 },
      { text: "¿Qué sucede a la tercera exclusión de 2 minutos de un mismo jugador?", options: ["Vuelve a jugar", "Es descalificado (Tarjeta roja)", "Le dan un premio", "Sigue su compañero"], answer: "B", order: 4 },
      { text: "El lanzamiento de 7 metros equivale a un:", options: ["Corner", "Penalti", "Saque de banda", "Gol automático"], answer: "B", order: 5 },
      { text: "¿De qué color es la tarjeta que expulsa definitivamente a un jugador?", options: ["Amarilla", "Roja", "Azul", "Blanca"], answer: "B", order: 6 },
      { text: "¿Puede el portero salir de su área sin el balón?", options: ["No", "Sí, y se convierte en jugador de campo", "Solo si pide permiso", "Nunca"], answer: "B", order: 7 },
      { text: "Se puede saltar al área para lanzar siempre que:", options: ["Caigas fuera", "Sueltes el balón antes de tocar el suelo del área", "Uses zapatos rojos", "No hay condiciones"], answer: "B", order: 8 },
      { text: "¿Cuál es el inicio del juego tras un gol?", options: ["Saque de arco", "Saque de centro (el equipo que recibió el gol)", "Salto inicial", "Saque de lateral"], answer: "B", order: 9 },
      { text: "¿Cómo se llama cuando un jugador pica el balón, lo agarra y lo vuelve a picar?", options: ["Doble dribbling (falta)", "Habilidad", "Amague", "Punto"], answer: "A", order: 10 }
    ]
  },
  c4: {
    ex: [
      { text: "¿Cuál es el lanzamiento más potente en carrera?", options: ["Lanzamiento de cadera", "Lanzamiento en suspensión (saltando)", "Lanzamiento por lo bajo", "Lanzamiento de espalda"], answer: "B", order: 1 },
      { text: "¿Para qué sirve el amague en el lanzamiento?", options: ["Para engañar al arquero", "Para saludar", "Para que el balón pese menos", "Para que el árbitro pite"], answer: "A", order: 2 },
      { text: "En defensa, no se puede:", options: ["Estar parado", "Gritar", "Empujar, golpear o agarrar al rival bruscamente", "Mirar al balón"], answer: "C", order: 3 },
      { text: "La defensa ideal se sitúa en:", options: ["Dentro del área del portero", "En la línea del área de 6 metros", "En el centro de la cancha", "En las gradas"], answer: "B", order: 4 },
      { text: "El arquero de balonmano se protege principalmente con:", options: ["Manos y pies (puede usar todo el cuerpo)", "Solo las manos", "Solo la cabeza", "Una raqueta"], answer: "A", order: 5 },
      { text: "¿Qué sucede si un defensa pisa su propia área para defender?", options: ["Punto", "Lanzamiento de 7 metros (penalti) para el rival", "Sigue el juego", "Falta del atacante"], answer: "B", order: 6 },
      { text: "Un lanzamiento cruzado busca:", options: ["Lanzar al medio", "Lanzar al palo opuesto de donde está el arquero", "Pegarle al defensa", "Lanzar fuera"], answer: "B", order: 7 },
      { text: "La posición de 'Pivote' juega:", options: ["Lejos del arco", "En la línea de defensa rival, buscando huecos", "Es el portero", "Es el árbitro"], answer: "B", order: 8 },
      { text: "El 'contraataque' consiste en:", options: ["Atacar muy lento", "Salir rápido tras recuperar el balón antes que el rival defienda", "Ir hacia atrás", "No jugar"], answer: "B", order: 9 },
      { text: "El balonmano requiere mucha _____ para lanzar fuerte.", options: ["Paciencia", "Fuerza explosiva (Potencia)", "Grasa", "Altura"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "El lanzamiento de cadera busca:", options: ["Lanzar por arriba de los brazos estirados", "Ocultar el balón detrás de la defensa y lanzar raso", "Tirarse al suelo", "Hacer tiempo"], answer: "B", order: 1 },
      { text: "Una falta sobre un jugador con clara ocasión de gol es:", options: ["Tiro libre", "Penalti (7 metros)", "Nada", "Falta técnica"], answer: "B", order: 2 },
      { text: "¿Cómo se llama la posición de los jugadores que juegan en las esquinas?", options: ["Centrales", "Laterales", "Extremos", "Pivotes"], answer: "C", order: 3 },
      { text: "La defensa 6-0 significa que:", options: ["No hay defensa", "Los 6 jugadores están en la línea de área", "Están todos arriba", "Solo defiende uno"], answer: "B", order: 4 },
      { text: "El 'rosco' o efecto es un lanzamiento donde:", options: ["El balón no se mueve", "El balón gira para cambiar de trayectoria al botar", "El balón se infla", "Fallas"], answer: "B", order: 5 },
      { text: "Si el arquero detiene el balón y sale por la línea de fondo, es:", options: ["Corner", "Saque de portería (sigue el arquero)", "Gol", "Falta"], answer: "B", order: 6 },
      { text: "¿Puede el arquero anotar un gol desde su área?", options: ["No", "Sí, lanzando al arco rival vacío", "Está prohibido", "No llega"], answer: "B", order: 7 },
      { text: "El 'blocaje' defensivo es:", options: ["Golpear al rival", "Interceptar el lanzamiento rival con los brazos estirados", "Esquivar el balón", "Correr"], answer: "B", order: 8 },
      { text: "Un partido empatado en eliminación directa se decide en:", options: ["Sorteo", "Prórroga y si sigue, lanzamientos de 7m", "Regla de altura", "Se queda así"], answer: "B", order: 9 },
      { text: "La mejor defensa es aquella que se mueve:", options: ["En forma de L", "En bloque siguiendo la trayectoria del balón", "Uno por uno", "Hacia atrás"], answer: "B", order: 10 }
    ]
  },
  c5: {
    ex: [
      { text: "¿Por qué es importante el liderazgo en un equipo?", options: ["Para mandar a todos", "Para motivar y guiar al equipo hacia un objetivo común", "Para ser el que más goles hace", "No es importante"], answer: "B", order: 1 },
      { text: "Un buen compañero de equipo:", options: ["Critica los errores ajenos", "Alienta y apoya a quien se equivoca", "Solo pasa el balón a sus amigos", "Se queda callado siempre"], answer: "B", order: 2 },
      { text: "¿Qué significa 'resiliencia' en el deporte?", options: ["Saber perder siempre", "Capacidad de recuperarse de un error o derrota y seguir intentando", "Ser muy fuerte de brazos", "No llorar"], answer: "B", order: 3 },
      { text: "¿Qué valor nos enseña a aceptar el resultado sin enojo excesivo?", options: ["Egoísmo", "Fair Play / Espíritu deportivo", "Fuerza", "Rencor"], answer: "B", order: 4 },
      { text: "La comunicación en la cancha sirve para:", options: ["Saludarse", "Organizar la defensa y el ataque rápidamente", "Distraer al juez", "Contar chistes"], answer: "B", order: 5 },
      { text: "Si un compañero está libre y tú tienes marca, lo correcto es:", options: ["Lanzar igual", "Pasarle el balón", "Guardar el balón", "Salir de la cancha"], answer: "B", order: 6 },
      { text: "¿Cómo se llama el valor de respetar las reglas?", options: ["Inteligencia", "Honestidad Deportiva", "Rapidez", "Poder"], answer: "B", order: 7 },
      { text: "El capitán del equipo debe ser:", options: ["El más alto", "Un ejemplo de conducta y esfuerzo", "El que más grita", "El más rico"], answer: "B", order: 8 },
      { text: "La empatía en el deporte ayuda a:", options: ["Ganar fácil", "Entender la frustración del compañero y ayudarlo", "Tener más fuerza", "Saltar más"], answer: "B", order: 9 },
      { text: "Celebrar un punto con humildad es:", options: ["Malo", "Un signo de respeto al rival", "Una debilidad", "Demostrar que no te importa"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "¿Cuál es el motor de los deportes colectivos?", options: ["El balón", "La cooperación", "El juez", "La tribuna"], answer: "B", order: 1 },
      { text: "Un conflicto en el equipo se resuelve:", options: ["A golpes", "Dialogando y buscando soluciones grupales", "No hablándose", "Yéndose cada uno a su casa"], answer: "B", order: 2 },
      { text: "La disciplina deportiva implica:", options: ["Seguir órdenes sin pensar", "Compromiso con el entrenamiento y las normas", "Solo ir a los partidos", "No divertirse"], answer: "B", order: 3 },
      { text: "El respeto al árbitro es obligatorio porque:", options: ["Él tiene siempre la razón absoluta", "Es la autoridad que garantiza la justicia en el juego", "Es un amigo", "Si no, te pega"], answer: "B", order: 4 },
      { text: "Saber ganar significa:", options: ["Burlarse del rival", "Disfrutar el triunfo respetando al oponente derrotado", "No decir nada", "Gritar 'sois malos'"], answer: "B", order: 5 },
      { text: "Un equipo cohesionado es aquel donde:", options: ["Todos se pelean", "Todos se sienten parte importante y valorada", "Solo juegan los mejores", "No hay profesor"], answer: "B", order: 6 },
      { text: "La generosidad en el juego aumenta:", options: ["Las opciones de éxito del grupo", "La envidia", "El peso del balón", "La fatiga"], answer: "A", order: 7 },
      { text: "La puntualidad en los entrenamientos demuestra:", options: ["Nada", "Respeto por el tiempo de los demás y compromiso", "Que tienes un reloj caro", "Miedo al castigo"], answer: "B", order: 8 },
      { text: "La autocrítica sirve para:", options: ["Sentirse mal", "Reconocer errores propios para mejorar", "Echarle la culpa al otro", "Ser el mejor"], answer: "B", order: 9 },
      { text: "El deporte colectivo prepara para la sociedad porque:", options: ["Te hace famoso", "Enseña a convivir, colaborar y respetar normas comunales", "Te da dinero", "Te hace más fuerte que los demás"], answer: "B", order: 10 }
    ]
  }
};

async function updateLesson(client, week, order, theory, title, questionsObj) {
    const lessonRes = await client.query(`
      SELECT l.id FROM lessons l JOIN courses c ON c.id = l.course_id 
      WHERE c.name = 'Educación Física' AND l.week = $1 AND l.order_index = $2 LIMIT 1
    `, [week, order]);

    if (lessonRes.rows.length === 0) {
      console.error(`❌ No se encontró la lección: PE W${week}C${order}`);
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
    console.log(`✅ PE W${week}C${order} Enriquecida con Teoría Premium y 20 preguntas.`);
}

async function populate() {
  const client = await pool.connect();
  try {
    console.log('🚀 Iniciando Carga de Educación Física Semana 3: DEPORTES COLECTIVOS...');
    
    await updateLesson(client, 3, 1, THEORIES.c1, 'Clase 1: Voleibol I: El Arte del Toque y la Recepción', QUESTIONS.c1);
    await updateLesson(client, 3, 2, THEORIES.c2, 'Clase 2: Voleibol II: Dominando la Cancha y el Reglamento', QUESTIONS.c2);
    await updateLesson(client, 3, 3, THEORIES.c3, 'Clase 3: Balonmano I: Rapidez de Manos y Regla de 3 Pasos', QUESTIONS.c3);
    await updateLesson(client, 3, 4, THEORIES.c4, 'Clase 4: Balonmano II: Estrategias de Ataque y Defensa', QUESTIONS.c4);
    await updateLesson(client, 3, 5, THEORIES.c5, 'Clase 5: Más que un Juego: Liderazgo y Colaboración Grupal', QUESTIONS.c5);

    console.log('✅ EDUCACIÓN FÍSICA SEMANA 3 COMPLETADA CON ÉXITO.');
  } catch (err) {
    console.error('❌ Error general durante el proceso:', err.message);
  } finally {
    client.release();
    await pool.end();
  }
}

populate();
