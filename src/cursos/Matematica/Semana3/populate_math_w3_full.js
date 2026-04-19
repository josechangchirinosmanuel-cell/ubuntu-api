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
        <h2 style="color: #2563eb; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 3px solid #bfdbfe; padding-bottom: 0.5rem;">
            Ángulos y Triángulos: Los Cimientos del Espacio
        </h2>
        <p style="font-size: 1.1rem; margin-bottom: 2rem;">
            La geometría nace de la necesidad de medir la tierra. Un <strong>ángulo</strong> es la abertura formada por dos rayos que tienen un punto en común llamado vértice. El <strong>triángulo</strong>, por su parte, es el polígono más estable y fundamental en la arquitectura y la ingeniería.
        </p>
        <div style="background: #eff6ff; border: 1px solid #dbeafe; border-radius: 16px; padding: 2rem; margin-bottom: 2.5rem;">
            <h3 style="color: #1e40af; margin-top: 0; font-size: 1.5rem;">🏛️ El Legado de Euclides</h3>
            <p>
                <strong>Euclides</strong> (300 a.C.), en su obra monumental <em>Los Elementos</em>, estableció que la suma de los ángulos internos de cualquier triángulo es siempre igual a <strong>180°</strong>. Este postulado es la base de la navegación y la astronomía clásica.
            </p>
        </div>
        <h3 style="color: #0f172a; font-size: 1.6rem; margin-bottom: 1.2rem;">Propiedades Fundamentales</h3>
        <ul style="margin-bottom: 2rem;">
            <li><strong>Ángulo Exterior:</strong> La medida de un ángulo exterior es igual a la suma de los dos ángulos interiores no adyacentes.</li>
            <li><strong>Desigualdad Triangular:</strong> En todo triángulo, un lado es menor que la suma de los otros dos y mayor que su diferencia.</li>
        </ul>
        <div style="background: #1e293b; color: white; padding: 1.5rem; border-radius: 12px; text-align: center; font-size: 1.5rem;">
            Δ ABC: ∠A + ∠B + ∠C = 180°
        </div>
    </div>
  `,
  c2: `
    <div style="font-family: 'Inter', sans-serif; color: #1e293b; line-height: 1.8;">
        <h2 style="color: #7c3aed; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 3px solid #ddd6fe; padding-bottom: 0.5rem;">
            El Teorema de Pitágoras: La Clave de la Medida
        </h2>
        <p style="font-size: 1.1rem; margin-bottom: 2rem;">
            En todo triángulo rectángulo, el cuadrado de la hipotenusa es igual a la suma de los cuadrados de los catetos. Esta simple frase cambió la historia de la navegación y la construcción.
        </p>
        <div style="background: #f5f3ff; border: 1px solid #ddd6fe; border-radius: 16px; padding: 2rem; margin-bottom: 2.5rem;">
            <h3 style="color: #5b21b6; margin-top: 0; font-size: 1.5rem;">🧘 Pitágoras de Samos</h3>
            <p>
                A <strong>Pitágoras</strong> (siglo VI a.C.) y su escuela mística se le atribuye la formalización de este teorema, aunque culturas como la babilónica y la china ya conocían aplicaciones prácticas del mismo miles de años antes. Para los pitagóricos, "todo es número".
            </p>
        </div>
        <div style="background: white; border: 4px solid #ddd6fe; border-radius: 12px; padding: 2rem; text-align: center; font-size: 2rem; font-weight: 800; color: #7c3aed;">
            a² + b² = c²
        </div>
        <p style="margin-top: 2rem; text-align: center; color: #64748b;">
            Donde <strong>a</strong> y <strong>b</strong> son los catetos, y <strong>c</strong> es la hipotenusa (el lado más largo opuesto al ángulo de 90°).
        </p>
    </div>
  `,
  c3: `
    <div style="font-family: 'Inter', sans-serif; color: #1e293b; line-height: 1.8;">
        <h2 style="color: #db2777; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 3px solid #fbcfe8; padding-bottom: 0.5rem;">
            Polígonos y Áreas: Midiendo el Espacio
        </h2>
        <div style="background: #fdf2f8; border: 1px solid #fbcfe8; border-radius: 16px; padding: 2rem; margin-bottom: 2.5rem;">
            <h3 style="color: #9d174d; margin-top: 0; font-size: 1.5rem;">🏺 Arquímedes de Siracusa</h3>
            <p>
                Considerado el mayor matemático de la antigüedad, <strong>Arquímedes</strong> desarrolló métodos para aproximar el valor de <strong>π (Pi)</strong> y calcular el área de círculos y otras figuras complejas mediante el método de exhausción, precursor del cálculo integral.
            </p>
        </div>
        <h3 style="color: #0f172a; font-size: 1.6rem; margin-bottom: 1.2rem;">Fórmulas Maestras de Áreas</h3>
        <ul style="list-style: none; padding-left: 0;">
            <li style="margin-bottom: 1rem; padding: 1rem; background: white; border-radius: 8px; border-left: 5px solid #db2777;">
                <strong>Triángulo:</strong> (Base · Altura) / 2
            </li>
            <li style="margin-bottom: 1rem; padding: 1rem; background: white; border-radius: 8px; border-left: 5px solid #db2777;">
                <strong>Círculo:</strong> π · Radio²
            </li>
            <li style="margin-bottom: 1rem; padding: 1rem; background: white; border-radius: 8px; border-left: 5px solid #db2777;">
                <strong>Trapecio:</strong> [(Base Mayor + Base Menor) / 2] · Altura
            </li>
        </ul>
    </div>
  `,
  c4: `
    <div style="font-family: 'Inter', sans-serif; color: #1e293b; line-height: 1.8;">
        <h2 style="color: #0891b2; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 3px solid #cffafe; padding-bottom: 0.5rem;">
            Introducción a la Trigonometría
        </h2>
        <p style="font-size: 1.1rem; margin-bottom: 2rem;">
            La trigonometría no solo mide lados, mide <strong>relaciones</strong>. Es el estudio de las razones entre los lados de un triángulo ángulo en función de sus ángulos.
        </p>
        <div style="background: #ecfeff; border: 1px solid #a5f3fc; border-radius: 16px; padding: 2rem; margin-bottom: 2.5rem;">
            <h3 style="color: #164e63; margin-top: 0; font-size: 1.5rem;">🔭 Hiparco de Nicea</h3>
            <p>
                <strong>Hiparco</strong> (siglo II a.C.) es reconocido como el "Padre de la Trigonometría". Él construyó la primera tabla de cuerdas para calcular las posiciones de las estrellas, permitiendo que la navegación fuera posible incluso en mar abierto.
            </p>
        </div>
        <h3 style="color: #0f172a; font-size: 1.6rem; margin-bottom: 1.2rem;">Razones Trigonométricas Fundamentales</h3>
        <p>En un triángulo rectángulo para un ángulo θ:</p>
        <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; text-align: center;">
            <div style="background: #1e293b; color: white; padding: 1rem; border-radius: 8px;"><strong>Sen θ</strong><br/>CO/H</div>
            <div style="background: #1e293b; color: white; padding: 1rem; border-radius: 8px;"><strong>Cos θ</strong><br/>CA/H</div>
            <div style="background: #1e293b; color: white; padding: 1rem; border-radius: 8px;"><strong>Tan θ</strong><br/>CO/CA</div>
        </div>
    </div>
  `,
  c5: `
    <div style="font-family: 'Inter', sans-serif; color: #1e293b; line-height: 1.8;">
        <h2 style="color: #1e293b; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 3px solid #e2e8f0; padding-bottom: 0.5rem;">
            Repaso Maestro: Geometría y el Universo
        </h2>
        <p style="font-size: 1.1rem; margin-bottom: 2rem;">
            Hemos recorrido el camino de los grandes sabios. Desde los ángulos de Euclides hasta las razones estelares de Hiparco. Esta clase final de la semana consolida tu visión espacial y tu capacidad de medir lo invisible.
        </p>
        <div style="background: #f8fafc; border: 2px dashed #cbd5e1; padding: 2rem; border-radius: 12px; text-align: center;">
            <p style="font-style: italic; font-size: 1.2rem;">
                "Que nadie entre aquí si no sabe geometría."
            </p>
            <p style="color: #64748b;">— Inscripción en la Academia de Platón</p>
        </div>
        <p style="margin-top: 2rem;">
            En esta sesión final, repasaremos las aplicaciones de los triángulos notables y las áreas compuestas, preparándote para la gran evaluación semanal de Semana 3.
        </p>
    </div>
  `
};

const QUESTIONS = {
  c1: {
    ex: [
      { text: "¿A cuánto equivale la suma de los ángulos internos de un triángulo?", options: ["90°", "180°", "360°", "270°"], answer: "B", order: 1 },
      { text: "¿Qué autor escribió la obra 'Los Elementos'?", options: ["Arquímedes", "Euclides", "Pitágoras", "Platón"], answer: "B", order: 2 },
      { text: "Un ángulo 'recto' mide exactamente:", options: ["45°", "180°", "90°", "60°"], answer: "C", order: 3 },
      { text: "Tipo de triángulo que tiene tres lados de igual medida:", options: ["Isósceles", "Escaleno", "Equilátero", "Rectángulo"], answer: "C", order: 4 },
      { text: "El punto donde se cruzan los dos rayos de un ángulo se llama:", options: ["Centro", "Arista", "Vértice", "Extremo"], answer: "C", order: 5 },
      { text: "¿Cómo se llama el triángulo con un ángulo de 90°?", options: ["Obtusángulo", "Rectángulo", "Acutángulo", "Isósceles"], answer: "B", order: 6 },
      { text: "La suma de dos ángulos complementarios es:", options: ["180°", "90°", "45°", "360°"], answer: "B", order: 7 },
      { text: "¿Cuál es el valor del ángulo exterior de un triángulo equilátero?", options: ["60°", "120°", "180°", "90°"], answer: "B", order: 8 },
      { text: "Un ángulo mayor a 90° pero menor a 180° es:", options: ["Agudo", "Obtuso", "Llano", "Recto"], answer: "B", order: 9 },
      { text: "Dos ángulos cuya suma es 180° se denominan:", options: ["Complementarios", "Suplementarios", "Adyacentes", "Opuestos"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "En un Δ ABC, ∠A=50° y ∠B=60°. Halla ∠C:", options: ["70°", "80°", "110°", "90°"], answer: "A", order: 1 },
      { text: "Un triángulo isósceles tiene un ángulo de 100°. ¿Cuánto miden los otros dos iguales?", options: ["80° c/u", "40° c/u", "45° c/u", "50° c/u"], answer: "B", order: 2 },
      { text: "Si un triángulo tiene lados de 3, 4 y 10 unidades, ¿es un triángulo válido?", options: ["Sí", "No (No cumple desigualdad)", "Solo si es rectángulo", "Depende de los ángulos"], answer: "B", order: 3 },
      { text: "¿Cuál era el lema de la Academia de Platón sobre la geometría?", options: ["No entrar sin saber geometría", "Saber es poder", "Pienso luego existo", "Todo es número"], answer: "A", order: 4 },
      { text: "Calcula el suplemento del complemento de 30°:", options: ["60°", "150°", "120°", "90°"], answer: "C", order: 5 },
      { text: "En un polígono de 3 lados, ∠Ext = ∠Int1 + ∠Int2. ¿Cierto o falso?", options: ["Cierto", "Falso", "Solo en equiláteros", "Solo en rectángulos"], answer: "A", order: 6 },
      { text: "Suma de ángulos externos de cualquier triángulo:", options: ["180°", "360°", "540°", "90°"], answer: "B", order: 7 },
      { text: "Si un triángulo es obtusángulo, tiene:", options: ["3 ángulos obtusos", "1 ángulo obtuso", "2 ángulos obtusos", "Ninguno"], answer: "B", order: 8 },
      { text: "Un triángulo con lados proporcionales a 3, 4 y 5 es un triángulo:", options: ["Isósceles", "Rectángulo", "Equilátero", "Acutángulo"], answer: "B", order: 9 },
      { text: "En un triángulo equilátero, cada ángulo interno mide:", options: ["45°", "90°", "60°", "30°"], answer: "C", order: 10 }
    ]
  },
  c2: {
    ex: [
      { text: "Fórmula del Teorema de Pitágoras:", options: ["a+b=c", "a²+b²=c²", "ab=c²", "(a+b)²=c²"], answer: "B", order: 1 },
      { text: "¿A qué lado del triángulo rectángulo se opone el ángulo de 90°?", options: ["Cateto adyacente", "Cateto opuesto", "Hipotenusa", "Vértice"], answer: "C", order: 2 },
      { text: "Pitágoras nació en la isla de:", options: ["Creta", "Rodas", "Samos", "Sicilia"], answer: "C", order: 3 },
      { text: "El lado más largo de un triángulo rectángulo es:", options: ["Cateto menor", "Cateto mayor", "Hipotenusa", "Radio"], answer: "C", order: 4 },
      { text: "Halla la hipotenusa si los catetos son 3 y 4:", options: ["5", "7", "25", "6"], answer: "A", order: 5 },
      { text: "¿Qué cultura usó ternas pitagóricas antes que los griegos?", options: ["Mayas", "Babilonios", "Romanos", "Vikingos"], answer: "B", order: 6 },
      { text: "Si un cateto es 6 y la hipotenusa es 10, el otro cateto vale:", options: ["4", "8", "16", "2"], answer: "B", order: 7 },
      { text: "En un triángulo de 45°-45°, los catetos son:", options: ["Diferentes", "Iguales", "Doble uno del otro", "Uno es cero"], answer: "B", order: 8 },
      { text: "Pitágoras fundó una escuela en la ciudad de:", options: ["Atenas", "Esparta", "Crotona", "Alejandría"], answer: "C", order: 9 },
      { text: "Si un cateto mide 12 y el otro 5, la hipotenusa mide:", options: ["13", "17", "144", "25"], answer: "A", order: 10 }
    ],
    exam: [
      { text: "Halla x si los catetos son √2 y √2:", options: ["2", "4", "√2", "1"], answer: "A", order: 1 },
      { text: "¿Cuál es la terna pitagórica más famosa?", options: ["1, 2, 3", "3, 4, 5", "5, 10, 15", "6, 8, 12"], answer: "B", order: 2 },
      { text: "Para aplicar Pitágoras, el triángulo debe ser:", options: ["Isósceles", "Acutángulo", "Rectángulo", "Obtusángulo"], answer: "C", order: 3 },
      { text: "Calcula la altura de un edificio si su sombra es de 12m y la distancia de la punta al suelo es 13m:", options: ["1m", "5m", "25m", "10m"], answer: "B", order: 4 },
      { text: "En un triángulo notable de 30° y 60°, si la hipotenusa es 10, ¿cuánto mide el cateto que se opone a 30°?", options: ["5", "10√3", "5√3", "2.5"], answer: "A", order: 5 },
      { text: "Si a=8 y c=17, halla el otro cateto b:", options: ["9", "15", "25", "225"], answer: "B", order: 6 },
      { text: "La suma de los cuadrados de los catetos es 169. ¿Cuánto mide la hipotenusa?", options: ["169", "13", "14", "12"], answer: "B", order: 7 },
      { text: "¿Qué decía la escuela pitagórica sobre el universo?", options: ["La tierra es plana", "Todo es número", "Dios ha muerto", "La luz es infinita"], answer: "B", order: 8 },
      { text: "Si un cuadrado tiene lado 1, ¿cuánto mide su diagonal?", options: ["2", "1", "√2", "1.5"], answer: "C", order: 9 },
      { text: "Calcula x si: x² + 9 = 25", options: ["16", "4", "34", "8"], answer: "B", order: 10 }
    ]
  },
  c3: {
    ex: [
      { text: "¿A qué autor se le atribuye el cálculo preciso de Pi (π)?", options: ["Euclides", "Pitágoras", "Arquímedes", "Newton"], answer: "C", order: 1 },
      { text: "Fórmula para el área de un círculo:", options: ["π·r", "2π·r", "π·r²", "π·d"], answer: "C", order: 2 },
      { text: "¿Qué forma tiene una figura con 5 lados?", options: ["Hexágono", "Pentágono", "Heptágono", "Octágono"], answer: "B", order: 3 },
      { text: "El área de un rectángulo de base 10 y altura 5 es:", options: ["15", "50", "25", "100"], answer: "B", order: 4 },
      { text: "Suma de ángulos internos de un cuadrilátero:", options: ["180°", "270°", "360°", "90°"], answer: "C", order: 5 },
      { text: "Un polígono regular tiene:", options: ["Solo lados iguales", "Solo ángulos iguales", "Lados y ángulos iguales", "Forma circular"], answer: "C", order: 6 },
      { text: "Fórmula del área de un trapecio:", options: ["b·h", "(B+b)/2 · h", "B·b/2", "B+b+h"], answer: "B", order: 7 },
      { text: "El valor aproximado de π usado por Arquímedes fue:", options: ["3.14", "22/7", "3.1416", "3"], answer: "B", order: 8 },
      { text: "Perímetro de un cuadrado de lado 4:", options: ["8", "16", "4", "12"], answer: "B", order: 9 },
      { text: "¿Cómo mató un soldado a Arquímedes según la leyenda?", options: ["En batalla", "Interrumpiendo sus dibujos en arena", "Envenenado", "No murió"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "Halla el área de un triángulo de base 8cm y altura 6cm:", options: ["48cm²", "24cm²", "14cm²", "12cm²"], answer: "B", order: 1 },
      { text: "Si el radio de un círculo es 10cm, halla su área (considera π=3.14):", options: ["31.4cm²", "314cm²", "62.8cm²", "100cm²"], answer: "B", order: 2 },
      { text: "Un hexágono regular se compone de 6 triángulos:", options: ["Isósceles", "Equiláteros", "Escalenos", "Rectángulos"], answer: "B", order: 3 },
      { text: "Halla el área de un rombo cuyas diagonales miden 10 y 20:", options: ["200", "100", "50", "30"], answer: "B", order: 4 },
      { text: "¿Cuántas diagonales se pueden trazar desde un solo vértice en un octágono?", options: ["8", "5", "3", "7"], answer: "B", order: 5 },
      { text: "Área de un cuadrado cuyo perímetro es 20:", options: ["20", "400", "25", "100"], answer: "C", order: 6 },
      { text: "El método de Arquímedes para hallar áreas se llama:", options: ["Exhausción", "Deducción", "Inducción", "Planteo"], answer: "A", order: 7 },
      { text: "Suma de ángulos internos de un hexágono:", options: ["360°", "720°", "540°", "1080°"], answer: "B", order: 8 },
      { text: "Si el área de un círculo es 81π, su radio es:", options: ["9", "81", "18", "4.5"], answer: "A", order: 9 },
      { text: "Área de un paralelogramo de base 12 y altura 10:", options: ["60", "120", "22", "110"], answer: "B", order: 10 }
    ]
  },
  c4: {
    ex: [
      { text: "¿Quién es el Padre de la Trigonometría?", options: ["Arquímedes", "Hiparco de Nicea", "Pitágoras", "Thales"], answer: "B", order: 1 },
      { text: "El Seno de un ángulo es:", options: ["CO/CA", "CA/H", "CO/H", "H/CO"], answer: "C", order: 2 },
      { text: "El Coseno de un ángulo es:", options: ["CO/H", "CA/H", "H/CA", "CO/CA"], answer: "B", order: 3 },
      { text: "La Tangente de un ángulo es:", options: ["Sen/Cos", "Cos/Sen", "1/Sen", "Sen+Cos"], answer: "A", order: 4 },
      { text: "En un triángulo notable de 45°, ¿cuánto vale la Tangente?", options: ["0", "1", "√2", "0.5"], answer: "B", order: 5 },
      { text: "¿Qué significa el acrónimo SOH CAH TOA?", options: ["Un nombre griego", "Mnemotecnia para razones trig.", "Una fórmula de área", "Un teorema de círculos"], answer: "B", order: 6 },
      { text: "La inversa del Seno se llama:", options: ["Secante", "Cosecante", "Cotangente", "Seno inverso"], answer: "B", order: 7 },
      { text: "Hiparco construyó la primera tabla de:", options: ["Números", "Cuerdas", "Estrellas", "Logaritmos"], answer: "B", order: 8 },
      { text: "Si Sen θ = 3/5, entonces Cosecante θ vale:", options: ["5/3", "4/5", "3/4", "1"], answer: "A", order: 9 },
      { text: "La suma de Sen²θ + Cos²θ siempre es:", options: ["0", "1", "2", "Depende del ángulo"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "Halla Sen 30°:", options: ["1", "√2/2", "1/2", "√3/2"], answer: "C", order: 1 },
      { text: "En un triángulo rectángulo, si CO=3 y CA=4, ¿cuánto vale el Cos θ?", options: ["3/5", "4/5", "3/4", "5/4"], answer: "B", order: 2 },
      { text: "Halla Tan 45°:", options: ["√2", "1", "0", "0.5"], answer: "B", order: 3 },
      { text: "¿Cuál es el valor de Cos 60°?", options: ["1/2", "√3/2", "1", "0"], answer: "A", order: 4 },
      { text: "Si Tan θ = 1, ¿cuánto mide el ángulo θ?", options: ["30°", "60°", "45°", "90°"], answer: "C", order: 5 },
      { text: "La Secante es la inversa de:", options: ["Seno", "Coseno", "Tangente", "Cotangente"], answer: "B", order: 6 },
      { text: "En un triángulo rectángulo, Sec θ = 13/12. ¿Cuánto vale el Coseno?", options: ["12/13", "5/13", "5/12", "13/5"], answer: "A", order: 7 },
      { text: "Aproximadamente, ¿cuánto vale Sen 90°?", options: ["0", "1", "0.5", "Infinito"], answer: "B", order: 8 },
      { text: "Si CO=7 y H=25, halla Sen θ:", options: ["7/25", "24/25", "25/7", "7/24"], answer: "A", order: 9 },
      { text: "La Trigonometría estudia la relación entre:", options: ["Lados y volúmenes", "Ángulos y lados", "Áreas y perímetros", "Números y letras"], answer: "B", order: 10 }
    ]
  },
  c5: {
    ex: [
      { text: "Repaso: La suma de ángulos de un triángulo es...", options: ["180°", "360°", "90°", "270°"], answer: "A", order: 1 },
      { text: "Si un cateto es 5 y el otro 12, la hipotenusa es:", options: ["13", "17", "20", "15"], answer: "A", order: 2 },
      { text: "Área de un círculo de radio 1:", options: ["2π", "π", "1", "π²"], answer: "B", order: 3 },
      { text: "¿Quién midió la circunferencia de la Tierra con palos y sombras?", options: ["Arquímedes", "Eratóstenes", "Euclides", "Thales"], answer: "B", order: 4 },
      { text: "Tan 30° multiplicado por Tan 60° es igual a:", options: ["1", "3", "√3", "0"], answer: "A", order: 5 },
      { text: "En el triángulo 3-4-5, el ángulo mayor es de:", options: ["37°", "53°", "90°", "60°"], answer: "C", order: 6 },
      { text: "Perímetro de un círculo (longitud):", options: ["π·r²", "2π·r", "π·d²", "2r"], answer: "B", order: 7 },
      { text: "¿Qué autor dijo 'Dadme un punto de apoyo y moveré el mundo'?", options: ["Pitágoras", "Arquímedes", "Euclides", "Thales"], answer: "B", order: 8 },
      { text: "Un hectágono tiene:", options: ["10 lados", "100 lados", "7 lados", "12 lados"], answer: "B", order: 9 },
      { text: "Sen 0° es igual a:", options: ["1", "0", "Infinito", "0.5"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "Desafío Final: Halla el área de un triángulo equilátero de lado 10:", options: ["50", "25√3", "100", "50√3"], answer: "B", order: 1 },
      { text: "Si Tan θ = 8/15, halla Sen θ:", options: ["8/17", "15/17", "17/8", "8/15"], answer: "A", order: 2 },
      { text: "Suma de ángulos internos de un decágono (10 lados):", options: ["1800°", "1440°", "1080°", "360°"], answer: "B", order: 3 },
      { text: "Halla la diagonal de un rectángulo de 12 por 5:", options: ["13", "17", "60", "25"], answer: "A", order: 4 },
      { text: "¿Qué matemático demostró que π no es racional?", options: ["Arquímedes", "Lambert", "Euclides", "Pitágoras"], answer: "B", order: 5 },
      { text: "Calcula: Sen²45° + Cos²45°", options: ["√2", "2", "1", "0.5"], answer: "C", order: 6 },
      { text: "Si un polígono tiene 20 lados, se llama:", options: ["Dodecágono", "Icoságono", "Pentadecágono", "Hexágono"], answer: "B", order: 7 },
      { text: "Halla el área de un cuadrado cuya diagonal mide √2:", options: ["2", "1", "4", "√2"], answer: "B", order: 8 },
      { text: "¿Cuál es el valor de Sen 45°?", options: ["1", "√2/2", "1/2", "√3/2"], answer: "B", order: 9 },
      { text: "¡Felicidades! Has completado el nivel Master de Geometría. ¿Qué sigue?", options: ["Física", "Química", "Estadística y Probabilidad (W4)", "Fin del curso"], answer: "C", order: 10 }
    ]
  }
};

async function updateLesson(client, week, order, theory, title, questionsObj) {
    const lessonRes = await client.query(`
      SELECT l.id FROM lessons l JOIN courses c ON c.id = l.course_id 
      WHERE c.name = 'Matemática' AND l.week = $1 AND l.order_index = $2 LIMIT 1
    `, [week, order]);

    if (lessonRes.rows.length === 0) {
      console.error(`❌ No se encontró la lección: W${week}C${order}`);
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
    console.log(`✅ W${week}C${order} Enriquecida.`);
}

async function populate() {
  const client = await pool.connect();
  try {
    console.log('🚀 Iniciando Mega-Carga Semana 3 Master (Geometría y Trig)...');
    
    await updateLesson(client, 3, 1, THEORIES.c1, 'Clase 1: Ángulos, Triángulos y los Postulados de Euclides', QUESTIONS.c1);
    await updateLesson(client, 3, 2, THEORIES.c2, 'Clase 2: El Teorema de Pitágoras y el Misterio de los Números', QUESTIONS.c2);
    await updateLesson(client, 3, 3, THEORIES.c3, 'Clase 3: Polígonos, Áreas y el Método de Arquímedes', QUESTIONS.c3);
    await updateLesson(client, 3, 4, THEORIES.c4, 'Clase 4: Introducción a la Trigonometría y el Legado de Hiparco', QUESTIONS.c4);
    await updateLesson(client, 3, 5, THEORIES.c5, 'Clase 5: Repaso Maestro de Geometría y Desafíos Espaciales', QUESTIONS.c5);

    console.log('✅ SEMANA 3 COMPLETADA AL 100%!');
  } catch (err) {
    console.error('❌ Error:', err.message);
  } finally {
    client.release();
    await pool.end();
  }
}

populate();
