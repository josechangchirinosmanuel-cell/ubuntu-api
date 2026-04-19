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
        <h2 style="color: #059669; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 4px solid #a7f3d0; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">☀️</span> Class 1: Present Simple I: My Daily Routine
        </h2>
        
        <p style="font-size: 1.15rem; margin-bottom: 2rem;">
            Usamos el <strong>Present Simple</strong> para hablar de hábitos, rutinas y verdades generales. Es el tiempo verbal que más usarás para describir tu día a día.
        </p>

        <div style="background: #f0fdf4; border-radius: 24px; padding: 2.5rem; margin-bottom: 3rem; border: 1px solid #86efac;">
            <h3 style="color: #166534; margin-top: 0; font-size: 1.6rem;">Common Daily Activities</h3>
            <ul style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; list-style: none; padding-left: 0;">
                <li style="padding: 10px; background: white; border-radius: 12px; border: 1px solid #bbf7d0;">⏰ <strong>Wake up:</strong> Despertarse</li>
                <li style="padding: 10px; background: white; border-radius: 12px; border: 1px solid #bbf7d0;">🚿 <strong>Take a shower:</strong> Ducharse</li>
                <li style="padding: 10px; background: white; border-radius: 12px; border: 1px solid #bbf7d0;">🍳 <strong>Have breakfast:</strong> Desayunar</li>
                <li style="padding: 10px; background: white; border-radius: 12px; border: 1px solid #bbf7d0;">🏫 <strong>Go to school:</strong> Ir al colegio</li>
                <li style="padding: 10px; background: white; border-radius: 12px; border: 1px solid #bbf7d0;">📚 <strong>Study:</strong> Estudiar</li>
                <li style="padding: 10px; background: white; border-radius: 12px; border: 1px solid #bbf7d0;">😴 <strong>Go to bed:</strong> Ir a dormir</li>
            </ul>
        </div>

        <h3 style="color: #15803d;">Sentence Structure (+/-)</h3>
        <p>Para "I, You, We, They" es muy sencillo:</p>
        <div style="background: #1e293b; color: white; padding: 2rem; border-radius: 20px;">
            <p style="margin-bottom: 10px;">✅ <strong>Affirmative:</strong> I <strong>play</strong> soccer. / We <strong>study</strong> English.</p>
            <p style="margin-bottom: 0;">❌ <strong>Negative:</strong> I <strong>don't play</strong> soccer. / They <strong>don't study</strong>.</p>
        </div>
    </div>
  `,
  c2: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #1e293b; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #dc2626; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 4px solid #fecaca; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">👸</span> Class 2: Present Simple II: The 3rd Person (S/ES)
        </h2>
        
        <p style="font-size: 1.15rem; margin-bottom: 2rem;">
            Cuando hablamos de <strong>He</strong> (él), <strong>She</strong> (ella) o <strong>It</strong> (animal o cosa), el verbo cambia un poquito. ¡Hay que añadir una "S"!
        </p>

        <div style="background: #fef2f2; border-radius: 24px; padding: 2.5rem; margin-bottom: 3rem; border: 1px solid #fca5a5;">
            <h3 style="color: #991b1b; margin-top: 0;">Spelling Rules (+)</h3>
            <ul style="padding-left: 1.5rem;">
                <li style="margin-bottom: 0.8rem;"><strong>General:</strong> Add <strong>-s</strong> (Walk → Walk<strong>s</strong>, Play → Play<strong>s</strong>).</li>
                <li style="margin-bottom: 0.8rem;"><strong>Ends in -ch, -sh, -ss, -x, -o:</strong> Add <strong>-es</strong> (Watch → Watch<strong>es</strong>, Go → Go<strong>es</strong>).</li>
                <li><strong>Ends in Consonant + Y:</strong> Change to <strong>-ies</strong> (Study → Stud<strong>ies</strong>).</li>
            </ul>
        </div>

        <div style="background: #1e293b; color: white; border-radius: 20px; padding: 2.5rem;">
            <h4 style="color: #f87171; margin-top: 0;">❌ Negative Form (Doesn't)</h4>
            <p>Usamos el auxiliar <strong>doesn't</strong> y el verbo vuelve a su forma base (sin la 'S').</p>
            <p style="font-style: italic; background: rgba(255,255,255,0.1); padding: 10px; border-radius: 8px;">
                Incorrect: She <s>doesn't plays</s>. <br/>
                Correct: She <strong>doesn't play</strong>.
            </p>
        </div>
    </div>
  `,
  c3: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #1e293b; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #7c3aed; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 4px solid #ddd6fe; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">📅</span> Class 3: How often? Adverbs of Frequency
        </h2>
        
        <p style="font-size: 1.15rem; margin-bottom: 2rem;">
            Para decir qué tan seguido haces algo, usamos los <strong>Adverbs of Frequency</strong>. Estos se colocan antes del verbo principal.
        </p>

        <div style="background: #f5f3ff; border-radius: 24px; padding: 2.5rem; margin-bottom: 3rem; border: 1px solid #c4b5fd;">
            <h3 style="color: #5b21b6; margin-top: 0; text-align: center;">Frequency Scale</h3>
            <div style="background: linear-gradient(to right, #fecaca, #86efac); height: 20px; border-radius: 10px; margin: 20px 0;"></div>
            <div style="display: flex; justify-content: space-between; font-weight: bold;">
                <span title="0%">Never</span>
                <span title="30%">Sometimes</span>
                <span title="70%">Often</span>
                <span title="90%">Usually</span>
                <span title="100%">Always</span>
            </div>
        </div>

        <div style="background: #1e293b; color: white; padding: 2rem; border-radius: 20px;">
            <h4 style="color: #a78bfa; margin-top: 0;">Position Rule</h4>
            <p>1. <strong>Before</strong> the main verb: <i>I <strong>always</strong> eat pizza.</i></p>
            <p>2. <strong>After</strong> the verb To-Be: <i>She <strong>is sometimes</strong> late.</i></p>
        </div>
    </div>
  `,
  c4: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #1e293b; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #0891b2; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 4px solid #cffafe; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">📆</span> Class 4: Days, Months & Seasons
        </h2>
        
        <p style="font-size: 1.15rem; margin-bottom: 2rem;">
            Organizar tu tiempo requiere conocer el calendario. Recuerda que en inglés, los días y meses siempre empiezan con <strong>MAYÚSCULA</strong>.
        </p>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; margin-bottom: 3rem;">
            <div style="padding: 2.5rem; background: #ecfeff; border-radius: 24px; border: 1px solid #a5f3fc;">
                <h4 style="color: #155e75; margin-top: 0;">Days of the Week</h4>
                <ul style="font-size: 1.1rem;">
                    <li>Monday, Tuesday</li>
                    <li>Wednesday, Thursday</li>
                    <li>Friday, Saturday</li>
                    <li>Sunday</li>
                </ul>
            </div>
            <div style="padding: 2.5rem; background: #f8fafc; border-radius: 24px; border: 1px solid #e2e8f0;">
                <h4 style="color: #1e293b; margin-top: 0;">The Seasons</h4>
                <ul style="font-size: 1.1rem;">
                    <li>🌸 Spring (Primavera)</li>
                    <li>☀️ Summer (Verano)</li>
                    <li>🍂 Autumn/Fall (Otoño)</li>
                    <li>❄️ Winter (Invierno)</li>
                </ul>
            </div>
        </div>

        <div style="background: #1e293b; color: white; padding: 2.5rem; border-radius: 20px;">
            <h4 style="color: #22d3ee; margin-top: 0;">💡 Grammar Tip: "On" vs "In"</h4>
            <p style="margin-bottom: 0;">
                Use <strong>ON</strong> for days: <i>On Monday.</i><br/>
                Use <strong>IN</strong> for months/seasons: <i>In December / In Winter.</i>
            </p>
        </div>
    </div>
  `,
  c5: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #1e293b; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #db2777; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 4px solid #fbcfe8; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">🎸</span> Class 5: Hobbies: Likes & Dislikes
        </h2>
        
        <p style="font-size: 1.15rem; margin-bottom: 2rem;">
            Aprenderemos a expresar lo que nos gusta y lo que no usando los verbos <strong>Like, Love, Enjoy</strong> y <strong>Hate</strong>.
        </p>

        <div style="background: #fff1f2; border-radius: 24px; padding: 2.5rem; border: 1px solid #fcc6d3; margin-bottom: 3rem;">
            <h3 style="color: #9d174d; margin-top: 0;">Preferences Rule</h3>
            <p>Cuando usas un verbo después de "Like/Love/Hate", el segundo verbo debe ir con <strong>-ING</strong>.</p>
            <div style="display: flex; gap: 10px; flex-wrap: wrap;">
                <div style="padding: 15px; background: white; border-radius: 12px; border-left: 5px solid #db2777;">I love <strong>reading</strong>.</div>
                <div style="padding: 15px; background: white; border-radius: 12px; border-left: 5px solid #db2777;">She likes <strong>dancing</strong>.</div>
                <div style="padding: 15px; background: white; border-radius: 12px; border-left: 5px solid #db2777;">They hate <strong>singing</strong>.</div>
            </div>
        </div>

        <h3 style="color: #be185d;">Vocabulary List</h3>
        <ul style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px;">
            <li>🎮 Playing video games</li>
            <li>🏀 Playing basketball</li>
            <li>🎨 Painting</li>
            <li>🎧 Listening to music</li>
            <li>🥘 Cooking</li>
            <li>🎞️ Watching movies</li>
        </ul>
    </div>
  `
};

const QUESTIONS = {
  c1: {
    ex: [
      { text: "I ___ up at 7:00 AM every day.", options: ["wakes", "wake", "waking", "waked"], answer: "B", order: 1 },
      { text: "We ___ have breakfast together.", options: ["don't", "doesn't", "not", "isn't"], answer: "A", order: 2 },
      { text: "They ___ to school by bus.", options: ["goes", "go", "going", "gone"], answer: "B", order: 3 },
      { text: "Translate: 'Yo estudio inglés'", options: ["I study English", "I'm study English", "He study English", "I studies English"], answer: "A", order: 4 },
      { text: "You ___ take a shower in the evening.", options: ["don't", "doesn't", "aren't", "not"], answer: "A", order: 5 },
      { text: "'Have lunch' means:", options: ["Desayunar", "Almorzar", "Cenar", "Merendar"], answer: "B", order: 6 },
      { text: "I ___ a uniform for school.", options: ["wear", "wears", "wearing", "weared"], answer: "A", order: 7 },
      { text: "___ you go to bed late?", options: ["Do", "Does", "Are", "Is"], answer: "A", order: 8 },
      { text: "They ___ (negative) finish work early.", options: ["doesn't", "not", "don't", "isn't"], answer: "C", order: 9 },
      { text: "I ___ my teeth after breakfast.", options: ["brush", "brushes", "brushing", "brushed"], answer: "A", order: 10 }
    ],
    exam: [
      { text: "Which sentence is correct?", options: ["I doesn't like milk", "I don't like milk", "I'm not like milk", "I is not like milk"], answer: "B", order: 1 },
      { text: "We ___ homework in the afternoon.", options: ["do", "does", "doing", "don't"], answer: "A", order: 2 },
      { text: "Does you study every day?", options: ["No, I doesn't", "No, I don't", "Yes, I am", "Yes, I does"], answer: "B", order: 3 },
      { text: "'Go to bed' is the opposite of:", options: ["Wake up", "Sleep", "Study", "Have dinner"], answer: "A", order: 4 },
      { text: "I ___ (negative) watch TV in the morning.", options: ["doesn't", "don't", "isn't", "not"], answer: "B", order: 5 },
      { text: "You ___ the guitar very well.", options: ["play", "plays", "playing", "player"], answer: "A", order: 6 },
      { text: "Do they live in Lima?", options: ["Yes, they do", "Yes, they does", "No, they is not", "Yes, they are"], answer: "A", order: 7 },
      { text: "We ___ coffee.", options: ["drinking", "drink", "drinks", "drank"], answer: "B", order: 8 },
      { text: "I ___ (negative) drive a car.", options: ["don't", "doesn't", "am not", "not"], answer: "A", order: 9 },
      { text: "Translate: 'Ellos no desayunan'", options: ["They don't have breakfast", "They doesn't have breakfast", "They not have breakfast", "They aren't breakfast"], answer: "A", order: 10 }
    ]
  },
  c2: {
    ex: [
      { text: "She ___ to the gym.", options: ["go", "goes", "goies", "going"], answer: "B", order: 1 },
      { text: "He ___ English very well.", options: ["speak", "speaks", "speakes", "speaking"], answer: "B", order: 2 },
      { text: "The cat ___ on the sofa.", options: ["sleep", "sleeps", "sleepes", "sleeping"], answer: "B", order: 3 },
      { text: "My mom ___ (negative) work on Saturdays.", options: ["don't", "doesn't", "isn't", "not"], answer: "B", order: 4 },
      { text: "He ___ a book every month.", options: ["reads", "read", "reades", "reading"], answer: "A", order: 5 },
      { text: "She ___ (negative) like pizza.", options: ["don't", "doesn't", "isn't", "not"], answer: "B", order: 6 },
      { text: "My father ___ (watch) TV at night.", options: ["watchs", "watches", "watching", "watch"], answer: "B", order: 7 },
      { text: "It ___ (rain) a lot in winter.", options: ["rains", "rain", "rainies", "raining"], answer: "A", order: 8 },
      { text: "She ___ (study) at the university.", options: ["studys", "studies", "studyes", "study"], answer: "B", order: 9 },
      { text: "He ___ (brush) his teeth.", options: ["brushs", "brushes", "brush", "brushing"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "Which is correct?", options: ["He don't work", "He doesn't work", "He doesn't works", "He don't works"], answer: "B", order: 1 },
      { text: "Maria ___ French.", options: ["teach", "teaches", "teaching", "teachies"], answer: "B", order: 2 },
      { text: "Does he play soccer?", options: ["Yes, he do", "Yes, he does", "Yes, he plays", "Yes, he is"], answer: "B", order: 3 },
      { text: "My sister ___ (negative) eat meat.", options: ["don't", "doesn't", "no", "isn't"], answer: "B", order: 4 },
      { text: "She ___ her hair every morning.", options: ["comb", "combs", "combies", "combing"], answer: "B", order: 5 },
      { text: "The Sun ___ in the East.", options: ["rise", "rises", "risen", "rising"], answer: "B", order: 6 },
      { text: "He ___ (negative) speak Italian.", options: ["doesn't", "don't", "isn't", "not"], answer: "A", order: 7 },
      { text: "Mark ___ (finish) his homework.", options: ["finishs", "finishes", "finishies", "finish"], answer: "B", order: 8 },
      { text: "Does she live alone?", options: ["No, she doesn't", "No, she don't", "No, she is not", "Yes, she do"], answer: "A", order: 9 },
      { text: "My brother ___ (wash) the car.", options: ["washies", "washs", "washes", "wash"], answer: "C", order: 10 }
    ]
  },
  c3: {
    ex: [
      { text: "I ___ eat breakfast.", options: ["always", "always I", "am always", "do always"], answer: "A", order: 1 },
      { text: "He is ___ late for class.", options: ["never", "never is", "doesn't never", "not never"], answer: "A", order: 2 },
      { text: "We ___ go to the cinema.", options: ["sometimes", "sometimes we", "times some", "are some"], answer: "A", order: 3 },
      { text: "She ___ her hair.", options: ["often brushes", "brushes often", "is often brushes", "often brush"], answer: "A", order: 4 },
      { text: "They ___ (negative) eat meat.", options: ["rarely", "rarely don't", "don't rarely", "rarely is"], answer: "A", order: 5 },
      { text: "Position of 'Always': I ___ study.", options: ["always", "is always", "study always", "always I"], answer: "A", order: 6 },
      { text: "How often do you play? ___ (100%)", options: ["Sometimes", "Never", "Always", "Often"], answer: "C", order: 7 },
      { text: "She ___ tired after work.", options: ["is usually", "usually is", "usually am", "does usually"], answer: "A", order: 8 },
      { text: "We ___ (negative) see him.", options: ["never", "don't never", "isn't never", "not never"], answer: "A", order: 9 },
      { text: "I ___ (70%) read before bed.", options: ["Never", "Often", "Always", "Hardly ever"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "Identify the mistake: 'I always am happy.'", options: ["Always should be after AM", "No mistake", "Always should be at the end", "Happy should be before AM"], answer: "A", order: 1 },
      { text: "He ___ forgets his keys. (0%)", options: ["often", "always", "never", "sometimes"], answer: "C", order: 2 },
      { text: "We ___ (90%) visit our grandparents.", options: ["sometimes", "usually", "never", "often"], answer: "B", order: 3 },
      { text: "Which is correct?", options: ["She usually speaks English", "She speaks usually English", "Usually she speak English", "She is usually speaks English"], answer: "A", order: 4 },
      { text: "I ___ (30%) Go to the park.", options: ["Always", "Sometimes", "Often", "Never"], answer: "B", order: 5 },
      { text: "They ___ (negative) go to bed early.", options: ["never", "often", "always", "hardly ever"], answer: "D", order: 6 },
      { text: "Place the adverb: (Sometimes) He plays the piano.", options: ["He sometimes plays", "Sometimes he is plays", "He plays sometimes", "He is sometimes play"], answer: "A", order: 7 },
      { text: "How often ____ you go to the gym?", options: ["does", "are", "do", "is"], answer: "C", order: 8 },
      { text: "She ___ (0%) eats candy.", options: ["never", "always", "sometimes", "usually"], answer: "A", order: 9 },
      { text: "'Hardly ever' means:", options: ["Casi siempre", "Casi nunca", "A veces", "Nunca"], answer: "B", order: 10 }
    ]
  },
  c4: {
    ex: [
      { text: "What day comes after Monday?", options: ["Wednesday", "Tuesday", "Friday", "Sunday"], answer: "B", order: 1 },
      { text: "December is in ___.", options: ["Spring", "Summer", "Winter", "Autumn"], answer: "C", order: 2 },
      { text: "We have English class ___ Monday.", options: ["at", "in", "on", "by"], answer: "C", order: 3 },
      { text: "My birthday is ___ October.", options: ["on", "in", "at", "for"], answer: "B", order: 4 },
      { text: "Which month has 28 days?", options: ["January", "February", "March", "April"], answer: "B", order: 5 },
      { text: "The summer months in the northern hemisphere are:", options: ["June, July, August", "December, January", "March, April", "September"], answer: "A", order: 6 },
      { text: "What is the third day of the week?", options: ["Monday", "Tuesday", "Wednesday", "Thursday"], answer: "C", order: 7 },
      { text: "Autumn is also called:", options: ["Spring", "Fall", "Summer", "Winter"], answer: "B", order: 8 },
      { text: "___ is the first month of the year.", options: ["December", "January", "June", "May"], answer: "B", order: 9 },
      { text: "The weekend is:", options: ["Monday and Tuesday", "Saturday and Sunday", "Wednesday and Thursday", "Friday"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "Complete: ___ Friday, I visit my mom.", options: ["In", "On", "At", "For"], answer: "B", order: 1 },
      { text: "Which season is the coldest?", options: ["Spring", "Summer", "Autumn", "Winter"], answer: "D", order: 2 },
      { text: "Spelling check: Which is correct?", options: ["monday", "Monday", "mOnday", "Mun-day"], answer: "B", order: 3 },
      { text: "Halloween is in ___.", options: ["November", "October", "January", "July"], answer: "B", order: 4 },
      { text: "Christmas is in ___ (Season in Peru).", options: ["Winter", "Summer", "Spring", "Autumn"], answer: "B", order: 5 },
      { text: "How many months are in a year?", options: ["7", "10", "12", "52"], answer: "C", order: 6 },
      { text: "Which day is between Friday and Sunday?", options: ["Saturday", "Thursday", "Wednesday", "Tuesday"], answer: "A", order: 7 },
      { text: "The school year in Peru usually starts in ___.", options: ["January", "March", "August", "December"], answer: "B", order: 8 },
      { text: "Flowers grow in ___.", options: ["Spring", "Winter", "Summer", "Autumn"], answer: "A", order: 9 },
      { text: "Complete: ___ July, it is cold.", options: ["On", "In", "At", "By"], answer: "B", order: 10 }
    ]
  },
  c5: {
    ex: [
      { text: "I like ___ video games.", options: ["play", "playing", "to playies", "played"], answer: "B", order: 1 },
      { text: "She loves ___.", options: ["cook", "cooks", "cooking", "cooked"], answer: "C", order: 2 },
      { text: "We enjoy ___ to music.", options: ["listen", "listening", "to listun", "listened"], answer: "B", order: 3 },
      { text: "They hate ___ homework.", options: ["do", "doing", "does", "did"], answer: "B", order: 4 },
      { text: "I don't like ___.", options: ["dance", "dancing", "dances", "danced"], answer: "B", order: 5 },
      { text: "Does she like painting?", options: ["Yes, she likes", "Yes, she does", "No, she not like", "Yes, she like"], answer: "B", order: 6 },
      { text: "'Hate' means:", options: ["Gustar", "Amar", "Odiar", "Disfrutar"], answer: "C", order: 7 },
      { text: "He likes ___ basketball.", options: ["play", "playing", "plays", "played"], answer: "B", order: 8 },
      { text: "Do you like cooking?", options: ["Yes, I do", "Yes, I am", "No, I doesn't", "Yes, I am like"], answer: "A", order: 9 },
      { text: "We don't enjoy ___ horror movies.", options: ["watch", "watchs", "watching", "watched"], answer: "C", order: 10 }
    ],
    exam: [
      { text: "Which sentence is correct?", options: ["She like singing", "She likes singing", "She likes sing", "She like sing"], answer: "B", order: 1 },
      { text: "I ___ (love) swimming.", options: ["loves", "love", "loving", "lover"], answer: "B", order: 2 },
      { text: "They ___ (negative) like running.", options: ["don't", "doesn't", "isn't", "not"], answer: "A", order: 3 },
      { text: "What is your hobby? My hobby is ___.", options: ["draw", "drawing", "draws", "to drawies"], answer: "B", order: 4 },
      { text: "Translate: 'A ella le gusta bailar'", options: ["She likes dancing", "She like dancing", "She is like dancing", "Her like dancing"], answer: "A", order: 5 },
      { text: "Do they enjoy traveling?", options: ["Yes, they do", "Yes, they are", "No, they doesn't", "Yes, they enjoy"], answer: "A", order: 6 },
      { text: "My father ___ (hate) cleaning.", options: ["hating", "hates", "hateing", "hates cleaning"], answer: "B", order: 7 },
      { text: "We like ___ in the lake.", options: ["swimming", "swim", "swimes", "swiming"], answer: "A", order: 8 },
      { text: "Do you like English? Yes, I ___.", options: ["love it", "likes", "am like", "do"], answer: "D", order: 9 },
      { text: "She ___ (negative) enjoy shopping.", options: ["don't", "doesn't", "isn't", "not"], answer: "B", order: 10 }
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
    console.log('🚀 Iniciando Carga de Inglés Semana 2: DAILY ROUTINE...');
    
    await updateLesson(client, 2, 1, THEORIES.c1, 'Class 1: My Daily Routine: Habitual Actions', QUESTIONS.c1);
    await updateLesson(client, 2, 2, THEORIES.c2, 'Class 2: Third Person Rules: He, She, It (S/ES)', QUESTIONS.c2);
    await updateLesson(client, 2, 3, THEORIES.c3, 'Class 3: How often? Adverbs of Frequency', QUESTIONS.c3);
    await updateLesson(client, 2, 4, THEORIES.c4, 'Class 4: The Calendar: Days, Months & Seasons', QUESTIONS.c4);
    await updateLesson(client, 2, 5, THEORIES.c5, 'Class 5: Hobbies: Expressing Likes & Dislikes', QUESTIONS.c5);

    console.log('✅ INGLÉS SEMANA 2 COMPLETADA CON ÉXITO.');
  } catch (err) {
    console.error('❌ Error general durante el proceso:', err.message);
  } finally {
    client.release();
    await pool.end();
  }
}

populate();
