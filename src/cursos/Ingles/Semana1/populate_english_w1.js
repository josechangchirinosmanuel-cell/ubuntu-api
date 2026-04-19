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
        <h2 style="color: #6366f1; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 4px solid #c7d2fe; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">👋</span> Class 1: Greetings, Farewells & The Alphabet
        </h2>
        
        <p style="font-size: 1.15rem; margin-bottom: 2rem;">
            ¡Bienvenido al curso de Inglés! El primer paso es aprender a saludar, despedirse y dominar los sonidos básicos de las letras.
        </p>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; margin-bottom: 3rem;">
            <div style="padding: 2.5rem; background: #f5f3ff; border-radius: 24px; border-top: 10px solid #6366f1;">
                <h4 style="color: #4338ca; margin-top: 0; font-size: 1.4rem;">Formal Greetings</h4>
                <ul style="padding-left: 1.5rem;">
                    <li>Good morning (Buenos días)</li>
                    <li>Good afternoon (Buenas tardes)</li>
                    <li>Good evening (Buenas noches - al llegar)</li>
                    <li>How are you? (¿Cómo estás?)</li>
                </ul>
            </div>
            <div style="padding: 2.5rem; background: #fef2f2; border-radius: 24px; border-top: 10px solid #ef4444;">
                <h4 style="color: #b91c1c; margin-top: 0; font-size: 1.4rem;">Informal Greetings</h4>
                <ul style="padding-left: 1.5rem;">
                    <li>Hi! / Hello! (¡Hola!)</li>
                    <li>What's up? (¿Qué onda? / ¿Qué tal?)</li>
                    <li>How's it going? (¿Cómo te va?)</li>
                </ul>
            </div>
        </div>

        <h3 style="color: #4338ca; font-size: 1.6rem; margin-bottom: 1rem;">🔤 The Alphabet: Vowels (Las Vocales)</h3>
        <p>En inglés, las vocales tienen sonidos muy distintos al español. ¡Practica estos!</p>
        <div style="display: flex; justify-content: space-around; background: #1e293b; color: white; padding: 2rem; border-radius: 20px; font-weight: bold; font-size: 1.3rem;">
            <div>A <small style="display:block; color: #818cf8;">(ei)</small></div>
            <div>E <small style="display:block; color: #818cf8;">(i)</small></div>
            <div>I <small style="display:block; color: #818cf8;">(ai)</small></div>
            <div>O <small style="display:block; color: #818cf8;">(ou)</small></div>
            <div>U <small style="display:block; color: #818cf8;">(iu)</small></div>
        </div>

        <div style="margin-top: 3rem; background: #f8fafc; padding: 2.5rem; border-radius: 24px; border-left: 8px solid #6366f1;">
            <h4 style="color: #1e293b; margin-top: 0;">Good night vs. Good evening</h4>
            <p style="margin-bottom: 0;"><strong>Good evening</strong> se usa cuando llegas a un lugar (saludo). <strong>Good night</strong> se usa únicamente para despedirse cuando te vas a dormir o te retiras.</p>
        </div>
    </div>
  `,
  c2: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #1e293b; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #0d9488; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 4px solid #ccfbf1; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">👤</span> Class 2: The Verb "To-Be" (Affirmative & Negative)
        </h2>
        
        <p style="font-size: 1.15rem; margin-bottom: 2rem;">
            El verbo <strong>To Be</strong> (Ser o Estar) es el más importante del inglés. Se usa para hablar de nombres, edades, profesiones y estados de ánimo.
        </p>

        <div style="background: #fff; border: 1px solid #e2e8f0; border-radius: 24px; overflow: hidden; margin-bottom: 3rem; box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1);">
            <table style="width: 100%; border-collapse: collapse; text-align: left;">
                <thead>
                    <tr style="background: #0d9488; color: white;">
                        <th style="padding: 1rem;">Subject</th>
                        <th style="padding: 1rem;">Affirmative (+)</th>
                        <th style="padding: 1rem;">Negative (-)</th>
                    </tr>
                </thead>
                <tbody>
                    <tr style="border-bottom: 1px solid #f1f5f9;">
                        <td style="padding: 1rem;">I</td><td style="padding: 1rem;">I <strong>am</strong></td><td style="padding: 1rem;">I <strong>am not</strong></td>
                    </tr>
                    <tr style="border-bottom: 1px solid #f1f5f9; background: #f0fdfa;">
                        <td style="padding: 1rem;">You</td><td style="padding: 1rem;">You <strong>are</strong></td><td style="padding: 1rem;">You <strong>are not</strong> (aren't)</td>
                    </tr>
                    <tr style="border-bottom: 1px solid #f1f5f9;">
                        <td style="padding: 1rem;">He / She / It</td><td style="padding: 1rem;">He/She/It <strong>is</strong></td><td style="padding: 1rem;">Is <strong>not</strong> (isn't)</td>
                    </tr>
                    <tr style="background: #f0fdfa;">
                        <td style="padding: 1rem;">We / They</td><td style="padding: 1rem;">We/They <strong>are</strong></td><td style="padding: 1rem;">Are <strong>not</strong> (aren't)</td>
                    </tr>
                </tbody>
            </table>
        </div>

        <h3 style="color: #0f766e;">Examples:</h3>
        <ul style="list-style: none; padding-left: 0;">
            <li style="margin-bottom: 1rem; padding: 1rem; background: #f0fdfa; border-radius: 12px;">✅ <i>I <strong>am</strong> a student.</i> (Yo soy un estudiante).</li>
            <li style="margin-bottom: 1rem; padding: 1rem; background: #fef2f2; border-radius: 12px;">❌ <i>She <strong>isn't</strong> tired.</i> (Ella no está cansada).</li>
            <li style="padding: 1rem; background: #f0fdfa; border-radius: 12px;">✅ <i>They <strong>are</strong> in the house.</i> (Ellos están en la casa).</li>
        </ul>
    </div>
  `,
  c3: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #1e293b; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #4f46e5; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 4px solid #c7d2fe; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">❓</span> Class 3: Verb "To-Be": Questions & Short Answers
        </h2>
        
        <p style="font-size: 1.15rem; margin-bottom: 2rem;">
            En inglés, para hacer preguntas con el verbo To-Be, solo tenemos que <strong>invertir el orden</strong>: ponemos el verbo primero.
        </p>

        <div style="background: #eef2ff; border: 2px dashed #4f46e5; border-radius: 24px; padding: 2.5rem; margin-bottom: 3rem; text-align: center;">
            <p style="font-size: 1.3rem; margin-bottom: 0;">
                <span style="color: #4f46e5;">Verb</span> + <span style="color: #1e293b;">Subject</span> + <span style="color: #64748b;">Complement</span>?
            </p>
            <p style="color: #6366f1; font-weight: bold; margin-top: 10px;">Is she a doctor? / Are you happy?</p>
        </div>

        <h3 style="color: #3730a3;">Short Answers (Respuestas Cortas)</h3>
        <p>No basta con decir "Yes" o "No". Se debe usar el sujeto y el verbo:</p>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem;">
            <div style="padding: 1.5rem; background: #f0fdf4; border-radius: 16px; border: 1px solid #86efac;">
                <strong>Yes, I am.</strong><br/>
                <strong>Yes, she is.</strong><br/>
                <strong>Yes, you are.</strong>
            </div>
            <div style="padding: 1.5rem; background: #fef2f2; border-radius: 16px; border: 1px solid #fca5a5;">
                <strong>No, I'm not.</strong><br/>
                <strong>No, she isn't.</strong><br/>
                <strong>No, they aren't.</strong>
            </div>
        </div>
    </div>
  `,
  c4: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #1e293b; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #ea580c; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 4px solid #ffedd5; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">🔢</span> Class 4: Numbers (0-100) & Telling the Time
        </h2>
        
        <p style="font-size: 1.15rem; margin-bottom: 2rem;">
            Los números son esenciales para comprar, dar tu edad y, por supuesto, decir la hora. ¡Vamos a dominarlos!
        </p>

        <div style="background: #fff7ed; border-radius: 24px; padding: 2.5rem; margin-bottom: 3rem; border: 1px solid #fed7aa;">
            <h3 style="color: #9a3412; margin-top: 0;">Numbers: Teen vs. Ty</h3>
            <p>Ten cuidado con estas terminaciones:</p>
            <ul style="padding-left: 1.5rem;">
                <li><strong>-teen:</strong> Se usa para 13-19 (thir<strong>teen</strong>, four<strong>teen</strong>). Acento al final.</li>
                <li><strong>-ty:</strong> Se usa para decenas 20, 30... (twen<strong>ty</strong>, thir<strong>ty</strong>). Acento al inicio.</li>
            </ul>
        </div>

        <h3 style="color: #c2410c;">Telling the Time (La Hora)</h3>
        <p>En el nivel básico, usamos la forma digital:</p>
        <div style="background: #1e293b; color: white; padding: 2rem; border-radius: 20px; display: flex; flex-direction: column; gap: 15px;">
            <div>🕒 <strong>8:00</strong> → It's eight <strong>o'clock</strong>.</div>
            <div>🕒 <strong>8:15</strong> → It's eight fifteen. (O "a quarter past eight")</div>
            <div>🕒 <strong>8:30</strong> → It's eight thirty. (O "half past eight")</div>
            <div>🕒 <strong>8:45</strong> → It's eight forty-five. (O "a quarter to nine")</div>
        </div>
    </div>
  `,
  c5: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #1e293b; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #be123c; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 4px solid #fecdd3; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">🎒</span> Class 5: Personal Pronouns & Possessive Adjectives
        </h2>
        
        <p style="font-size: 1.15rem; margin-bottom: 2rem;">
            En esta clase aprenderemos cómo indicar que algo nos pertenece usando los adjetivos posesivos. No los confundas con los sujetos.
        </p>

        <div style="background: #fff1f2; border-radius: 24px; padding: 2.5rem; border: 1px solid #fecaca; margin-bottom: 3rem;">
            <h3 style="color: #9f1239; margin-top: 0;">Sujeto vs. Posesivo</h3>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; font-size: 1.1rem;">
                <div style="padding: 10px; background: white; border-radius: 10px;"><strong>I</strong> → <strong>My</strong> (mío/a)</div>
                <div style="padding: 10px; background: white; border-radius: 10px;"><strong>You</strong> → <strong>Your</strong> (tuyo/a)</div>
                <div style="padding: 10px; background: white; border-radius: 10px;"><strong>He</strong> → <strong>His</strong> (su - de él)</div>
                <div style="padding: 10px; background: white; border-radius: 10px;"><strong>She</strong> → <strong>Her</strong> (su - de ella)</div>
                <div style="padding: 10px; background: white; border-radius: 10px;"><strong>It</strong> → <strong>Its</strong> (su - de cosa/animal)</div>
                <div style="padding: 10px; background: white; border-radius: 10px;"><strong>We</strong> → <strong>Our</strong> (nuestro/a)</div>
                <div style="padding: 10px; background: white; border-radius: 10px;"><strong>They</strong> → <strong>Their</strong> (su - de ellos)</div>
            </div>
        </div>

        <h3 style="color: #e11d48;">Usage Example:</h3>
        <ul style="list-style: none; padding-left: 0;">
            <li style="margin-bottom: 1rem; padding: 1.5rem; background: #fff1f2; border-radius: 16px;">
                "<strong>I</strong> am a teacher. <strong>My</strong> name is Alex."<br/>
                "<strong>She</strong> is a cat. <strong>Its</strong> name is Luna."<br/>
                "<strong>We</strong> are friends. <strong>Our</strong> school is big."
            </li>
        </ul>
    </div>
  `
};

const QUESTIONS = {
  c1: {
    ex: [
      { text: "Choose the formal greeting:", options: ["Hi!", "What's up?", "Good morning", "Hey"], answer: "C", order: 1 },
      { text: "What do you say when you leave a place to sleep?", options: ["Hello", "Good evening", "Good night", "How are you?"], answer: "C", order: 2 },
      { text: "How do you spell 'Apple'?", options: ["A-P-P-L-E", "A-B-B-L-E", "E-P-P-L-E", "A-P-L-E"], answer: "A", order: 3 },
      { text: "What is the correct pronunciation of the letter 'A'?", options: ["Ah", "Ee", "Ei", "Ai"], answer: "C", order: 4 },
      { text: "Translate: 'Good afternoon'", options: ["Buenos días", "Buenas tardes", "Buenas noches", "Hola"], answer: "B", order: 5 },
      { text: "Which vowel sounds like 'Ai' in English?", options: ["E", "I", "U", "O"], answer: "B", order: 6 },
      { text: "'How are you?' means:", options: ["¿Cómo estás?", "¿Qué pasa?", "¿Quién eres?", "Adiós"], answer: "A", order: 7 },
      { text: "Spell 'CAT' phonetically:", options: ["Ci-Ei-Ti", "Si-Ai-Ti", "Kei-Ei-Ti", "Si-Ei-Di"], answer: "A", order: 8 },
      { text: "When you arrive at a party at 7:00 PM, you say:", options: ["Good afternoon", "Good evening", "Good night", "Goodbye"], answer: "B", order: 9 },
      { text: "A polite farewell is:", options: ["Hey", "Have a nice day", "Hi", "What"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "Spelling: How do you spell 'ENGLISH'?", options: ["E-N-G-L-I-S-H", "I-N-G-L-I-S-H", "E-N-J-L-I-S-H", "A-N-G-L-I-S-H"], answer: "A", order: 1 },
      { text: "The vowel 'E' is pronounced as:", options: ["Ei", "Ee (i)", "Ai", "Ou"], answer: "B", order: 2 },
      { text: "If a friend says 'What's up?', you can answer:", options: ["Good morning", "Not much", "Goodbye", "I'm 15"], answer: "B", order: 3 },
      { text: "Choose the odd one out (Greetings):", options: ["Hello", "Hi", "Goodbye", "Good morning"], answer: "C", order: 4 },
      { text: "'Plese to meet you' means:", options: ["Mucho gusto", "Adiós", "Gracias", "Perdón"], answer: "A", order: 5 },
      { text: "How is 'U' pronounced?", options: ["Uh", "Iu", "Ei", "Ai"], answer: "B", order: 6 },
      { text: "A formal farewell is:", options: ["See ya", "Goodbye", "Bye-bye", "Later"], answer: "B", order: 7 },
      { text: "What do you say after 12:00 PM?", options: ["Good morning", "Good afternoon", "Good evening", "Good night"], answer: "B", order: 8 },
      { text: "Which is a farewell?", options: ["See you tomorrow", "How's it going?", "What's up?", "Hi there"], answer: "A", order: 9 },
      { text: "Spell your name: 'TOM'", options: ["Ti-Ou-Em", "Te-O-Me", "Ti-Ei-Em", "Si-Ou-Em"], answer: "A", order: 10 }
    ]
  },
  c2: {
    ex: [
      { text: "I ___ a teacher.", options: ["is", "are", "am", "be"], answer: "C", order: 1 },
      { text: "She ___ (negative) happy.", options: ["aren't", "is not", "am not", "not be"], answer: "B", order: 2 },
      { text: "They ___ from Peru.", options: ["is", "are", "am", "be"], answer: "B", order: 3 },
      { text: "We ___ students.", options: ["is", "am", "are", "isn't"], answer: "C", order: 4 },
      { text: "He ___ a pilot.", options: ["are", "am", "is", "be"], answer: "C", order: 5 },
      { text: "The cat (it) ___ black.", options: ["am", "is", "are", "be"], answer: "B", order: 6 },
      { text: "You ___ (negative) late.", options: ["am not", "isn't", "aren't", "not is"], answer: "C", order: 7 },
      { text: "They ___ (negative) tired.", options: ["isn't", "aren't", "am not", "not are"], answer: "B", order: 8 },
      { text: "I ___ (negative) at home.", options: ["are not", "is not", "am not", "am"], answer: "C", order: 9 },
      { text: "It ___ a sunny day.", options: ["am", "is", "are", "be"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "Contracted form of 'I am not':", options: ["I isn't", "I'm not", "I amn't", "I'are not"], answer: "B", order: 1 },
      { text: "Mario and Sofia ___ my friends.", options: ["is", "are", "am", "be"], answer: "B", order: 2 },
      { text: "The book ___ on the table.", options: ["are", "am", "is", "be"], answer: "C", order: 3 },
      { text: "We ___ (negative) doctors.", options: ["aren't", "isn't", "am not", "be not"], answer: "A", order: 4 },
      { text: "He ___ 15 years old.", options: ["are", "am", "is", "be"], answer: "C", order: 5 },
      { text: "You ___ a very good singer.", options: ["is", "am", "are", "isn't"], answer: "C", order: 6 },
      { text: "I ___ (negative) from USA.", options: ["'m not", "isn't", "aren't", "don't be"], answer: "A", order: 7 },
      { text: "It ___ (negative) cold today.", options: ["aren't", "isn't", "am not", "be not"], answer: "B", order: 8 },
      { text: "She ___ my sister.", options: ["am", "are", "is", "be"], answer: "C", order: 9 },
      { text: "They ___ (negative) in the park.", options: ["is not", "aren't", "am not", "isn't"], answer: "B", order: 10 }
    ]
  },
  c3: {
    ex: [
      { text: "___ you happy?", options: ["Is", "Am", "Are", "Be"], answer: "C", order: 1 },
      { text: "___ she a nurse?", options: ["Are", "Is", "Am", "Be"], answer: "B", order: 2 },
      { text: "Is he a student? Yes, ___.", options: ["he am", "he is", "he are", "he be"], answer: "B", order: 3 },
      { text: "Are they friends? No, they ___.", options: ["not are", "isn't", "aren't", "are not"], answer: "C", order: 4 },
      { text: "___ I your friend?", options: ["Is", "Am", "Are", "Be"], answer: "B", order: 5 },
      { text: "Are we in class? Yes, we ___.", options: ["is", "are", "am", "be"], answer: "B", order: 6 },
      { text: "___ it a cat?", options: ["Is", "Are", "Am", "Be"], answer: "A", order: 7 },
      { text: "Is your mom at home? No, she ___.", options: ["aren't", "am not", "isn't", "not is"], answer: "C", order: 8 },
      { text: "___ you from Brazil?", options: ["Is", "Are", "Am", "Be"], answer: "B", order: 9 },
      { text: "Are you tired? Yes, ___.", options: ["I is", "I are", "I am", "I be"], answer: "C", order: 10 }
    ],
    exam: [
      { text: "Convert to question: 'They are hungry.'", options: ["They are hungry?", "Are they hungry?", "Is they hungry?", "Am they hungry?"], answer: "B", order: 1 },
      { text: "Is the dog big? Yes, ___.", options: ["she is", "it is", "he are", "it am"], answer: "B", order: 2 },
      { text: "Short answer: No, I ___.", options: ["am no", "am not", "isn't", "aren't"], answer: "B", order: 3 },
      { text: "___ your parents teachers?", options: ["Is", "Are", "Am", "Be"], answer: "B", order: 4 },
      { text: "Are you and Luis cousins? Yes, we ___.", options: ["is", "am", "are", "aren't"], answer: "C", order: 5 },
      { text: "___ she your mother?", options: ["Are", "Is", "Am", "Do"], answer: "B", order: 6 },
      { text: "Is it 5 o'clock? Yes, it ___.", options: ["is", "are", "am", "be"], answer: "A", order: 7 },
      { text: "Are the children happy? Yes, they ___.", options: ["is", "be", "are", "am"], answer: "C", order: 8 },
      { text: "Is Carlos Canadian? No, ___.", options: ["he isn't", "he aren't", "he am not", "she isn't"], answer: "A", order: 9 },
      { text: "___ I in the correct room?", options: ["Is", "Are", "Am", "Be"], answer: "C", order: 10 }
    ]
  },
  c4: {
    ex: [
      { text: "How do you say 15?", options: ["Fifty", "Fifteen", "Five-teen", "Fivety"], answer: "B", order: 1 },
      { text: "How do you say 50?", options: ["Fifty", "Fifteen", "Fivety", "Five"], answer: "A", order: 2 },
      { text: "What number is 'twenty-four'?", options: ["42", "24", "204", "14"], answer: "B", order: 1 },
      { text: "What time is it? (8:00)", options: ["It's eight o'clock", "It's eight hours", "It's morning eight", "It's eight zero"], answer: "A", order: 3 },
      { text: "How do you write 77?", options: ["Seventy-six", "Seventy-seven", "Seventeen-seven", "Seven-seven"], answer: "B", order: 4 },
      { text: "8:30 in English is:", options: ["Eight three", "Eight thirty", "Eight thir-teen", "Thirty eight"], answer: "B", order: 5 },
      { text: "What number is 100?", options: ["One hundred", "Ten ten", "One zero zero", "One thousand"], answer: "A", order: 6 },
      { text: "9:15 is:", options: ["Nine five", "Nine fifty", "Nine fifteen", "Nine teen"], answer: "C", order: 7 },
      { text: "What is 12 + 13?", options: ["Twenty-four", "Twenty-five", "Twenty-three", "Thirty"], answer: "B", order: 8 },
      { text: "How do you spell 11?", options: ["Eleven", "Elevent", "Ellevun", "Eleve"], answer: "A", order: 9 },
      { text: "7:45 is:", options: ["Seven forty", "Seven fifty", "Seven forty-five", "Seven fifty-four"], answer: "C", order: 10 }
    ],
    exam: [
      { text: "Choose the correct spelling:", options: ["Fourty", "Forty", "Four-ty", "Fortie"], answer: "B", order: 1 },
      { text: "What time is 10:30?", options: ["Ten thirty", "Half past ten", "Both A and B", "Ten zero thirty"], answer: "C", order: 2 },
      { text: "30 is:", options: ["Thirteen", "Thirty", "Three-ty", "Thirt-teen"], answer: "B", order: 3 },
      { text: "12:00 PM is:", options: ["Midnight", "Noon / Midday", "Evening", "Sunrise"], answer: "B", order: 4 },
      { text: "How do you say 88?", options: ["Eighty-eight", "Eight-eight", "Eighteen-eight", "Eigh-ty-eigh"], answer: "A", order: 5 },
      { text: "What time is 'quarter past six'?", options: ["6:45", "6:15", "6:30", "5:45"], answer: "B", order: 6 },
      { text: "What is 50 + 50?", options: ["One thousand", "One hundred", "Ten", "Fifty-fifty"], answer: "B", order: 7 },
      { text: "90 in English is:", options: ["Nineteen", "Ninety", "Ninet-teen", "Nine-ty"], answer: "B", order: 8 },
      { text: "4:00 is:", options: ["Four o'clock", "Four time", "Clock four", "Four morning"], answer: "A", order: 9 },
      { text: "2:10 is:", options: ["Two ten", "Ten past two", "Both A and B", "Two zero ten"], answer: "C", order: 10 }
    ]
  },
  c5: {
    ex: [
      { text: "I have a car. ___ car is red.", options: ["My", "I", "Me", "Your"], answer: "A", order: 1 },
      { text: "She is a doctor. ___ office is big.", options: ["His", "Her", "She", "Our"], answer: "B", order: 2 },
      { text: "You are my friend. What is ___ name?", options: ["my", "your", "his", "her"], answer: "B", order: 3 },
      { text: "He has a brother. ___ brother is 10.", options: ["He", "His", "Him", "Her"], answer: "B", order: 4 },
      { text: "They are students. ___ school is blue.", options: ["Them", "They", "Their", "Our"], answer: "C", order: 5 },
      { text: "The dog is small. ___ tail is long.", options: ["It", "Its", "His", "It's"], answer: "B", order: 6 },
      { text: "We live here. This is ___ house.", options: ["my", "our", "their", "we"], answer: "B", order: 7 },
      { text: "She has a cat. ___ cat is white.", options: ["Her", "His", "She", "Its"], answer: "A", order: 8 },
      { text: "He is Alex. This is ___ phone.", options: ["his", "he", "him", "her"], answer: "A", order: 9 },
      { text: "They have a dog. ___ dog is cute.", options: ["Our", "Their", "Them", "His"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "Choose the correct possessive for 'They':", options: ["They", "Them", "Their", "Them's"], answer: "C", order: 1 },
      { text: "Possessive for 'She':", options: ["She", "Hers", "Her", "She's"], answer: "C", order: 2 },
      { text: "___ dog is very friendly. (Possessive for WE)", options: ["Our", "We", "Ours", "My"], answer: "A", order: 3 },
      { text: "I love ___ family.", options: ["my", "me", "I", "your"], answer: "A", order: 4 },
      { text: "Is this ___ book? (Possessive for YOU)", options: ["your", "you", "yours", "his"], answer: "A", order: 5 },
      { text: "The bird is in ___ nest. (Possessive for IT)", options: ["it", "its", "it's", "his"], answer: "B", order: 6 },
      { text: "Carlos and ___ sister are here.", options: ["he", "his", "him", "her"], answer: "B", order: 7 },
      { text: "Maria and ___ husband are traveling.", options: ["her", "hers", "she", "his"], answer: "A", order: 8 },
      { text: "The children and ___ toys.", options: ["their", "they", "them", "our"], answer: "A", order: 9 },
      { text: "We and ___ teacher.", options: ["we", "our", "ours", "their"], answer: "B", order: 10 }
    ]
  }
};

async function updateLesson(client, week, order, theory, title, questionsObj) {
    const lessonRes = await client.query(`
      SELECT l.id FROM lessons l JOIN courses c ON c.id = l.course_id 
      WHERE c.name = 'Inglés' AND l.week = $1 AND l.order_index = $2 LIMIT 1
    `, [week, order]);

    if (lessonRes.rows.length === 0) {
      console.error(`❌ No se encontró la lección: Inglés W${week}C${order}`);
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
    console.log(`✅ Inglés W${week}C${order} Enriquecida con Teoría Premium y 20 preguntas.`);
}

async function populate() {
  const client = await pool.connect();
  try {
    console.log('🚀 Iniciando Carga de Inglés Semana 1: FOUNDATIONS...');
    
    await updateLesson(client, 1, 1, THEORIES.c1, 'Class 1: Hello World! Greetings & Alphabet', QUESTIONS.c1);
    await updateLesson(client, 1, 2, THEORIES.c2, 'Class 2: The Core of English: Verb To-Be (+/-)', QUESTIONS.c2);
    await updateLesson(client, 1, 3, THEORIES.c3, 'Class 3: Asking Questions with Verb To-Be', QUESTIONS.c3);
    await updateLesson(client, 1, 4, THEORIES.c4, 'Class 4: Numbers & Telling the Time', QUESTIONS.c4);
    await updateLesson(client, 1, 5, THEORIES.c5, 'Class 5: Who is who? Pronouns & Possessives', QUESTIONS.c5);

    console.log('✅ INGLÉS SEMANA 1 COMPLETADA CON ÉXITO.');
  } catch (err) {
    console.error('❌ Error general durante el proceso:', err.message);
  } finally {
    client.release();
    await pool.end();
  }
}

populate();
