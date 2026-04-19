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
    <div style="font-family: 'Inter', sans-serif; color: #1e293b; line-height: 1.8;">
        <h2 style="color: #6366f1; font-size: 2.2rem; margin-bottom: 1.5rem; border-bottom: 3px solid #e0e7ff; padding-bottom: 0.5rem;">
            Clase 1: La Sílaba y sus Combinaciones
        </h2>
        <p style="font-size: 1.1rem; margin-bottom: 2rem;">
            La sílaba es la unidad mínima de emisión de sonido en nuestro idioma. Entender cómo se agrupan las vocales es vital para una correcta acentuación.
        </p>

        <h3 style="color: #4338ca;">1. El Encuentro de Vocales</h3>
        <div style="background: #f5f3ff; border: 1px solid #ddd6fe; border-radius: 12px; padding: 1.5rem; margin-bottom: 2rem;">
            <ul>
                <li style="margin-bottom: 1rem;"><strong>Diptongo:</strong> Unión de dos vocales en una misma sílaba (VA+VC o VC+VC). Ejemplo: <em>Pia-no, rui-do</em>.</li>
                <li style="margin-bottom: 1rem;"><strong>Hiato:</strong> Separación de dos vocales en sílabas distintas (VA+VA o VÁC+VA). Ejemplo: <em>Pa-e-lla, tí-a</em>.</li>
                <li style="margin-bottom: 1rem;"><strong>Triptongo:</strong> Unión de tres vocales (VC+VA+VC). Ejemplo: <em>U-ru-guay</em>.</li>
            </ul>
            <p style="font-size: 0.9rem; color: #6d58e3;">*VA: Vocales Abiertas (a, e, o) | VC: Vocales Cerradas (i, u)</p>
        </div>

        <h3 style="color: #4338ca;">Ejemplo de Silabeo Resuelto</h3>
        <p><strong>Palabra: Comunicación</strong> -> Co-mu-ni-ca-ción (Diptongo en la última sílaba).</p>
        <p><strong>Palabra: Poeta</strong> -> Po-e-ta (Hiato por dos vocales abiertas).</p>
    </div>
  `,
  c2: `
    <div style="font-family: 'Inter', sans-serif; color: #1e293b; line-height: 1.8;">
        <h2 style="color: #f59e0b; font-size: 2.2rem; margin-bottom: 1.5rem; border-bottom: 3px solid #fef3c7; padding-bottom: 0.5rem;">
            Clase 2: Reglas Generales de Acentuación
        </h2>
        <p style="font-size: 1.1rem; margin-bottom: 2rem;">
            Todas las palabras tienen acento (fuerza de voz), pero no todas llevan tilde (acento gráfico). Clasificamos las palabras según la ubicación de la sílaba tónica.
        </p>

        <div style="background: white; border: 1px solid #fcd34d; border-radius: 12px; padding: 1.5rem;">
            <table style="width: 100%; border-collapse: collapse;">
                <tr style="background: #fffbeb;">
                    <th style="padding: 10px; border: 1px solid #fcd34d;">Tipo</th>
                    <th style="padding: 10px; border: 1px solid #fcd34d;">Sílaba Tónica</th>
                    <th style="padding: 10px; border: 1px solid #fcd34d;">Se tildan si terminan en...</th>
                </tr>
                <tr><td style="padding: 10px;">**Agudas**</td><td>Última</td><td>n, s o vocal.</td></tr>
                <tr><td style="padding: 10px;">**Graves**</td><td>Penúltima</td><td>Cualquier consonante menos n, s o vocal.</td></tr>
                <tr><td style="padding: 10px;">**Esdrújulas**</td><td>Antepenúltima</td><td>Siempre se tildan.</td></tr>
                <tr><td style="padding: 10px;">**Sobreesdrújulas**</td><td>Antes de la antep.</td><td>Siempre se tildan.</td></tr>
            </table>
        </div>
    </div>
  `,
  c3: `
    <div style="font-family: 'Inter', sans-serif; color: #1e293b; line-height: 1.8;">
        <h2 style="color: #ef4444; font-size: 2.2rem; margin-bottom: 1.5rem; border-bottom: 3px solid #fee2e2; padding-bottom: 0.5rem;">
            Clase 3: Tildación Diacrítica y Enfática
        </h2>
        <p style="font-size: 1.1rem; margin-bottom: 2rem;">
            La tilde diacrítica sirve para diferenciar palabras que se escriben igual pero tienen distintos significados y funciones gramaticales.
        </p>

        <h3 style="color: #b91c1c;">Casos Relevantes:</h3>
        <ul>
            <li><strong>Él</strong> (Pronombre) vs <strong>El</strong> (Artículo).</li>
            <li><strong>Tú</strong> (Pronombre) vs <strong>Tu</strong> (Adjetivo posesivo).</li>
            <li><strong>Mí</strong> (Pronombre) vs <strong>Mi</strong> (Adjetivo posesivo).</li>
            <li><strong>Sí</strong> (Afirmación) vs <strong>Si</strong> (Condicional).</li>
            <li><strong>Dé</strong> (Verbo dar) vs <strong>De</strong> (Preposición).</li>
        </ul>

        <div style="background: #fef2f2; padding: 1.5rem; border-radius: 12px; border: 1px solid #fecaca; margin-top: 2rem;">
            <strong>Tildación Enfática:</strong> Se usa en pronombres interrogativos y exclamativos (Qué, Quién, Cuándo, Dónde) cuando cumplen esa función.
        </div>
    </div>
  `,
  c4: `
    <div style="font-family: 'Inter', sans-serif; color: #1e293b; line-height: 1.8;">
        <h2 style="color: #10b981; font-size: 2.2rem; margin-bottom: 1.5rem; border-bottom: 3px solid #d1fae5; padding-bottom: 0.5rem;">
            Clase 4: Uso de Mayúsculas y Normativa
        </h2>
        <p style="font-size: 1.1rem; margin-bottom: 2rem;">
            Las mayúsculas no se usan al azar; responden a reglas de jerarquía y nombres propios según la RAE.
        </p>

        <h3 style="color: #065f46;">Reglas de Oro:</h3>
        <ol>
            <li style="margin-bottom: 1rem;">Al inicio de un escrito y después de un punto.</li>
            <li style="margin-bottom: 1rem;">En nombres propios de personas, animales y lugares geográficos.</li>
            <li style="margin-bottom: 1rem;">En nombres de instituciones y títulos de obras (solo la primera letra).</li>
            <li style="margin-bottom: 1rem;"><strong>OJO:</strong> Los días de la semana y meses se escriben con minúscula (a menos que inicien oración).</li>
        </ol>
    </div>
  `,
  c5: `
    <div style="font-family: 'Inter', sans-serif; color: #1e293b; line-height: 1.8;">
        <h2 style="color: #64748b; font-size: 2.2rem; margin-bottom: 1.5rem; border-bottom: 3px solid #e2e8f0; padding-bottom: 0.5rem;">
            Clase 5: Signos de Puntuación
        </h2>
        <p style="font-size: 1.1rem; margin-bottom: 2rem;">
            Los signos de puntuación son las señales de tráfico de la lectura. Sin ellos, el sentido se pierde.
        </p>

        <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 1.5rem;">
            <h4 style="color: #0f172a;">1. La Coma (,)</h4>
            <p>Indica una pausa breve. Tipos: Enumerativa, Vocativa (para llamar a alguien), Elíptica (reemplaza un verbo).</p>
            
            <h4 style="color: #0f172a;">2. El Punto (.)</h4>
            <p>Indica una pausa larga y el cierre de una idea. Punto seguido, punto aparte y punto final.</p>

            <h4 style="color: #0f172a;">3. Los Dos Puntos (:)</h4>
            <p>Se usan antes de una enumeración o después de un saludo en una carta.</p>
        </div>
    </div>
  `
};

const QUESTIONS = {
  c1: {
    ex: [
      { text: "¿Qué es un diptongo?", options: ["Separación de vocales", "Unión de dos vocales en una sílaba", "Unión de tres vocales", "Una sílaba sin vocales"], answer: "B", order: 1 },
      { text: "Vocales abiertas son:", options: ["i, u", "a, e, o", "a, i", "e, u"], answer: "B", order: 2 },
      { text: "En la palabra 'viento' hay un:", options: ["Hiato", "Diptongo", "Triptongo", "Silabeo"], answer: "B", order: 3 },
      { text: "La separación de dos vocales abiertas en sílabas distintas se denomina:", options: ["Diptongo", "Hiato", "Triptongo", "Acento"], answer: "B", order: 4 },
      { text: "Silabeo correcto de 'teoría':", options: ["te-o-rí-a", "teo-rí-a", "te-o-ria", "te-oría"], answer: "A", order: 5 },
      { text: "¿Cuántas sílabas tiene 'computación'?", options: ["3", "4", "5", "2"], answer: "B", order: 6 },
      { text: "En 'Uruguay', el triptongo termina en la letra 'y' porque suena como:", options: ["Vocal i", "Consonante", "Es muda", "No suena"], answer: "A", order: 7 },
      { text: "La palabra 'caos' presenta:", options: ["Diptongo", "Hiato", "Triptongo", "Unísono"], answer: "B", order: 8 },
      { text: "Un hiato acentual ocurre cuando:", options: ["Dos vocales son iguales", "La vocal cerrada lleva tilde", "Hay tres vocales", "No hay tilde"], answer: "B", order: 9 },
      { text: "Silabeo de 'hielo':", options: ["hie-lo", "hi-e-lo", "hiel-o", "h-i-e-l-o"], answer: "A", order: 10 }
    ],
    exam: [
      { text: "Señala la palabra con hiato:", options: ["Cielo", "Poesía", "Causa", "Boina"], answer: "B", order: 1 },
      { text: "Identifica el diptongo creciente:", options: ["Pausa", "Peine", "Cuadro", "Oigo"], answer: "C", order: 2 },
      { text: "¿Qué vocal no es abierta?", options: ["a", "u", "e", "o"], answer: "B", order: 3 },
      { text: "En 'paraguay' hay un:", options: ["Diptongo", "Triptongo", "Hiato", "Acento"], answer: "B", order: 4 },
      { text: "Silabeo de 'traer':", options: ["traer", "tra-er", "tr-aer", "t-r-a-e-r"], answer: "B", order: 5 },
      { text: "Palabra con diptongo e hiato a la vez:", options: ["Audiencia", "Ciudad", "Biología", "Mareo"], answer: "C", order: 6 },
      { text: "El diptongo 'homogéneo' se forma por:", options: ["VC+VC", "VA+VC", "VA+VA", "VC+VA"], answer: "A", order: 7 },
      { text: "La sílaba que tiene la mayor fuerza de voz se llama:", options: ["Átona", "Tónica", "Aguda", "Tilde"], answer: "B", order: 8 },
      { text: "En 'ahorro', la 'h' impide el hiato:", options: ["Verdadero", "Falso", "Solo a veces", "Depende de la tilde"], answer: "B", order: 9 },
      { text: "Número de sílabas en 'antiimperialista':", options: ["5", "6", "7", "8"], answer: "C", order: 10 }
    ]
  },
  c2: {
    ex: [
      { text: "Las palabras agudas se tildan cuando terminan en:", options: ["Consonante", "n, s o vocal", "Cualquier letra", "Solo vocal"], answer: "B", order: 1 },
      { text: "Palabra con tilde por ser aguda:", options: ["Cárcel", "Canción", "Lápiz", "Mesa"], answer: "B", order: 2 },
      { text: "Las palabras graves llevan tilde cuando:", options: ["Terminan en vocal", "Terminan en n o s", "No terminan en n, s o vocal", "Siempre"], answer: "C", order: 3 },
      { text: "¿Cuál es una palabra esdrújula?", options: ["Fácil", "Mamá", "Pájaro", "Corazón"], answer: "C", order: 4 },
      { text: "La sílaba tónica de una palabra grave es la:", options: ["Última", "Penúltima", "Antepenúltima", "Trasantepenúltima"], answer: "B", order: 5 },
      { text: "Las palabras esdrújulas se tildan:", options: ["A veces", "Nunca", "Siempre", "Solo si terminan en vocal"], answer: "C", order: 6 },
      { text: "Señala la palabra grave sin tilde:", options: ["Árbol", "Joven", "Césped", "Fémina"], answer: "B", order: 7 },
      { text: "Palabra aguda que no debe llevar tilde:", options: ["Papá", "Reloj", "Café", "Perú"], answer: "B", order: 8 },
      { text: "La tilde es un signo:", options: ["Ortográfico", "Musical", "Auditivo", "Inútil"], answer: "A", order: 9 },
      { text: "Sobreesdrújula correcta:", options: ["Dígaselo", "Cántalo", "Rápido", "Cafés"], answer: "A", order: 10 }
    ],
    exam: [
      { text: "Identifica la esdrújula:", options: ["Pared", "Mármol", "Brújula", "Avión"], answer: "C", order: 1 },
      { text: "¿Por qué 'examen' no lleva tilde?", options: ["Es aguda", "Es grave terminada en n", "Es esdrújula", "Es un error"], answer: "B", order: 2 },
      { text: "Tildación correcta:", options: ["Arból", "Camion", "Lápiz", "Musica"], answer: "C", order: 3 },
      { text: "Las palabras agudas también se llaman:", options: ["Paroxítonas", "Oxítonas", "Proparoxítonas", "Llanas"], answer: "B", order: 4 },
      { text: "Las palabras graves también se llaman:", options: ["Oxítonas", "Llanas o paroxítonas", "Esdrújulas", "Altas"], answer: "B", order: 5 },
      { text: "Palabra con acento prosódico (sin tilde):", options: ["Silla", "Ángel", "Sofá", "Público"], answer: "A", order: 6 },
      { text: "En 'A-lum-no', la sílaba tónica es:", options: ["A", "lum", "no", "Ninguna"], answer: "B", order: 7 },
      { text: "Palabra aguda terminada en 's' que lleva tilde:", options: ["Andres", "Tesis", "Crisis", "Lunes"], answer: "A", order: 8 },
      { text: "Las palabras sobreesdrújulas suelen ser:", options: ["Sustantivos", "Verbos con pronombres pegados", "Adjetivos", "Conjunciones"], answer: "B", order: 9 },
      { text: "¿Cuántas tildes faltan en: 'El pajaro volo hacia el jardin'?", options: ["1", "2", "3", "0"], answer: "C", order: 10 }
    ]
  },
  c3: {
    ex: [
      { text: "¿Cuándo se tilda el monosílabo 'él'?", options: ["Siempre", "Cuando es pronombre", "Cuando es artículo", "Nunca"], answer: "B", order: 1 },
      { text: "Tildación correcta de 'tu':", options: ["Dame tu libro", "Tú eres mi amigo", "Tu eres alto", "Tu casa es bella"], answer: "B", order: 2 },
      { text: "Se tilda 'té' cuando se refiere a:", options: ["Te quiero", "La bebida", "Te vi", "Te dije"], answer: "B", order: 3 },
      { text: "'Mí' lleva tilde cuando es:", options: ["Adjetivo posesivo", "Pronombre personal", "Nota musical", "Artículo"], answer: "B", order: 4 },
      { text: "Se tilda 'dé' del verbo:", options: ["De (preposición)", "Dar", "Decir", "Dormir"], answer: "B", order: 5 },
      { text: "'Sí' lleva tilde en caso de:", options: ["Condicional", "Afirmación/Pronombre", "Nota musical", "Duda"], answer: "B", order: 6 },
      { text: "El monosílabo 'ti' lleva tilde:", options: ["Siempre", "A veces", "Nunca", "Solo al final"], answer: "C", order: 7 },
      { text: "¿Cuál oración está bien tildada?", options: ["El perro es de mi", "El perro es para mí", "Mí perro ladra", "El es mi hermano"], answer: "B", order: 8 },
      { text: "Tildación enfática en:", options: ["¿Que haces aquí?", "¿Qué haces aquí?", "Que lindo", "El que quiera"], answer: "B", order: 9 },
      { text: "Monosílabo que nunca se tilda:", options: ["Fe", "Si", "Te", "Mas"], answer: "A", order: 10 }
    ],
    exam: [
      { text: "En 'Sé que se fue', el primer 'sé' se tilda porque:", options: ["Es pronombre", "Es verbo saber", "Es exclamativo", "Es un error"], answer: "B", order: 1 },
      { text: "Tilde enfática obligatoria:", options: ["¡Cuan bello!", "¡Cuán bello!", "Aroma", "Donde vivo"], answer: "B", order: 2 },
      { text: "Diferencia entre 'más' y 'mas':", options: ["Cantidad / Oposición (pero)", "Nombre / Verbo", "No hay diferencia", "Tilde antigua"], answer: "A", order: 3 },
      { text: "Si digo 'Quiero más té', ¿cuántas tildes diacríticas hay?", options: ["0", "1", "2", "3"], answer: "C", order: 4 },
      { text: "Tildación de 'aun' vs 'aún':", options: ["'Aún' significa todavía", "'Aun' significa todavía", "Son iguales", "Solo se usa uno"], answer: "A", order: 5 },
      { text: "Completa: 'Dile que me ___ el libro ___ ella'.", options: ["de / de", "dé / de", "de / dé", "dé / dé"], answer: "B", order: 6 },
      { text: "El monosílabo 'dio' lleva tilde:", options: ["Sí", "No", "A veces", "Solo en pasado"], answer: "B", order: 7 },
      { text: "Identifica el error:", options: ["Tú tienes fe", "Sólo sé que nada sé", "A mí me gusta el té", "Él compró el pan"], answer: "B", order: 8 },
      { text: "La palabra 'solo' (de soledad o solamente) según la RAE actual:", options: ["Siempre lleva tilde", "Nunca lleva tilde", "Puede llevarla por duda", "Es opcional"], answer: "B", order: 9 },
      { text: "Pronombres interrogativos llevan tilde en:", options: ["Preguntas directas solamente", "Preguntas directas e indirectas", "Oraciones simples", "Nunca"], answer: "B", order: 10 }
    ]
  },
  c4: {
    ex: [
      { text: "¿Se escriben con mayúscula los nombres propios?", options: ["Sí", "No", "A veces", "Solo si son largos"], answer: "A", order: 1 },
      { text: "Días de la semana y meses se escriben con:", options: ["Mayúscula", "Minúscula", "Depende del clima", "Solo el lunes"], answer: "B", order: 2 },
      { text: "Mayúscula correcta en:", options: ["lima es bella", "Lima es bella", "LiMa eS BelLa", "LIMA es Bella"], answer: "B", order: 3 },
      { text: "Títulos de obras literarias llevan mayúscula en:", options: ["Todas las palabras", "Solo la primera letra", "Solo sustantivos", "Ninguna"], answer: "B", order: 4 },
      { text: "Después de dos puntos (:) en un saludo de carta se escribe con:", options: ["Minúscula", "Mayúscula", "Punto", "Coma"], answer: "B", order: 5 },
      { text: "Nombres de festividades (EJ. Navidad) van con:", options: ["Minúscula", "Mayúscula", "Cursiva", "Negrita"], answer: "B", order: 6 },
      { text: "Cargos públicos (EJ. presidente) por regla general van con:", options: ["Mayúscula", "Minúscula", "Guiones", "Mayúscula fija"], answer: "B", order: 7 },
      { text: "Atributos divinos (EJ. el Todopoderoso) se escriben con:", options: ["Mayúscula", "Minúscula", "Abreviatura", "Cero"], answer: "A", order: 8 },
      { text: "Mayúscula incorrecta:", options: ["España", "Dina", "El lunes", "Marte"], answer: "C", order: 9 },
      { text: "Después de un punto seguido se escribe con:", options: ["Minúscula", "Mayúscula", "Dos puntos", "Espacio"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "Identifica la opción correcta:", options: ["mi amigo vive en miraflores", "Mi amigo vive en Miraflores", "Mi amigo vive en miraflores", "Mi Amigo Vive En Miraflores"], answer: "B", order: 1 },
      { text: "Las siglas se escriben totalmente en:", options: ["Minúscula", "Mayúscula", "Cursiva", "Vertical"], answer: "B", order: 2 },
      { text: "Nombres de eras académicas o históricas:", options: ["Edad media", "Edad Media", "edad media", "EDAD MEDIA"], answer: "B", order: 3 },
      { text: "Si el artículo forma parte del nombre propio de un país (EJ. El Salvador):", options: ["Va con minúscula", "Va con mayúscula", "Se omite", "Es opcional"], answer: "B", order: 4 },
      { text: "¿Cuándo se usa mayúscula en los puntos cardinales?", options: ["Siempre", "Nunca", "Cuando forman parte de un nombre propio", "Solo al mediodía"], answer: "C", order: 5 },
      { text: "Las letras ch y ll en mayúscula se escriben:", options: ["CH y LL", "Ch y Ll", "cH y lL", "Depende"], answer: "B", order: 6 },
      { text: "Escribir todo en mayúsculas en redes sociales equivale a:", options: ["Ser educado", "Gritar", "Hablar bajito", "Resaltar"], answer: "B", order: 7 },
      { text: "El nombre de una marca (EJ. Nike) es:", options: ["Nombre propio", "Sustantivo común", "Adjetivo", "Verbo"], answer: "A", order: 8 },
      { text: "Nombres de los signos del zodiaco:", options: ["Minúscula", "Mayúscula", "Solo en el diario", "Latín"], answer: "B", order: 9 },
      { text: "¿Va mayúscula después de signos de interrogación si no hay otra puntuación?", options: ["Sí", "No", "Tal vez", "Solo en inglés"], answer: "A", order: 10 }
    ]
  },
  c5: {
    ex: [
      { text: "¿Qué signo indica una pausa breve?", options: ["Punto", "Coma", "Guion", "Paréntesis"], answer: "B", order: 1 },
      { text: "La coma que separa elementos de una lista es:", options: ["Vocativa", "Enumerativa", "Elíptica", "Loca"], answer: "B", order: 2 },
      { text: "Signo que se usa al final de una oración:", options: ["Coma", "Punto", "Comillas", "Interrogación"], answer: "B", order: 3 },
      { text: "La coma vocativa sirve para:", options: ["Llamar la atención de alguien", "Reemplazar un verbo", "Contar", "Dudar"], answer: "A", order: 4 },
      { text: "¿Qué signo se usa antes de una cita textual?", options: ["Coma", "Dos puntos", "Punto y coma", "Raya"], answer: "B", order: 5 },
      { text: "El punto que separa párrafos es el:", options: ["Punto seguido", "Punto aparte", "Punto final", "Puntazo"], answer: "B", order: 6 },
      { text: "Signo que indica omisión de palabras en una cita:", options: ["(...) Puntos suspensivos", "!!!", "???", "----"], answer: "A", order: 7 },
      { text: "Uso correcto de la coma:", options: ["Hola, Carlos.", "Hola Carlos.", "Hola, Carlos,.", "Hola Carlos,"], answer: "A", order: 8 },
      { text: "La coma elíptica reemplaza a un:", options: ["Sustantivo", "Verbo", "Adjetivo", "Adverbio"], answer: "B", order: 9 },
      { text: "Los signos de interrogación en español son:", options: ["Solo al final", "Solo al inicio", "Duo (abre y cierra)", "Opcionales"], answer: "C", order: 10 }
    ],
    exam: [
      { text: "Identifica la coma vocativa:", options: ["Compré pan, leche y huevos", "Hija, estudia mucho", "Víctor es alto; Juan, bajo", "Lima, la capital, es grande"], answer: "B", order: 1 },
      { text: "Después de puntos suspensivos, si la oración continúa, se escribe con:", options: ["Mayúscula", "Minúscula", "Guion", "Nada"], answer: "B", order: 2 },
      { text: "Signo que separa oraciones largas que ya tienen comas:", options: ["Coma", "Punto y coma", "Punto", "Dos puntos"], answer: "B", order: 3 },
      { text: "Las comillas se usan para:", options: ["Resaltar citas textuales", "Lanzar piedras", "Terminar cartas", "Dormir"], answer: "A", order: 4 },
      { text: "El paréntesis se usa para:", options: ["Aclaraciones o datos extras", "Gritar", "Unir palabras", "Hacer listas"], answer: "A", order: 5 },
      { text: "Puntuación de 'Lima 18 de abril de 2024':", options: ["Lima, 18 de...", "Lima 18, de...", "Lima 18 de...", "Lima, 18, de..."], answer: "A", order: 6 },
      { text: "¿Qué signo cierra una enumeración con 'etcétera'?", options: ["Punto", "Coma", "Comillas", "Nada"], answer: "A", order: 7 },
      { text: "La coma apositiva encierra un:", options: ["Verbo", "Sobrenombre o aclaración del sujeto", "Número", "Grito"], answer: "B", order: 8 },
      { text: "Los dos puntos se usan en encabezados de cartas detrás de:", options: ["Hola", "Estimado señor:", "Fin", "Atentamente"], answer: "B", order: 9 },
      { text: "Resumen: El signo que indica el final absoluto de un texto es:", options: ["Punto seguido", "Punto final", "Punto aparte", "Coma final"], answer: "B", order: 10 }
    ]
  }
};

async function updateLesson(client, week, order, theory, title, questionsObj) {
    const lessonRes = await client.query(`
      SELECT l.id FROM lessons l JOIN courses c ON c.id = l.course_id 
      WHERE c.name = 'Comunicación' AND l.week = $1 AND l.order_index = $2 LIMIT 1
    `, [week, order]);

    if (lessonRes.rows.length === 0) return;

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
    console.log(`✅ Comunicación W${week}C${order} Enriquecida.`);
}

async function populate() {
  const client = await pool.connect();
  try {
    console.log('🚀 Iniciando Carga Semana 2: Ortografía Master...');
    await updateLesson(client, 2, 1, THEORIES.c1, 'Clase 1: La Sílaba y Encuentros Vocálicos (Diptongos/Hiatos)', QUESTIONS.c1);
    await updateLesson(client, 2, 2, THEORIES.c2, 'Clase 2: Reglas Generales de Acentuación - Ortografía Pro', QUESTIONS.c2);
    await updateLesson(client, 2, 3, THEORIES.c3, 'Clase 3: Tildación Diacrítica y Enfática - Diferencias Clave', QUESTIONS.c3);
    await updateLesson(client, 2, 4, THEORIES.c4, 'Clase 4: Uso Normativo de Mayúsculas y Grafías', QUESTIONS.c4);
    await updateLesson(client, 2, 5, THEORIES.c5, 'Clase 5: Signos de Puntuación - La Coma y el Punto', QUESTIONS.c5);
    console.log('✅ SEMANA 2 LISTA.');
  } finally {
    client.release();
    await pool.end();
  }
}
populate();
