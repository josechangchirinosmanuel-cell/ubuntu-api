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
        <h2 style="color: #f59e0b; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 4px solid #fde68a; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">🍎</span> Clase 1: Nutrición para Estudiantes Deportistas
        </h2>
        
        <p style="font-size: 1.15rem; margin-bottom: 2rem;">
            Tu cuerpo es como un auto de alta gama; si le das combustible de mala calidad, no rendirá. La nutrición es la clave para tener energía en clase y en la cancha.
        </p>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; margin-bottom: 3rem;">
            <div style="padding: 2.5rem; background: #fffbeb; border-radius: 24px; border-top: 10px solid #f59e0b;">
                <h4 style="color: #92400e; margin-top: 0; font-size: 1.4rem;">🍞 Carbohidratos</h4>
                <p>Es el combustible principal. Los encuentras en cereales (papa, quinua, arroz, pan integral). ¡Energía pura!</p>
            </div>
            <div style="padding: 2.5rem; background: #f0fdf4; border-radius: 24px; border-top: 10px solid #16a34a;">
                <h4 style="color: #166534; margin-top: 0; font-size: 1.4rem;">🍗 Proteínas</h4>
                <p>Reparan los músculos tras el ejercicio. Presentes en huevos, carnes, legumbres (lentejas) y lácteos.</p>
            </div>
        </div>

        <div style="background: #1e293b; color: white; border-radius: 20px; padding: 2.5rem;">
            <h3 style="color: #fbbf24; margin-top: 0;">Los "Enemigos" del Rendimiento</h3>
            <ul style="margin-bottom: 0;">
                <li><strong>Azúcares procesados:</strong> Te dan un pico de energía que cae rápido, dejándote cansado.</li>
                <li><strong>Grasas saturadas:</strong> Hacen la digestión pesada y te quitan agilidad.</li>
                <li><strong>Saltarse el desayuno:</strong> Es empezar el día con el tanque vacío.</li>
            </ul>
        </div>
    </div>
  `,
  c2: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #1e293b; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #0ea5e9; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 4px solid #bae6fd; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">💧</span> Clase 2: Hidratación y Termorregulación
        </h2>
        
        <p style="font-size: 1.15rem; margin-bottom: 2rem;">
            El agua es el componente mayoritario de nuestro cuerpo. Cuando hacemos ejercicio, perdemos agua mediante el sudor para enfriarnos (termorregulación).
        </p>

        <div style="background: #f0f9ff; border-radius: 24px; padding: 2.5rem; border: 1px solid #7dd3fc; margin-bottom: 3rem;">
            <h3 style="color: #0369a1; margin-top: 0;">Protocolo de Hidratación</h3>
            <ul style="padding-left: 1.5rem;">
                <li style="margin-bottom: 1rem;"><strong>Antes:</strong> Beber agua 1-2 horas antes de empezar.</li>
                <li style="margin-bottom: 1rem;"><strong>Durante:</strong> Pequeños sorbos cada 15-20 minutos, incluso si no tienes sed.</li>
                <li><strong>Después:</strong> Beber lo necesario para recuperar lo perdido.</li>
            </ul>
        </div>

        <div style="padding: 2.5rem; background: #e0f2fe; border-radius: 20px; border-left: 10px solid #0ea5e9;">
            <h4 style="color: #0369a1; margin-top: 0;">⚠️ Peligro: Deshidratación</h4>
            <p style="margin-bottom: 0;">La falta de agua causa fatiga temprana, calambres, mareos y aumenta el riesgo de lesiones. ¡No esperes a tener sed para beber!</p>
        </div>
    </div>
  `,
  c3: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #1e293b; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #db2777; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 4px solid #fbcfe8; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">💃</span> Clase 3: Ritmo y Expresión Corporal
        </h2>
        
        <p style="font-size: 1.15rem; margin-bottom: 2rem;">
            La Educación Física también es arte. La expresión corporal nos permite comunicar emociones y mejorar nuestra coordinación mediante el ritmo.
        </p>

        <div style="background: #fff1f2; border-radius: 24px; padding: 2.5rem; border: 1px solid #fecdd3; margin-bottom: 3rem;">
            <h3 style="color: #9d174d; margin-top: 0;">Elementos del Ritmo</h3>
            <ul style="padding-left: 1.5rem;">
                <li style="margin-bottom: 0.5rem;"><strong>Pulso:</strong> El latido regular de la música.</li>
                <li style="margin-bottom: 0.5rem;"><strong>Acento:</strong> El golpe más fuerte.</li>
                <li style="margin-bottom: 0.5rem;"><strong>Compás:</strong> La organización de los pulsos.</li>
            </ul>
        </div>

        <div style="background: #1e293b; color: white; padding: 2.5rem; border-radius: 20px;">
            <h3 style="color: #f472b6; margin-top: 0;">Driles Gimnásticos</h3>
            <p style="margin-bottom: 0;">Son secuencias de movimientos coordinados y sincronizados, a menudo realizados en grupo. Desarrollan la memoria motriz y el sentido del espacio.</p>
        </div>
    </div>
  `,
  c4: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #1e293b; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #dc2626; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 4px solid #fecaca; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">🩹</span> Clase 4: Primeros Auxilios en el Deporte
        </h2>
        
        <p style="font-size: 1.15rem; margin-bottom: 2rem;">
            Saber reaccionar ante una lesión puede marcar la diferencia. Los primeros auxilios son las medidas urgentes antes de la atención médica profesional.
        </p>

        <div style="background: #fef2f2; border-radius: 24px; padding: 2.5rem; border: 1px solid #fca5a5; margin-bottom: 3rem;">
            <h3 style="color: #991b1b; margin-top: 0;">El Método P.R.I.C.E. (Esguinces y Golpes)</h3>
            <ol style="padding-left: 1.5rem;">
                <li style="margin-bottom: 0.8rem;"><strong>Protección:</strong> Inmovilizar la zona para no dañar más.</li>
                <li style="margin-bottom: 0.8rem;"><strong>Reposo:</strong> Cesar la actividad física de inmediato.</li>
                <li style="margin-bottom: 0.8rem;"><strong>Hielo (Ice):</strong> Aplicar frío (no directo) 15 min cada 2 horas para bajar inflamación.</li>
                <li style="margin-bottom: 0.8rem;"><strong>Compresión:</strong> Vendar suavemente la zona.</li>
                <li><strong>Elevación:</strong> Mantener la zona más alta que el corazón.</li>
            </ol>
        </div>

        <div style="padding: 2rem; background: #fee2e2; border-radius: 16px; border-left: 8px solid #ef4444;">
            <h4 style="color: #b91c1c; margin-top: 0;">🌞 Golpe de Calor</h4>
            <p style="margin-bottom: 0;">Si alguien se marea intensamente tras ejercicio al sol: llevarlo a la sombra, refrescarlo con paños húmedos y darle agua si está consciente.</p>
        </div>
    </div>
  `,
  c5: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #1e293b; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #16a34a; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 4px solid #bbf7d0; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">🏅</span> Clase 5: Mi Proyecto de Vida Saludable
        </h2>
        
        <p style="font-size: 1.15rem; margin-bottom: 2rem;">
            Llegamos al final del mes. Ahora es momento de integrar todo lo aprendido en un plan personal que puedas mantener a largo plazo.
        </p>

        <div style="background: linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%); border-radius: 24px; padding: 2.5rem; border: 1px solid #86efac; margin-bottom: 3rem;">
            <h3 style="color: #166534; margin-top: 0;">Pilar del Éxito: La Constancia</h3>
            <p>Un plan de vida saludable incluye:</p>
            <ul style="padding-left: 1.5rem;">
                <li style="margin-bottom: 0.5rem;"><strong>Actividad Física:</strong> Al menos 3 veces por semana.</li>
                <li style="margin-bottom: 0.5rem;"><strong>Descanso:</strong> Dormir 8-9 horas para recuperar el sistema nervioso.</li>
                <li style="margin-bottom: 0.5rem;"><strong>Mente Sana:</strong> Tiempo para hobbies y relajación.</li>
                <li><strong>Dieta Balanceada:</strong> Más comida natural, menos alimentos ultra-procesados.</li>
            </ul>
        </div>

        <div style="background: #1e293b; color: white; padding: 2.5rem; border-radius: 24px; text-align: center;">
            <h3 style="color: #4ade80; margin-top: 0;">📢 ¡Misión Cumplida!</h3>
            <p style="margin-bottom: 0;">La Educación Física es la base de tu bienestar futuro. Cuida tu cuerpo hoy, y él te cuidará mañana. ¡Sigue moviéndote!</p>
        </div>
    </div>
  `
};

const QUESTIONS = {
  c1: {
    ex: [
      { text: "¿Qué nutriente es el combustible principal para el ejercicio?", options: ["Grasas", "Carbohidratos", "Vitaminas", "Agua"], answer: "B", order: 1 },
      { text: "¿Cuál es la función de las proteínas?", options: ["Dar energía instantánea", "Reparar y construir tejidos musculares", "Engordar", "Solo dar sed"], answer: "B", order: 2 },
      { text: "Un ejemplo de carbohidrato complejo es:", options: ["Caramelo", "Papa o Arroz integral", "Gaseosa", "Mantequilla"], answer: "B", order: 3 },
      { text: "Las frutas y verduras nos aportan principalmente:", options: ["Solo azúcar", "Vitaminas, minerales y fibra", "Proteína pura", "Grasas saturadas"], answer: "B", order: 4 },
      { text: "¿Por qué es importante el desayuno?", options: ["Para dormir más", "Para activar el metabolismo y tener energía tras el ayuno nocturno", "Para no almorzar", "No es importante"], answer: "B", order: 5 },
      { text: "La quinua es un alimento peruano rico en:", options: ["Grasas trans", "Proteínas de alto valor biológico", "Solo agua", "Nada"], answer: "B", order: 6 },
      { text: "¿Qué sucede si comes mucha 'comida chatarra' antes de entrenar?", options: ["Corres más rápido", "Te sientes pesado y sin energía real", "Te vuelves fuerte", "Nada"], answer: "B", order: 7 },
      { text: "Un ejemplo de grasa saludable es:", options: ["Aceite quemado", "Palta o frutos secos", "Grasa de la carne frita", "Mayonesa"], answer: "B", order: 8 },
      { text: "Las legumbres (lentejas, frijoles) aportan proteínas y:", options: ["Hierro", "Calcio únicamente", "Mucho azúcar", "Aire"], answer: "A", order: 9 },
      { text: "¿Cuántas comidas al día se recomiendan generalmente?", options: ["1 sola", "5 comidas (3 principales y 2 snacks)", "10", "Solo cuando tenga hambre mucha"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "El metabolismo basal es:", options: ["La energía gastada al correr", "La energía que gasta el cuerpo en reposo total para vivir", "Comer rápido", "Hacer pesas"], answer: "B", order: 1 },
      { text: "Un deportista adolescente necesita más calorías que un adulto sedentario.", options: ["Verdadero", "Falso", "Solo si es varón", "Ninguna"], answer: "A", order: 2 },
      { text: "¿Qué micronutriente ayuda a transportar oxígeno en la sangre?", options: ["Calcio", "Hierro", "Vitamina C", "Sodio"], answer: "B", order: 3 },
      { text: "Los ultra-procesados son malos porque tienen exceso de:", options: ["Fibra", "Sodio, azúcares y grasas trans", "Vitaminas", "Proteínas"], answer: "B", order: 4 },
      { text: "La ventana anabólica es el periodo tras el ejercicio ideal para ingerir:", options: ["Solo agua", "Proteínas y carbohidratos para recuperar", "Nada", "Solo dulces"], answer: "B", order: 5 },
      { text: "La fibra alimentaria ayuda a:", options: ["Tener sed", "El tránsito intestinal y salud digestiva", "Dar más fuerza", "Hacerte más alto"], answer: "B", order: 6 },
      { text: "Un exceso de azúcar refinada puede llevar a:", options: ["Diabetes y obesidad", "Más inteligencia", "Mucha fuerza", "Mejor vista"], answer: "A", order: 7 },
      { text: "¿Qué nutriente es esencial para los huesos?", options: ["Zinc", "Calcio", "Fósforo únicamente", "Grasas"], answer: "B", order: 8 },
      { text: "El agua regula la _____ corporal.", options: ["Altura", "Temperatura", "Fuerza", "Inteligencia"], answer: "B", order: 9 },
      { text: "¿Qué comida debe ser la más ligera del día?", options: ["Desayuno", "Cena", "Almuerzo", "Merienda"], answer: "B", order: 10 }
    ]
  },
  c2: {
    ex: [
      { text: "¿Cuál es el mejor líquido para hidratarse?", options: ["Gaseosa", "Agua pura", "Jugo con mucha azúcar", "Bebida energética"], answer: "B", order: 1 },
      { text: "¿Por qué sudamos al hacer deporte?", options: ["Porque estamos enfermos", "Para bajar la temperatura del cuerpo (enfriarnos)", "Para perder peso", "No se sabe"], answer: "B", order: 2 },
      { text: "La sensación de sed es:", options: ["Normal siempre", "Una señal tardía de que ya estás deshidratado", "Buena", "Una mentira"], answer: "B", order: 3 },
      { text: "¿Cuánto agua debe beber un joven al día más o menos?", options: ["Medio vaso", "Entre 1.5 a 2 litros", "10 litros", "Solo cuando tiene sed"], answer: "B", order: 4 },
      { text: "En un día caluroso, ¿qué pasa con la hidratación?", options: ["Debe ser menor", "Debe aumentar", "Es igual", "No importa"], answer: "B", order: 5 },
      { text: "¿Cómo debe ser el agua que bebemos durante el ejercicio?", options: ["Hirviendo", "Frescxa/Ambiente (no helada extremo)", "Con mucho gas", "Mucha azúcar"], answer: "B", order: 6 },
      { text: "Un síntoma de deshidratación leve es:", options: ["Mucha fuerza", "Boca seca y orina de color oscuro", "Hambre", "Risa"], answer: "B", order: 7 },
      { text: "La termorregulación es:", options: ["Contar calorías", "Capacidad de mantener la temperatura corporal estable", "Correr despacio", "Dormir bien"], answer: "B", order: 8 },
      { text: "Beber demasiada agua de golpe puede causar:", options: ["Más velocidad", "Pesadez estomacal o flato", "Fuerza extrema", "Nada"], answer: "B", order: 9 },
      { text: "¿Qué son los electrolitos?", options: ["Pilas", "Minerales (sodio, potasio) que se pierden con el sudor", "Tipos de músculos", "Aparatos de gimnasio"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "El golpe de calor ocurre cuando:", options: ["Te golpeas con el sol", "El cuerpo no puede enfriarse y sube de 40°C", "Comes comida caliente", "Tienes frío"], answer: "B", order: 1 },
      { text: "Las bebidas deportivas (isotónicas) se recomiendan:", options: ["Para ver tele", "Tras ejercicios intensos de más de 60 minutos", "En el desayuno siempre", "Nunca"], answer: "B", order: 2 },
      { text: "La deshidratación del 2% del peso corporal ya reduce el rendimiento.", options: ["Verdadero", "Falso", "Solo en adultos", "No afecta"], answer: "A", order: 3 },
      { text: "¿Cuál es el principal órgano refrigerador del cuerpo?", options: ["El pulmón", "La piel (por el sudor)", "El estómago", "El corazón"], answer: "B", order: 4 },
      { text: "Correr con mucha ropa (tipo plásticos) para sudar más:", options: ["Quema más grasa", "Es peligroso y solo te deshidrata", "Te hace más fuerte", "Es bueno"], answer: "B", order: 5 },
      { text: "Antes de una competencia, se debe beber agua:", options: ["Solo al empezar", "A intervalos regulares desde 1-2 horas antes", "No beber para no pesar", "Solo si el juez dice"], answer: "B", order: 6 },
      { text: "La orina clara es signo de:", options: ["Enfermedad", "Buena hidratación", "Falta de vitaminas", "Hambre"], answer: "B", order: 7 },
      { text: "En climas húmedos, el sudor:", options: ["Se evapora más rápido", "Se evapora con dificultad (sensación de más calor)", "No sale", "Es azul"], answer: "B", order: 8 },
      { text: "La sed desaparece antes de que estemos totalmente hidratados.", options: ["Falso", "Verdadero", "Solo en niños", "A veces"], answer: "B", order: 9 },
      { text: "Hidratarse con cafeína o alcohol es:", options: ["Bueno", "Malo (deshidratan más)", "Indiferente", "Recomendado"], answer: "B", order: 10 }
    ]
  },
  c3: {
    ex: [
      { text: "¿Qué es la expresión corporal?", options: ["Hablar muy fuerte", "Comunicar con el cuerpo y el movimiento", "Quedarse quieto", "Hacer pesas"], answer: "B", order: 1 },
      { text: "¿Qué elemento es fundamental para seguir el ritmo?", options: ["La fuerza", "El pulso", "La altura", "La ropa"], answer: "B", order: 2 },
      { text: "Un dril gimnástico es:", options: ["Una herramienta de construcción", "Una secuencia coordinada de movimientos", "Un tipo de comida", "Un salto mortal"], answer: "B", order: 3 },
      { text: "Moverse al compás de la música mejora la:", options: ["Fuerza bruta", "Coordinación y sentido rítmico", "Vista", "Memoria histórica"], answer: "B", order: 4 },
      { text: "El acento en el ritmo es:", options: ["Una tilde", "El pulso que suena más fuerte", "No moverse", "Gritar"], answer: "B", order: 5 },
      { text: "Sincronizar movimientos con compañeros desarrolla el:", options: ["Egoísmo", "Trabajo en equipo y sincronía", "Hambre", "Sueño"], answer: "B", order: 6 },
      { text: "¿Qué tipo de música suele usarse en driles?", options: ["Cualquier música con ritmo marcado", "Solo música clásica", "Ninguna", "Solo ruidos"], answer: "A", order: 7 },
      { text: "La postura en la danza o gimnasia rítmica debe ser:", options: ["Encorvada", "Elegante y controlada", "Como un chicle", "Sentada"], answer: "B", order: 8 },
      { text: "Un ejemplo de expresión corporal es:", options: ["El mimo", "Correr 100 metros", "Lanzar bala", "Dormir"], answer: "A", order: 9 },
      { text: "Para mejorar el ritmo se puede practicar:", options: ["Cerrar los ojos", "Palmeos o pasos siguiendo el pulso", "Comer", "No hacer nada"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "La coreografía es:", options: ["Un tipo de hongo", "El arte de crear y organizar movimientos o danzas", "Un dibujo", "Un grito"], answer: "B", order: 1 },
      { text: "El espacio 'próximo' es el que ocupamos:", options: ["Lejos de nosotros", "Alrededor de nuestro cuerpo sin movernos del sitio", "En toda la cancha", "En la tribuna"], answer: "B", order: 2 },
      { text: "La mímica usa principalmente:", options: ["La palabra", "El gesto y el rostro", "Dibujos", "Piedras"], answer: "B", order: 3 },
      { text: "¿Qué capacidad mejora más en un dril de cintas o balones?", options: ["Fuerza máxima", "Coordinación óculo-manual", "Resistencia aeróbica pura", "Velocidad"], answer: "B", order: 4 },
      { text: "El ritmo puede ser externo (música) o:", options: ["Azul", "Interno (nuestros latidos, respiración)", "Inexistente", "Falso"], answer: "B", order: 5 },
      { text: "¿Qué significa 'unísono'?", options: ["Moverse uno por uno", "Todos al mismo tiempo", "Gritar solo", "Correr"], answer: "B", order: 6 },
      { text: "En la expresión corporal, el cuerpo es considerado un:", options: ["Estorbo", "Instrumento de comunicación", "Coche", "Obstáculo"], answer: "B", order: 7 },
      { text: "Mantener el equilibrio en una pose rítmica es equilibrio:", options: ["Dinámico", "Estático", "Malo", "Nulo"], answer: "B", order: 8 },
      { text: "La danza folclórica peruana es una forma de expresión corporal.", options: ["Falso", "Verdadero", "Solo en fiestas", "No es deporte"], answer: "B", order: 9 },
      { text: "¿Qué favorece la creatividad en Educación Física?", options: ["Solo repetir", "Crear secuencias propias de movimiento", "No moverse", "Dormir"], answer: "B", order: 10 }
    ]
  },
  c4: {
    ex: [
      { text: "¿Qué es lo primero que debes hacer si alguien se lesiona?", options: ["Gritar", "Mantener la calma y evaluar la situación", "Moverlo rápido", "Echarle agua fría"], answer: "B", order: 1 },
      { text: "En el método PRICE, la 'I' (Ice) significa aplicar:", options: ["Azúcar", "Hielo (frío)", "Fuego", "Viento"], answer: "B", order: 2 },
      { text: "Si un compañero sangra por la nariz, debe:", options: ["Echar la cabeza hacia atrás", "Inclinar la cabeza hacia adelante y presionar la aleta", "Acostarse", "Correr"], answer: "B", order: 3 },
      { text: "Un calambre se alivia con:", options: ["Azúcar", "Estiramiento suave y masajes", "Hielo directo", "Golpes"], answer: "B", order: 4 },
      { text: "¿Por qué NO debes mover a alguien que ha tenido un golpe fuerte en la espalda?", options: ["Porque pesa", "Para no causar daño a la columna o médula", "Para que no se despierte", "Para que descanse"], answer: "B", order: 5 },
      { text: "Si una persona se desmaya, lo ideal es:", options: ["Darle de comer", "Levantarle las piernas para que la sangre llegue al cerebro", "Sentarlo derecho", "Gritarle"], answer: "B", order: 6 },
      { text: "Ante una quemadura leve por sol, debes:", options: ["Echarle aceite", "Enfriar con agua de caño (templada)", "Ponerle arena", "No hacer nada"], answer: "B", order: 7 },
      { text: "La inflamación tras un golpe se reduce con:", options: ["Calor", "Frío", "Masaje fuerte", "Comida"], answer: "B", order: 8 },
      { text: "¿Qué debes hacer si alguien tiene un esguince de tobillo?", options: ["Sosegarlo y aplicar método PRICE", "Hacer que corra para que pase", "Ignorarlo", "Jalarle el pie"], answer: "A", order: 9 },
      { text: "Los números de emergencia en Perú (PNP/Bomberos) son:", options: ["911", "105 / 116", "007", "No hay"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "En el método PRICE, la 'E' (Elevación) sirve para:", options: ["Ver mejor", "Favorecer el retorno venoso y reducir inflamación", "Que no se ensucie", "Hacer ejercicio"], answer: "B", order: 1 },
      { text: "No se debe poner hielo directo sobre la piel porque:", options: ["Se derrite", "Puede causar quemaduras por frío", "No sirve", "Huele mal"], answer: "B", order: 2 },
      { text: "Si alguien sufre una herida abierta, lo primero es:", options: ["Echar tierra", "Lavar con agua y jabón y presionar si sangra", "Poner alcohol directo", "Cerrar los ojos"], answer: "B", order: 3 },
      { text: "La RCP (Reanimación Cardiopulmonar) se usa cuando:", options: ["Alguien tiene sueño", "No hay pulso ni respiración", "Duele el brazo", "Se tiene hambre"], answer: "B", order: 4 },
      { text: "Un torniquete solo lo aplica personal profesional porque:", options: ["Es aburrido", "Puede causar la pérdida de la extremidad si se hace mal", "Se ve feo", "Es fácil"], answer: "B", order: 5 },
      { text: "Ante un golpe de calor, lo importante es:", options: ["Arropar a la persona", "Bajar la temperatura corporal gradualmente", "Hacer que corra", "Darle café"], answer: "B", order: 6 },
      { text: "Las siglas P.A.S. en emergencias significan:", options: ["Pan, Agua, Sal", "Proteger, Avisar, Socorrer", "Para, Atiende, Salta", "Ninguna"], answer: "B", order: 7 },
      { text: "Un botiquín básico debe tener:", options: ["Caramelos", "Gasa, vendas, antiséptico, jabón y guantes", "Libros", "Pesas"], answer: "B", order: 8 },
      { text: "Si sospechas fractura, debes:", options: ["Mover el hueso", "Inmovilizar la zona tal cual está", "Jalar el brazo", "Limpiar"], answer: "B", order: 9 },
      { text: "El socorrista debe actuar siempre que:", options: ["Tenga ganas", "Sepa qué hacer y no ponga en riesgo su vida", "Haya mucha gente", "Le paguen"], answer: "B", order: 10 }
    ]
  },
  c5: {
    ex: [
      { text: "¿Cuál es el beneficio de tener un plan de vida saludable?", options: ["Gastar dinero", "Vivir más años con mejor calidad de vida", "Ser famoso", "No estudiar"], answer: "B", order: 1 },
      { text: "¿Cuántas horas debe dormir un adolescente para estar sano?", options: ["4 horas", "8 a 10 horas", "15 horas", "No importa"], answer: "B", order: 2 },
      { text: "Tener un hobby o pasatiempo ayuda a la salud:", options: ["Física", "Mental y emocional", "Social únicamente", "No ayuda"], answer: "B", order: 3 },
      { text: "¿Qué porcentaje del día pasas sentado usualmente (clases, tarea)?", options: ["Poco", "Mucho (por eso hay que compensar con ejercicio)", "Nada", "Todo el día"], answer: "B", order: 4 },
      { text: "La constancia significa:", options: ["Hacer algo una vez al año", "Mantener el hábito con regularidad", "Rendirse", "Hacer trampa"], answer: "B", order: 5 },
      { text: "¿Qué debes evitar para una vida sana?", options: ["Agua", "Drogas, alcohol y tabaco", "Dormir", "Comer frutas"], answer: "B", order: 6 },
      { text: "Limitar el tiempo de pantalla (celular/PC) mejora el:", options: ["Color de ojos", "Sueño y visión", "Gasto de luz", "Oído"], answer: "B", order: 7 },
      { text: "Un plan de vida saludable debe ser:", options: ["Igual para todos", "Personalizado según tus necesidades y gustos", "Muy caro", "Imposible"], answer: "B", order: 8 },
      { text: "Hacer caminatas en familia favorece la salud:", options: ["Solo física", "Física y social", "Solo mental", "Mala"], answer: "B", order: 9 },
      { text: "El principal responsable de tu salud eres:", options: ["Tu profesor", "Tú mismo", "El médico", "El presidente"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "La 'Pirámide de Actividad Física' sugiere que la base (lo más frecuente) sea:", options: ["Pesas", "Vida activa (caminar, subir escaleras, jugar)", "Correr 10km", "Dormir"], answer: "B", order: 1 },
      { text: "Un indicador de progreso en tu plan es:", options: ["Tener menos dinero", "Sentirse con más energía y menos cansado", "Tener más hambre de dulces", "Perder el sueño"], answer: "B", order: 2 },
      { text: "El equilibrio es clave. Esto significa:", options: ["No comer nada", "Combinar buena dieta, ejercicio y descanso", "No estudiar", "Solo hacer deporte"], answer: "B", order: 3 },
      { text: "La salud es un derecho, pero también una:", options: ["Carga", "Responsabilidad personal", "Suerte", "Lotería"], answer: "B", order: 4 },
      { text: "Un enemigo invisible de la salud moderna es:", options: ["El aire", "El estrés crónico por sobrecarga de tareas/redes", "El agua", "La fruta"], answer: "B", order: 5 },
      { text: "El ejercicio libera endorfinas, también llamadas hormonas de la:", options: ["Tristeza", "Felicidad/Bienestar", "Fuerza", "Riqueza"], answer: "B", order: 6 },
      { text: "La motivación te hace empezar, pero el _____ te hace seguir.", options: ["Dinero", "Hábito", "Miedo", "Hambre"], answer: "B", order: 7 },
      { text: "Consumir productos de temporada es bueno para la salud y el bolsillo.", options: ["Falso", "Verdadero", "Solo en Lima", "No importa"], answer: "B", order: 8 },
      { text: "Evaluar tu plan periódicamente sirve para:", options: ["No hacer nada", "Ajustar objetivos y ver mejoras", "Sentirse mal", "Aburrirse"], answer: "B", order: 9 },
      { text: "Un plan de vida saludable es un proyecto para:", options: ["El verano", "Toda la vida", "Solo el colegio", "Una semana"], answer: "B", order: 10 }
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
    console.log('🚀 Iniciando Carga de Educación Física Semana 4: VIDA SALUDABLE Y RITMO...');
    
    await updateLesson(client, 4, 1, THEORIES.c1, 'Clase 1: Combustible para el Éxito: Nutrición Deportiva', QUESTIONS.c1);
    await updateLesson(client, 4, 2, THEORIES.c2, 'Clase 2: El Agua es Vida: Hidratación y Control Térmico', QUESTIONS.c2);
    await updateLesson(client, 4, 3, THEORIES.c3, 'Clase 3: Ritmo y Movimiento: El Lenguaje del Cuerpo', QUESTIONS.c3);
    await updateLesson(client, 4, 4, THEORIES.c4, 'Clase 4: Actuar a Tiempo: Primeros Auxilios Básicos', QUESTIONS.c4);
    await updateLesson(client, 4, 5, THEORIES.c5, 'Clase 5: Mi Compromiso: Plan Personal de Vida Saludable', QUESTIONS.c5);

    console.log('✅ EDUCACIÓN FÍSICA SEMANA 4 COMPLETADA CON ÉXITO.');
  } catch (err) {
    console.error('❌ Error general durante el proceso:', err.message);
  } finally {
    client.release();
    await pool.end();
  }
}

populate();
