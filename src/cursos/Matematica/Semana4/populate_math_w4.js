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
    <div style="font-family: 'Inter', sans-serif; color: #1e293b; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #0284c7; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 3px solid #bae6fd; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 10px;">
            <span style="font-size: 2.5rem;">📊</span> Clase 1: El Arte de Recolectar Datos
        </h2>
        <p style="font-size: 1.15rem; margin-bottom: 2rem; color: #334155;">
            La <strong>Estadística</strong> es la ciencia que nos permite tomar decisiones informadas en un mundo lleno de incertidumbre. Desde predecir el ganador de una elección hasta entender el comportamiento de un virus, la estadística es la herramienta fundamental de la ciencia moderna.
        </p>

        <div style="background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%); border-radius: 20px; padding: 2.5rem; margin-bottom: 3rem; box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.05);">
            <h3 style="color: #0369a1; margin-top: 0; font-size: 1.6rem; margin-bottom: 1.5rem;">Conceptos Fundamentales</h3>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem;">
                <div>
                    <h4 style="color: #0c4a6e; margin-bottom: 0.5rem;">👥 Población</h4>
                    <p>Es el conjunto <strong>total</strong> de individuos, objetos o eventos que tienen una característica común que nos interesa estudiar. <br><small>Ejemplo: Todos los estudiantes de secundaria del Perú.</small></p>
                </div>
                <div>
                    <h4 style="color: #0c4a6e; margin-bottom: 0.5rem;">🔍 Muestra</h4>
                    <p>Es un <strong>subconjunto</strong> representativo de la población. Se usa cuando la población es demasiado grande para ser estudiada por completo. <br><small>Ejemplo: 500 estudiantes seleccionados de diversas regiones.</small></p>
                </div>
            </div>
        </div>

        <h3 style="color: #0f172a; font-size: 1.7rem; margin-top: 3rem; margin-bottom: 1.5rem;">La Naturaleza del Dato: Tipos de Variables</h3>
        <p>No todos los datos son iguales. Dependiendo de lo que estemos midiendo, las variables se clasifican en:</p>

        <div style="display: flex; flex-direction: column; gap: 1.5rem;">
            <div style="padding: 1.5rem; border-left: 6px solid #0ea5e9; background: white; border-radius: 8px; box-shadow: 0 4px 6px rgba(0,0,0,0.05);">
                <strong style="font-size: 1.2rem; color: #0ea5e9;">1. Variables Cualitativas (Atributos)</strong>
                <p style="margin-top: 0.5rem;">Expresan cualidades o categorías no numéricas.</p>
                <ul style="margin-top: 0.5rem; color: #475569;">
                    <li><strong>Nominal:</strong> Sin orden jerárquico (Ej: Color de ojos, profesión).</li>
                    <li><strong>Ordinal:</strong> Existe un orden o jerarquía (Ej: Grado de instrucción, medallas olímpicas).</li>
                </ul>
            </div>

            <div style="padding: 1.5rem; border-left: 6px solid #f97316; background: white; border-radius: 8px; box-shadow: 0 4px 6px rgba(0,0,0,0.05);">
                <strong style="font-size: 1.2rem; color: #f97316;">2. Variables Cuantitativas (Números)</strong>
                <p style="margin-top: 0.5rem;">Se expresan mediante cantidades numéricas.</p>
                <ul style="margin-top: 0.5rem; color: #475569;">
                    <li><strong>Discreta:</strong> Valores enteros, contables (Ej: Número de hijos, cantidad de autos).</li>
                    <li><strong>Continua:</strong> Puede tomar cualquier valor en un rango (Ej: Estatura, peso, tiempo).</li>
                </ul>
            </div>
        </div>

        <div style="margin-top: 3rem; padding: 2rem; background: #1e293b; color: white; border-radius: 12px;">
            <h4 style="margin-top: 0; color: #38bdf8;">Ejemplo Resuelto: El Censo Escolar</h4>
            <p>Se realiza una encuesta a 100 estudiantes de un colegio de 2000 alumnos para saber su deporte favorito y su edad.</p>
            <ul style="color: #cbd5e1;">
                <li><strong>Población:</strong> Los 2000 alumnos del colegio.</li>
                <li><strong>Muestra:</strong> Los 100 estudiantes encuestados.</li>
                <li><strong>Variable "Deporte":</strong> Cualitativa nominal.</li>
                <li><strong>Variable "Edad":</strong> Cuantitativa discreta.</li>
            </ul>
        </div>
    </div>
  `,
  c2: `
    <div style="font-family: 'Inter', sans-serif; color: #1e293b; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #8b5cf6; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 3px solid #ddd6fe; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 10px;">
            <span style="font-size: 2.5rem;">🎯</span> Clase 2: En Busca del Centro
        </h2>
        <p style="font-size: 1.15rem; margin-bottom: 2rem;">
            Cuando tenemos una gran cantidad de datos, necesitamos un solo valor que represente a todo el conjunto. Aquí es donde entran las <strong>Medidas de Tendencia Central</strong>.
        </p>

        <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; margin-bottom: 3rem;">
            <div style="background: white; border: 2px solid #8b5cf6; padding: 1.5rem; border-radius: 16px; text-align: center;">
                <h3 style="color: #8b5cf6; margin-top: 0;">Media (x̄)</h3>
                <p style="font-size: 0.9rem;">Es el promedio aritmético. La suma de todos los datos dividida entre el total.</p>
                <div style="font-weight: bold; background: #f5f3ff; padding: 0.5rem; border-radius: 8px;">Σx / n</div>
            </div>
            <div style="background: white; border: 2px solid #ec4899; padding: 1.5rem; border-radius: 16px; text-align: center;">
                <h3 style="color: #ec4899; margin-top: 0;">Mediana (Me)</h3>
                <p style="font-size: 0.9rem;">Es el valor central cuando los datos están ordenados de menor a mayor.</p>
                <div style="font-weight: bold; background: #fdf2f8; padding: 0.5rem; border-radius: 8px;">Centro del Orden</div>
            </div>
            <div style="background: white; border: 2px solid #f59e0b; padding: 1.5rem; border-radius: 16px; text-align: center;">
                <h3 style="color: #f59e0b; margin-top: 0;">Moda (Mo)</h3>
                <p style="font-size: 0.9rem;">Es el valor que más se repite en el conjunto de datos.</p>
                <div style="font-weight: bold; background: #fffbeb; padding: 0.5rem; border-radius: 8px;">Mayor Frecuencia</div>
            </div>
        </div>

        <h3 style="color: #1e1b4b; font-size: 1.6rem;">¿Cómo se calculan? Caso Práctico</h3>
        <p>Notas de un estudiante: 12, 15, 12, 18, 20</p>
        
        <div style="background: #f8fafc; border-radius: 12px; padding: 2rem; border: 1px dashed #cbd5e1;">
            <ol>
                <li style="margin-bottom: 1rem;">
                    <strong>Media:</strong> (12 + 15 + 12 + 18 + 20) / 5 = 77 / 5 = <strong style="color: #8b5cf6;">15.4</strong>
                </li>
                <li style="margin-bottom: 1rem;">
                    <strong>Mediana:</strong> Ordenamos: 12, 12, <span style="background: yellow;">15</span>, 18, 20. El centro es <strong style="color: #ec4899;">15</strong>.
                </li>
                <li style="margin-bottom: 1rem;">
                    <strong>Moda:</strong> El 12 se repite dos veces. La moda es <strong style="color: #f59e0b;">12</strong>.
                </li>
            </ol>
        </div>

        <div style="margin-top: 2rem; padding: 1.5rem; background: #eff6ff; border-left: 5px solid #3b82f6; border-radius: 4px;">
            <p style="margin: 0;"><strong>⚠️ Dato importante:</strong> La media es muy sensible a valores extremos (outliers). Si un estudiante tiene notas 15, 16, 15 y un 05, la media bajará drásticamente, pero la mediana seguirá siendo 15.</p>
        </div>
    </div>
  `,
  c3: `
    <div style="font-family: 'Inter', sans-serif; color: #1e293b; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #059669; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 3px solid #a7f3d0; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 10px;">
            <span style="font-size: 2.5rem;">📈</span> Clase 3: Visualizando la Información
        </h2>
        <p style="font-size: 1.15rem; margin-bottom: 2rem;">
            Una lista de números es difícil de leer. Por ello, usamos <strong>Tablas de Frecuencia</strong> y <strong>Gráficos</strong> para transformar datos brutos en inteligencia visual.
        </p>

        <h3 style="color: #064e3b; margin-top: 2rem;">1. La Tabla de Frecuencias</h3>
        <table style="width: 100%; border-collapse: collapse; margin-top: 1rem; background: white; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 6px rgba(0,0,0,0.05);">
            <thead style="background: #059669; color: white;">
                <tr>
                    <th style="padding: 1rem; border: 1px solid #10b981;">Dato (x)</th>
                    <th style="padding: 1rem; border: 1px solid #10b981;">Frec. Absoluta (fᵢ)</th>
                    <th style="padding: 1rem; border: 1px solid #10b981;">Frec. Relativa (hᵢ)</th>
                    <th style="padding: 1rem; border: 1px solid #10b981;">Frec. Porcentual (%)</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td style="padding: 1rem; border: 1px solid #e5e7eb; text-align: center;">Perro</td>
                    <td style="padding: 1rem; border: 1px solid #e5e7eb; text-align: center;">15</td>
                    <td style="padding: 1rem; border: 1px solid #e5e7eb; text-align: center;">0.50</td>
                    <td style="padding: 1rem; border: 1px solid #e5e7eb; text-align: center;">50%</td>
                </tr>
                <tr>
                    <td style="padding: 1rem; border: 1px solid #e5e7eb; text-align: center;">Gato</td>
                    <td style="padding: 1rem; border: 1px solid #e5e7eb; text-align: center;">10</td>
                    <td style="padding: 1rem; border: 1px solid #e5e7eb; text-align: center;">0.33</td>
                    <td style="padding: 1rem; border: 1px solid #e5e7eb; text-align: center;">33%</td>
                </tr>
                <tr style="background: #f0fdf4; font-weight: bold;">
                    <td style="padding: 1rem; border: 1px solid #e5e7eb; text-align: center;">TOTAL</td>
                    <td style="padding: 1rem; border: 1px solid #e5e7eb; text-align: center;">30</td>
                    <td style="padding: 1rem; border: 1px solid #e5e7eb; text-align: center;">1.00</td>
                    <td style="padding: 1rem; border: 1px solid #e5e7eb; text-align: center;">100%</td>
                </tr>
            </tbody>
        </table>

        <div style="margin-top: 3rem; display: grid; grid-template-columns: 1fr 1fr; gap: 2rem;">
            <div style="background: #f8fafc; padding: 1.5rem; border-radius: 12px; border-top: 4px solid #3b82f6;">
                <h4 style="color: #1e3a8a; margin-top: 0;">📊 Gráfico de Barras</h4>
                <p style="font-size: 0.9rem;">Ideal para variables cualitativas o cuantitativas discretas. Las barras deben estar separadas.</p>
            </div>
            <div style="background: #f8fafc; padding: 1.5rem; border-radius: 12px; border-top: 4px solid #10b981;">
                <h4 style="color: #065f46; margin-top: 0;">🥧 Gráfico de Sectores</h4>
                <p style="font-size: 0.9rem;">Excelente para mostrar proporciones o partes de un todo. El círculo total representa el 100%.</p>
            </div>
        </div>

        <div style="margin-top: 2rem; padding: 2rem; background: #1e293b; color: white; border-radius: 12px; text-align: center;">
            <h4 style="margin: 0; color: #10b981;">💡 Pro-Tip de Diseño</h4>
            <p style="margin-top: 0.5rem;">Un histograma es similar a un gráfico de barras, pero las barras están pegadas porque los datos son continuos (rangos).</p>
        </div>
    </div>
  `,
  c4: `
    <div style="font-family: 'Inter', sans-serif; color: #1e293b; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #f43f5e; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 3px solid #fecdd3; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 10px;">
            <span style="font-size: 2.5rem;">🎲</span> Clase 4: Introducción al Azar
        </h2>
        <p style="font-size: 1.15rem; margin-bottom: 2rem;">
            La <strong>Probabilidad</strong> es la medida de la certeza de que ocurra un evento. Nos permite calcular qué tan posible es que algo suceda en situaciones de incertidumbre.
        </p>

        <div style="background: #fff1f2; border: 1px solid #fecdd3; border-radius: 20px; padding: 2.5rem; margin-bottom: 3rem;">
            <h3 style="color: #9f1239; margin-top: 0; font-size: 1.5rem;">Conceptos Clave del Azar</h3>
            <ul style="list-style: none; padding-left: 0;">
                <li style="margin-bottom: 1.5rem; display: flex; gap: 1rem;">
                    <span style="background: #f43f5e; color: white; padding: 0.2rem 0.8rem; border-radius: 50%; font-weight: bold; height: fit-content;">1</span>
                    <div>
                        <strong>Experimento Aleatorio:</strong> Aquel cuyo resultado no se puede predecir con exactitud. <br><small>Ej: Lanzar un dado, jugar la lotería.</small>
                    </div>
                </li>
                <li style="margin-bottom: 1.5rem; display: flex; gap: 1rem;">
                    <span style="background: #f43f5e; color: white; padding: 0.2rem 0.8rem; border-radius: 50%; font-weight: bold; height: fit-content;">2</span>
                    <div>
                        <strong>Espacio Muestral (S):</strong> El conjunto de TODOS los resultados posibles. <br><small>Ej: Dado S = {1, 2, 3, 4, 5, 6}.</small>
                    </div>
                </li>
                <li style="display: flex; gap: 1rem;">
                    <span style="background: #f43f5e; color: white; padding: 0.2rem 0.8rem; border-radius: 50%; font-weight: bold; height: fit-content;">3</span>
                    <div>
                        <strong>Suceso o Evento (A):</strong> Cualquier subconjunto del espacio muestral. <br><small>Ej: "Que salga un número par" A = {2, 4, 6}.</small>
                    </div>
                </li>
            </ul>
        </div>

        <h3 style="color: #1e1b4b; font-size: 1.6rem;">Escala de Probabilidad</h3>
        <div style="height: 40px; background: linear-gradient(to right, #ef4444, #eab308, #22c55e); border-radius: 20px; margin: 2rem 0; position: relative;">
            <span style="position: absolute; left: 0; top: 45px; font-weight: bold;">Imposible (0)</span>
            <span style="position: absolute; left: 45%; top: 45px; font-weight: bold;">Equiprobable (0.5)</span>
            <span style="position: absolute; right: 0; top: 45px; font-weight: bold;">Seguro (1)</span>
        </div>
        
        <p style="margin-top: 3rem;">
            La probabilidad siempre es un número entre <strong>0 y 1</strong> (o entre 0% y 100%). Si te sale algo fuera de ese rango, ¡revisa tus cálculos!
        </p>
    </div>
  `,
  c5: `
    <div style="font-family: 'Inter', sans-serif; color: #1e293b; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #1e293b; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 3px solid #e2e8f0; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 10px;">
            <span style="font-size: 2.5rem;">⚖️</span> Clase 5: La Regla de Laplace
        </h2>
        <p style="font-size: 1.15rem; margin-bottom: 2rem;">
            Llegamos a la fórmula maestra de la probabilidad clásica. Pierre-Simon Laplace formalizó cómo calcular la probabilidad de un evento en situaciones donde todos los resultados son igualmente posibles.
        </p>

        <div style="background: white; border: 4px solid #1e293b; border-radius: 12px; padding: 2rem; text-align: center; margin-bottom: 3rem; box-shadow: 10px 10px 0px #e2e8f0;">
            <h3 style="margin-top: 0; color: #1e293b;">Regla de Laplace</h3>
            <div style="font-size: 2rem; font-weight: 800; color: #2563eb; margin: 1.5rem 0;">
                P(A) = <span style="border-bottom: 3px solid #2563eb;">Casos Favorables</span><br>
                <small style="font-size: 1rem; color: #64748b;">Casos Potenciales (Totales)</small>
            </div>
        </div>

        <h3 style="color: #1e1b4b; font-size: 1.6rem;">Ejemplo de Aplicación Real</h3>
        <p>En una urna hay 3 bolas rojas, 2 azules y 5 verdes. ¿Cuál es la probabilidad de sacar una bola azul sin ver?</p>
        
        <div style="background: #f8fafc; border-radius: 12px; padding: 2rem; border-left: 6px solid #2563eb;">
            <ul style="list-style: none; padding-left: 0;">
                <li>✅ <strong>Casos Totales:</strong> 3 + 2 + 5 = 10 bolas.</li>
                <li>🎯 <strong>Casos Favorables:</strong> 2 bolas azules.</li>
                <li>🧮 <strong>Cálculo:</strong> P(Azul) = 2/10 = 0.20 = <strong style="color: #2563eb;">20%</strong></li>
            </ul>
        </div>

        <h3 style="color: #1e1b4b; font-size: 1.6rem; margin-top: 3rem;">¿Para qué sirve esto en la vida real?</h3>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem;">
            <div style="background: white; padding: 1.5rem; border-radius: 12px; box-shadow: 0 4px 6px rgba(0,0,0,0.05);">
                <strong>🚑 Medicina:</strong> Calcular la probabilidad de éxito de un tratamiento o cirugía.
            </div>
            <div style="background: white; padding: 1.5rem; border-radius: 12px; box-shadow: 0 4px 6px rgba(0,0,0,0.05);">
                <strong>🏦 Seguros:</strong> Determinar el costo de una póliza según el riesgo de accidentes.
            </div>
            <div style="background: white; padding: 1.5rem; border-radius: 12px; box-shadow: 0 4px 6px rgba(0,0,0,0.05);">
                <strong>☁️ Clima:</strong> Modelos matemáticos que predicen lluvias o tormentas.
            </div>
            <div style="background: white; padding: 1.5rem; border-radius: 12px; box-shadow: 0 4px 6px rgba(0,0,0,0.05);">
                <strong>🎮 Videojuegos:</strong> La probabilidad de obtener un objeto raro (drop rate).
            </div>
        </div>
    </div>
  `
};

const QUESTIONS = {
  c1: {
    ex: [
      { text: "¿Cuál es la definición de 'Población' en estadística?", options: ["Un grupo de 10 personas", "El conjunto total de individuos a estudiar", "Solo una parte de un grupo", "El resultado final de una encuesta"], answer: "B", order: 1 },
      { text: "¿A qué variable pertenece el 'Color favorito'?", options: ["Cuantitativa Discreta", "Cuantitativa Continua", "Cualitativa Nominal", "Cualitativa Ordinal"], answer: "C", order: 2 },
      { text: "Si encuestamos a 50 personas de una ciudad de 100,000, los 50 son:", options: ["La población", "La muestra", "La variable", "El parámetro"], answer: "B", order: 3 },
      { text: "El número de hermanos de un estudiante es una variable:", options: ["Cualitativa", "Cuantitativa Continua", "Cuantitativa Discreta", "Nominal"], answer: "C", order: 4 },
      { text: "¿Qué variable tiene un orden jerárquico?", options: ["Cualitativa Nominal", "Cualitativa Ordinal", "Cuantitativa Discreta", "Ninguna"], answer: "B", order: 5 },
      { text: "El peso y la estatura son ejemplos de variables:", options: ["Cualitativas", "Cuantitativas Continuas", "Cuantitativas Discretas", "Ordinales"], answer: "B", order: 6 },
      { text: "Un censo nacional estudia a:", options: ["Una muestra pequeña", "Toda la población", "Solo a los adultos", "Solo a las ciudades"], answer: "B", order: 7 },
      { text: "¿Cuál de estos es un dato cualitativo?", options: ["Edad", "Sueldo", "Grado de satisfacción", "Número de hijos"], answer: "C", order: 8 },
      { text: "La muestra debe ser 'representativa', esto significa que:", options: ["Debe ser muy pequeña", "Debe reflejar las características de la población", "Debe ser de un solo tipo", "No importa a quién se elija"], answer: "B", order: 9 },
      { text: "El distrito donde vives es una variable:", options: ["Cuantitativa", "Cualitativa Ordinal", "Cualitativa Nominal", "Continua"], answer: "C", order: 10 }
    ],
    exam: [
      { text: "Clasifica: Medalla de (Oro, Plata, Bronce)", options: ["Cuantitativa Discreta", "Cualitativa Nominal", "Cualitativa Ordinal", "Cuantitativa Continua"], answer: "C", order: 1 },
      { text: "Se desea saber el precio de la leche en el Perú. Se visitan 10 mercados de Lima. La muestra es:", options: ["Todo el Perú", "Los 10 mercados visitados", "Lima", "Los vendedores"], answer: "B", order: 2 },
      { text: "¿Qué variable puede tomar valores con decimales (infinitos puntos en la recta)?", options: ["Discreta", "Nominal", "Continua", "Ordinal"], answer: "C", order: 3 },
      { text: "¿Cuál es el objetivo principal de la estadística descriptiva?", options: ["Adivinar el futuro", "Organizar y resumir datos", "Manipular resultados", "Ignorar las muestras"], answer: "B", order: 4 },
      { text: "El estado civil (Soltero, Casado, Divorciado) es:", options: ["Cualitativa Nominal", "Cualitativa Ordinal", "Cuantitativa", "Continua"], answer: "A", order: 5 },
      { text: "¿Por qué usamos muestras en lugar de poblaciones completas?", options: ["Porque es más divertido", "Por ahorro de tiempo y dinero", "Porque los datos son falsos", "No se deben usar muestras"], answer: "B", order: 6 },
      { text: "La cantidad de páginas de un libro es variable:", options: ["Cualitativa", "Cuantitativa Discreta", "Cuantitativa Continua", "Ordinal"], answer: "B", order: 7 },
      { text: "Si estudio el rendimiento de los deportistas olímpicos, la población es:", options: ["Solo los ganadores de oro", "Todos los deportistas olímpicos", "Solo los peruanos", "Los espectadores"], answer: "B", order: 8 },
      { text: "¿Cuál de estas NO es una variable estadística?", options: ["Estatura", "Nombre propio", "Gusto musical", "La justicia divina"], answer: "D", order: 9 },
      { text: "El nivel socioeconómico (Bajo, Medio, Alto) es:", options: ["Nominal", "Ordinal", "Discreta", "Continua"], answer: "B", order: 10 }
    ]
  },
  c2: {
    ex: [
      { text: "¿Cómo se llama el promedio aritmético?", options: ["Moda", "Mediana", "Media", "Rango"], answer: "C", order: 1 },
      { text: "¿Qué medida representa el valor que más se repite?", options: ["Media", "Mediana", "Moda", "Desviación"], answer: "C", order: 2 },
      { text: "Para hallar la mediana, los datos deben estar:", options: ["Sumados", "Ordenados", "Multiplicados", "En una tabla circular"], answer: "B", order: 3 },
      { text: "Halla la media de: 10, 20, 30", options: ["20", "30", "60", "15"], answer: "A", order: 4 },
      { text: "Halla la moda de: 5, 8, 5, 2, 5, 8", options: ["8", "2", "5", "No tiene"], answer: "C", order: 5 },
      { text: "Si los datos son 2, 4, 6, 8, ¿cuál es la mediana?", options: ["4", "5", "6", "8"], answer: "B", order: 6 },
      { text: "Un conjunto de datos con dos modas se llama:", options: ["Unimodal", "Bimodal", "Multimodal", "Sin moda"], answer: "B", order: 7 },
      { text: "La media de 5, 5, 5, 5 es:", options: ["20", "10", "5", "0"], answer: "C", order: 8 },
      { text: "¿Qué medida es más afectada por un valor extremadamente alto?", options: ["Moda", "Mediana", "Media", "Ninguna"], answer: "C", order: 9 },
      { text: "Si el total es 200 y la suma de datos es 1000, la media es:", options: ["5", "10", "50", "0.2"], answer: "A", order: 10 }
    ],
    exam: [
      { text: "Halla la mediana de: 1, 3, 3, 6, 7, 8, 9", options: ["3", "6", "7", "5"], answer: "B", order: 1 },
      { text: "En un examen: 5 alumnos sacaron 10 y 1 alumno saco 20. La moda es:", options: ["20", "15", "10", "5"], answer: "C", order: 2 },
      { text: "La suma de 10 datos es 150. ¿Cuánto vale la media?", options: ["150", "15", "10", "5"], answer: "B", order: 3 },
      { text: "Si un conjunto no tiene valores repetidos, la moda es:", options: ["Cero", "El primer valor", "No existe moda", "La media"], answer: "C", order: 4 },
      { text: "Edades: 12, 14, 12, 15, 12, 14, 15. La moda es:", options: ["12", "14", "15", "No hay"], answer: "A", order: 5 },
      { text: "Halla la media de las notas: 11, 13, 15, 17", options: ["14", "13", "15", "11"], answer: "A", order: 6 },
      { text: "La mediana de: 10, 100, 1000 es:", options: ["10", "100", "1000", "550"], answer: "B", order: 7 },
      { text: "¿Cuál medida de tendencia central usarías para saber la talla de zapatos más vendida?", options: ["Media", "Mediana", "Moda", "Rango"], answer: "C", order: 8 },
      { text: "Si agregamos un valor muy pequeño a un conjunto, la media:", options: ["Sube", "Baja", "No cambia", "Desaparece"], answer: "B", order: 9 },
      { text: "Mediana de: 8, 2, 5, 10, 1. (Ojo, ordena)", options: ["5", "8", "2", "3.5"], answer: "A", order: 10 }
    ]
  },
  c3: {
    ex: [
      { text: "¿Qué frecuencia indica cuántas veces se repite un dato?", options: ["Relativa", "Absoluta", "Porcentual", "Acumulada"], answer: "B", order: 1 },
      { text: "La suma de todas las frecuencias relativas debe ser siempre:", options: ["100", "1.00", "0", "El total de datos"], answer: "B", order: 2 },
      { text: "¿Cómo se obtiene la frecuencia porcentual?", options: ["Dividiendo por 100", "Multiplicando la f. relativa por 100", "Sumando los datos", "Restando la absoluta"], answer: "B", order: 3 },
      { text: "¿Qué gráfico usa barras pegadas una a la otra?", options: ["Barras", "Sectores", "Histograma", "Pictograma"], answer: "C", order: 4 },
      { text: "En un gráfico circular, el 25% representa un ángulo de:", options: ["25°", "90°", "180°", "45°"], answer: "B", order: 5 },
      { text: "Si N=40 y fᵢ=10, ¿cuál es la frecuencia relativa?", options: ["0.40", "0.25", "10", "0.10"], answer: "B", order: 6 },
      { text: "La frecuencia acumulada del último dato es igual a:", options: ["1", "El total de datos (N)", "Cero", "La frecuencia relativa"], answer: "B", order: 7 },
      { text: "¿Qué gráfico es mejor para comparar categorías cualitativas?", options: ["Histograma", "Gráfico de Barras", "Gráfico de Dispersión", "Ojiva"], answer: "B", order: 8 },
      { text: "Un pictograma usa:", options: ["Puntos", "Dibujos o figuras", "Solo números", "Bloques de cemento"], answer: "B", order: 9 },
      { text: "La frecuencia relativa se calcula como:", options: ["fᵢ / N", "fᵢ * N", "fᵢ + N", "N / fᵢ"], answer: "A", order: 10 }
    ],
    exam: [
      { text: "Si 20 personas prefieren fútbol de un total de 80, ¿qué porcentaje es?", options: ["20%", "40%", "25%", "80%"], answer: "C", order: 1 },
      { text: "En un gráfico de sectores, el ángulo total es de:", options: ["100°", "360°", "180°", "400°"], answer: "B", order: 2 },
      { text: "¿Para qué sirve la frecuencia acumulada?", options: ["Para saber cuántos datos hay hasta cierto valor", "Para multiplicar los datos", "Para ver el porcentaje final", "No sirve para nada"], answer: "A", order: 3 },
      { text: "Si la frecuencia relativa es 0.12, el porcentaje es:", options: ["1.2%", "12%", "0.12%", "120%"], answer: "B", order: 4 },
      { text: "Un histograma se usa principalmente para variables:", options: ["Nominales", "Continuas", "Discretas", "Cualitativas"], answer: "B", order: 5 },
      { text: "Si N=100 y f₁=30, f₂=20, ¿cuál es la frecuencia acumulada F₂?", options: ["30", "20", "50", "100"], answer: "C", order: 6 },
      { text: "¿Qué eje representa las frecuencias en un gráfico de barras?", options: ["Eje X (Horizontal)", "Eje Y (Vertical)", "Eje Z", "Cualquiera"], answer: "B", order: 7 },
      { text: "La suma de las frecuencias absolutas es igual a:", options: ["1", "N (Total de datos)", "100", "La media"], answer: "B", order: 8 },
      { text: "Variable 'Deporte favorito', ¿qué gráfico es menos apropiado?", options: ["Barras", "Sectores", "Histograma", "Pictograma"], answer: "C", order: 9 },
      { text: "Si un ángulo en el gráfico circular mide 180°, equivale al:", options: ["100%", "50%", "25%", "18%"], answer: "B", order: 10 }
    ]
  },
  c4: {
    ex: [
      { text: "¿Qué es un experimento aleatorio?", options: ["Resultado predecible", "Resultado al azar", "Un experimento de química", "Algo que nunca cambia"], answer: "B", order: 1 },
      { text: "El conjunto de todos los resultados posibles se llama:", options: ["Evento", "Muestra", "Espacio Muestral", "Universo"], answer: "C", order: 2 },
      { text: "Al lanzar una moneda, el espacio muestral es:", options: ["{Cara}", "{Sello}", "{Cara, Sello}", "{1, 2}"], answer: "C", order: 3 },
      { text: "¿Cuál es un suceso imposible al lanzar un dado normal?", options: ["Que salga 1", "Que salga 6", "Que salga 7", "Que salga par"], answer: "C", order: 4 },
      { text: "Un suceso seguro tiene probabilidad:", options: ["0", "0.5", "1", "100"], answer: "C", order: 5 },
      { text: "Al lanzar un dado, ¿cuántos elementos hay en S?", options: ["2", "6", "12", "1"], answer: "B", order: 6 },
      { text: "¿Qué es un suceso elemental?", options: ["El que tiene muchos resultados", "El que tiene un solo resultado posible", "El que no puede ocurrir", "El espacio muestral"], answer: "B", order: 7 },
      { text: "La probabilidad de un suceso imposible es:", options: ["1", "0", "0.5", "-1"], answer: "B", order: 8 },
      { text: "Si S = {A, B, C}, un evento puede ser:", options: ["{A, B}", "{D}", "{1, 2}", "Cualquier cosa"], answer: "A", order: 9 },
      { text: "¿En qué rango se encuentra siempre una probabilidad?", options: ["0 a 100", "0 a 1", "-1 a 1", "Cualquier número"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "Experimento: Lanzar dos monedas. ¿Cuántos resultados hay en S?", options: ["2", "4", "8", "6"], answer: "B", order: 1 }, // CC, CS, SC, SS
      { text: "Un suceso equiprobable tiene probabilidad:", options: ["0", "1", "0.5", "0.25"], answer: "C", order: 2 },
      { text: "¿Cuál de estos es un experimento aleatorio?", options: ["Calentar agua a 100°C", "Lanzar un penalti", "Soltar una piedra al vacío", "Sumar 2+2"], answer: "B", order: 3 },
      { text: "Al lanzar un dado, el evento 'sale múltiplo de 3' es:", options: ["{3}", "{6}", "{3, 6}", "{1, 3, 6}"], answer: "C", order: 4 },
      { text: "Si P(A) = 0.8, el suceso es:", options: ["Imposible", "Poco probable", "Muy probable", "Seguro"], answer: "C", order: 5 },
      { text: "El espacio muestral de lanzar un dado y una moneda tiene:", options: ["8 elementos", "12 elementos", "36 elementos", "7 elementos"], answer: "B", order: 6 },
      { text: "Si un evento tiene probabilidad 0, se llama:", options: ["Seguro", "Improbable", "Imposible", "Nulo"], answer: "C", order: 7 },
      { text: "¿Cuál es el suceso seguro al lanzar un dado?", options: ["Que salga 6", "Que salga un número menor a 7", "Que salga un número impar", "Que salga 1"], answer: "B", order: 8 },
      { text: "Si lanzamos una moneda 3 veces, ¿cuántos resultados posibles hay?", options: ["3", "6", "8", "9"], answer: "C", order: 9 }, // 2^3
      { text: "P(A) + P(No A) es igual a:", options: ["0", "0.5", "1", "Depende de A"], answer: "C", order: 10 }
    ]
  },
  c5: {
    ex: [
      { text: "Fórmula de la Regla de Laplace:", options: ["Favorables + Totales", "Favorables / Totales", "Totales / Favorables", "Favorables * Totales"], answer: "B", order: 1 },
      { text: "Probabilidad de sacar 'Cara' al lanzar una moneda:", options: ["1/2", "1/4", "1", "0"], answer: "A", order: 2 },
      { text: "Al lanzar un dado, probabilidad de que salga el número 5:", options: ["5/6", "1/6", "1/5", "1/2"], answer: "B", order: 3 },
      { text: "En una bolsa con 10 bolas rojas, probabilidad de sacar una azul:", options: ["1", "0.5", "0", "0.1"], answer: "C", order: 4 },
      { text: "Probabilidad de sacar un número par al lanzar un dado:", options: ["1/2", "3/6", "50%", "Todas las anteriores"], answer: "D", order: 5 },
      { text: "Pierre-Simon Laplace fue un matemático de origen:", options: ["Español", "Inglés", "Francés", "Alemán"], answer: "C", order: 6 },
      { text: "Si una rifa tiene 100 números y compraste 5, tu probabilidad es:", options: ["5%", "50%", "0.5%", "5/1000"], answer: "A", order: 7 },
      { text: "La regla de Laplace se aplica cuando los resultados son:", options: ["Diferentes", "Equiprobables", "Imposibles", "Cualitativos"], answer: "B", order: 8 },
      { text: "Probabilidad de que HOY sea lunes si ayer fue domingo:", options: ["1", "0", "0.5", "1/7"], answer: "A", order: 9 },
      { text: "¿Qué significa una probabilidad de 0.75 en porcentaje?", options: ["7.5%", "0.75%", "75%", "175%"], answer: "C", order: 10 }
    ],
    exam: [
      { text: "En una baraja de 52 cartas, ¿probabilidad de sacar un As (hay 4)?", options: ["1/52", "4/52", "1/13", "B y C son correctas"], answer: "D", order: 1 },
      { text: "En una urna hay 4 bolas blancas y 6 negras. Probabilidad de sacar blanca:", options: ["40%", "60%", "4/6", "1/4"], answer: "A", order: 2 },
      { text: "Lanzamos dos monedas. Probabilidad de que salgan dos caras (CC):", options: ["1/2", "1/4", "3/4", "1"], answer: "B", order: 3 },
      { text: "En un salón hay 20 mujeres y 30 hombres. Probabilidad de elegir un hombre:", options: ["30%", "3/5", "2/3", "0.5"], answer: "B", order: 4 },
      { text: "Probabilidad de que al lanzar un dado salga un número primo (2, 3, 5):", options: ["1/2", "1/3", "1/6", "2/3"], answer: "A", order: 5 },
      { text: "Si la probabilidad de que llueva es 0.3, ¿probabilidad de que NO llueva?", options: ["0.3", "0.7", "1.3", "0"], answer: "B", order: 6 },
      { text: "En una caja hay bombones: 5 de fresa, 3 de coco y 2 de menta. P(Coco):", options: ["3/10", "30%", "0.3", "Todas son correctas"], answer: "D", order: 7 },
      { text: "Probabilidad de obtener una suma de 2 al lanzar dos dados:", options: ["1/36", "1/12", "2/36", "1/6"], answer: "A", order: 8 }, // Solo (1,1)
      { text: "¿Cuál es la probabilidad de que al lanzar un dado salga un número < 5?", options: ["4/6", "2/3", "66.6%", "Todas"], answer: "D", order: 9 }, // 1, 2, 3, 4
      { text: "¡Reto Final! Si lanzas una moneda 1000 veces, ¿qué esperarías?", options: ["Que salgan exactamente 500 caras", "Que el resultado sea cercano al 50% de caras", "Que salgan todas caras", "No se puede saber nada"], answer: "B", order: 10 }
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
    console.log(`✅ W${week}C${order} Enriquecida con Teoría Premium y 20 preguntas.`);
}

async function populate() {
  const client = await pool.connect();
  try {
    console.log('🚀 Iniciando Carga de Matemática Semana 4: EXCELENCIA ESTADÍSTICA...');
    
    await updateLesson(client, 4, 1, THEORIES.c1, 'Clase 1: Población, Muestra y la Naturaleza de los Datos', QUESTIONS.c1);
    await updateLesson(client, 4, 2, THEORIES.c2, 'Clase 2: Medidas de Tendencia Central y Estabilidad de Datos', QUESTIONS.c2);
    await updateLesson(client, 4, 3, THEORIES.c3, 'Clase 3: Organización de Información y Gráficos Maestros', QUESTIONS.c3);
    await updateLesson(client, 4, 4, THEORIES.c4, 'Clase 4: El Mundo del Azar y el Espacio Muestral', QUESTIONS.c4);
    await updateLesson(client, 4, 5, THEORIES.c5, 'Clase 5: La Regla de Laplace y Modelos de Probabilidad', QUESTIONS.c5);

    console.log('✅ MATEMÁTICA SEMANA 4 COMPLETADA CON ÉXITO.');
  } catch (err) {
    console.error('❌ Error general durante el proceso:', err.message);
  } finally {
    client.release();
    await pool.end();
  }
}

populate();
