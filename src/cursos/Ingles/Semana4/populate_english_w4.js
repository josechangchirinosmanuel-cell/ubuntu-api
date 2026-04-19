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
        <h2 style="color: #0891b2; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 4px solid #cffafe; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">🎬</span> Class 1: Present Continuous – What are you doing RIGHT NOW?
        </h2>

        <p style="font-size: 1.15rem; margin-bottom: 2rem;">
            El <strong>Present Continuous</strong> (también llamado Present Progressive) se usa para hablar de acciones que están ocurriendo <strong>en este momento</strong>, justo ahora.
        </p>

        <div style="background: #ecfeff; border-radius: 24px; padding: 2.5rem; margin-bottom: 3rem; border: 1px solid #67e8f9;">
            <h3 style="color: #155e75; margin-top: 0; text-align: center; font-size: 1.5rem;">📐 Formula</h3>
            <p style="text-align: center; font-size: 1.3rem; font-weight: bold; margin-bottom: 0;">
                Subject + <span style="color: #0891b2;">am / is / are</span> + Verb<span style="color: #0891b2;">-ING</span>
            </p>
        </div>

        <div style="background: #fff; border: 1px solid #e2e8f0; border-radius: 24px; overflow: hidden; margin-bottom: 3rem; box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1);">
            <table style="width: 100%; border-collapse: collapse; text-align: left;">
                <thead>
                    <tr style="background: #0891b2; color: white;">
                        <th style="padding: 1rem;">Subject</th>
                        <th style="padding: 1rem;">To Be</th>
                        <th style="padding: 1rem;">Verb + ING</th>
                        <th style="padding: 1rem;">Example</th>
                    </tr>
                </thead>
                <tbody>
                    <tr style="border-bottom: 1px solid #f1f5f9;">
                        <td style="padding: 1rem;">I</td><td style="padding: 1rem;"><strong>am</strong></td><td style="padding: 1rem;">eating</td><td style="padding: 1rem;">I am eating lunch.</td>
                    </tr>
                    <tr style="border-bottom: 1px solid #f1f5f9; background: #f0fdfa;">
                        <td style="padding: 1rem;">He / She / It</td><td style="padding: 1rem;"><strong>is</strong></td><td style="padding: 1rem;">reading</td><td style="padding: 1rem;">She is reading a book.</td>
                    </tr>
                    <tr>
                        <td style="padding: 1rem;">You / We / They</td><td style="padding: 1rem;"><strong>are</strong></td><td style="padding: 1rem;">playing</td><td style="padding: 1rem;">They are playing soccer.</td>
                    </tr>
                </tbody>
            </table>
        </div>

        <div style="background: #1e293b; color: white; padding: 2.5rem; border-radius: 20px;">
            <h4 style="color: #22d3ee; margin-top: 0;">🔤 Spelling Rules for -ING</h4>
            <ul style="margin-bottom: 0;">
                <li style="margin-bottom: 0.8rem;"><strong>General:</strong> Add -ing → play → play<strong>ing</strong></li>
                <li style="margin-bottom: 0.8rem;"><strong>Ends in silent -e:</strong> Remove -e, add -ing → mak<strong>e</strong> → mak<strong>ing</strong></li>
                <li style="margin-bottom: 0.8rem;"><strong>Short vowel + consonant:</strong> Double the last letter → ru<strong>n</strong> → ru<strong>nn</strong>ing</li>
                <li><strong>Ends in -ie:</strong> Change to -y → die → d<strong>y</strong>ing</li>
            </ul>
        </div>
    </div>
  `,
  c2: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #1e293b; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #7c3aed; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 4px solid #ddd6fe; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">⚔️</span> Class 2: Present Simple vs. Present Continuous
        </h2>

        <p style="font-size: 1.15rem; margin-bottom: 2rem;">
            Estos dos tiempos verbales parecen similares, pero tienen usos muy diferentes. Aprender a distinguirlos es clave para hablar correctamente.
        </p>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; margin-bottom: 3rem;">
            <div style="padding: 2.5rem; background: #f5f3ff; border-radius: 24px; border-top: 10px solid #7c3aed;">
                <h4 style="color: #5b21b6; margin-top: 0; font-size: 1.3rem;">Present Simple</h4>
                <p><strong>Rutinas, hábitos, verdades.</strong></p>
                <p style="font-style: italic;">I <strong>play</strong> soccer every Saturday.</p>
                <p style="font-size: 0.95rem; color: #64748b;">🔑 Keywords: always, usually, every day, never, often.</p>
            </div>
            <div style="padding: 2.5rem; background: #ecfeff; border-radius: 24px; border-top: 10px solid #0891b2;">
                <h4 style="color: #155e75; margin-top: 0; font-size: 1.3rem;">Present Continuous</h4>
                <p><strong>Acciones en este momento.</strong></p>
                <p style="font-style: italic;">I <strong>am playing</strong> soccer right now.</p>
                <p style="font-size: 0.95rem; color: #64748b;">🔑 Keywords: now, right now, at the moment, today, look!</p>
            </div>
        </div>

        <div style="background: #1e293b; color: white; padding: 2.5rem; border-radius: 20px;">
            <h4 style="color: #a78bfa; margin-top: 0;">⚠️ Common Mistake:</h4>
            <p style="margin-bottom: 5px;">❌ <s>"I am study English every day."</s></p>
            <p style="margin-bottom: 0;">✅ "I <strong>study</strong> English every day." (Rutina = Simple)</p>
        </div>
    </div>
  `,
  c3: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #1e293b; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #059669; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 4px solid #a7f3d0; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">💪</span> Class 3: Modal Verb "CAN" – Abilities & Possibilities
        </h2>

        <p style="font-size: 1.15rem; margin-bottom: 2rem;">
            <strong>Can</strong> es un verbo modal que usamos para expresar habilidad (algo que sabes hacer) o posibilidad. Es igual para todos los sujetos — no cambia.
        </p>

        <div style="background: #f0fdf4; border-radius: 24px; padding: 2.5rem; margin-bottom: 3rem; border: 1px solid #86efac;">
            <h3 style="color: #166534; margin-top: 0;">Rules of "CAN"</h3>
            <ul style="padding-left: 1.5rem;">
                <li style="margin-bottom: 1rem;"><strong>Affirmative:</strong> Subject + <strong>can</strong> + verb (base form). <br/><i>"She <strong>can</strong> swim."</i></li>
                <li style="margin-bottom: 1rem;"><strong>Negative:</strong> Subject + <strong>can't</strong> (cannot) + verb. <br/><i>"I <strong>can't</strong> drive."</i></li>
                <li><strong>Question:</strong> <strong>Can</strong> + subject + verb? <br/><i>"<strong>Can</strong> you play the guitar?"</i></li>
            </ul>
        </div>

        <div style="background: #1e293b; color: white; border-radius: 20px; padding: 2.5rem;">
            <h4 style="color: #4ade80; margin-top: 0;">💡 Important: No "S" with CAN!</h4>
            <p style="margin-bottom: 5px;">❌ <s>"She cans swim."</s></p>
            <p style="margin-bottom: 5px;">❌ <s>"He can swims."</s></p>
            <p style="margin-bottom: 0;">✅ "She <strong>can</strong> swim." / "He <strong>can</strong> swim."</p>
        </div>
    </div>
  `,
  c4: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #1e293b; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #ea580c; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 4px solid #ffedd5; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">🎨</span> Class 4: Describing People – Adjectives
        </h2>

        <p style="font-size: 1.15rem; margin-bottom: 2rem;">
            En inglés, los adjetivos se colocan <strong>antes</strong> del sustantivo, a diferencia del español. Aprenderemos a describir a las personas física y emocionalmente.
        </p>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; margin-bottom: 3rem;">
            <div style="padding: 2.5rem; background: #fff7ed; border-radius: 24px; border-top: 10px solid #ea580c;">
                <h4 style="color: #9a3412; margin-top: 0; font-size: 1.3rem;">Physical Appearance</h4>
                <ul style="padding-left: 1.5rem;">
                    <li><strong>Tall</strong> / Short (Alto / Bajo)</li>
                    <li><strong>Thin</strong> / Fat (Delgado / Gordo)</li>
                    <li><strong>Young</strong> / Old (Joven / Viejo)</li>
                    <li><strong>Curly</strong> / Straight hair (Cabello rizado / Liso)</li>
                    <li><strong>Blue / Brown / Green</strong> eyes</li>
                </ul>
            </div>
            <div style="padding: 2.5rem; background: #f8fafc; border-radius: 24px; border-top: 10px solid #64748b;">
                <h4 style="color: #1e293b; margin-top: 0; font-size: 1.3rem;">Personality Traits</h4>
                <ul style="padding-left: 1.5rem;">
                    <li><strong>Friendly</strong> / Unfriendly (Amigable)</li>
                    <li><strong>Funny</strong> / Serious (Divertido / Serio)</li>
                    <li><strong>Shy</strong> / Outgoing (Tímido / Extrovertido)</li>
                    <li><strong>Smart</strong> / Intelligent (Inteligente)</li>
                    <li><strong>Kind</strong> / Mean (Amable / Malo)</li>
                </ul>
            </div>
        </div>

        <div style="background: #1e293b; color: white; padding: 2.5rem; border-radius: 20px;">
            <h4 style="color: #fb923c; margin-top: 0;">Word Order Rule</h4>
            <p style="margin-bottom: 5px;">In English: <strong>Adjective + Noun</strong></p>
            <p style="margin-bottom: 5px;">✅ "She is a <strong>tall</strong> girl." (Ella es una chica alta).</p>
            <p style="margin-bottom: 0;">❌ <s>"She is a girl tall."</s></p>
        </div>
    </div>
  `,
  c5: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #1e293b; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #16a34a; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 4px solid #bbf7d0; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">🏆</span> Class 5: Month Review & Comprehensive Assessment
        </h2>

        <p style="font-size: 1.15rem; margin-bottom: 2rem;">
            ¡Felicidades! 🎉 Has completado 4 semanas de Inglés. En esta última clase repasaremos todo lo aprendido para afianzar tu conocimiento.
        </p>

        <div style="background: linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%); border-radius: 24px; padding: 2.5rem; border: 1px solid #86efac; margin-bottom: 3rem;">
            <h3 style="color: #166534; margin-top: 0;">📋 Summary of Topics</h3>
            <ul style="padding-left: 1.5rem; font-size: 1.1rem;">
                <li style="margin-bottom: 0.5rem;"><strong>Week 1:</strong> Greetings, Verb To-Be, Numbers, Pronouns & Possessives.</li>
                <li style="margin-bottom: 0.5rem;"><strong>Week 2:</strong> Present Simple, 3rd Person, Adverbs of Frequency, Calendar, Hobbies.</li>
                <li style="margin-bottom: 0.5rem;"><strong>Week 3:</strong> There is/are, Prepositions, House, City, Demonstratives.</li>
                <li><strong>Week 4:</strong> Present Continuous, Simple vs. Continuous, CAN, Adjectives.</li>
            </ul>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; margin-bottom: 3rem;">
            <div style="padding: 2rem; background: #f5f3ff; border-radius: 20px; border-left: 8px solid #7c3aed;">
                <h4 style="color: #5b21b6; margin-top: 0;">Key Grammar</h4>
                <p style="margin-bottom: 0;">To Be, Present Simple, Present Continuous, Can, There is/are, Prepositions, Demonstratives.</p>
            </div>
            <div style="padding: 2rem; background: #ecfeff; border-radius: 20px; border-left: 8px solid #0891b2;">
                <h4 style="color: #155e75; margin-top: 0;">Key Vocabulary</h4>
                <p style="margin-bottom: 0;">Greetings, Numbers, Days, Months, House rooms, City places, Hobbies, Physical descriptions.</p>
            </div>
        </div>

        <div style="background: #1e293b; color: white; padding: 2.5rem; border-radius: 24px; text-align: center;">
            <h3 style="color: #4ade80; margin-top: 0;">🌟 Congratulations!</h3>
            <p style="margin-bottom: 0; font-size: 1.1rem;">You now have the <strong>foundations</strong> of English. Keep practicing every day, listen to music in English, and don't be afraid to make mistakes — that's how we learn! 🚀</p>
        </div>
    </div>
  `
};

const QUESTIONS = {
  c1: {
    ex: [
      { text: "She ___ (read) a book right now.", options: ["reads", "is reading", "read", "are reading"], answer: "B", order: 1 },
      { text: "I ___ (eat) breakfast at the moment.", options: ["eat", "eats", "am eating", "eating"], answer: "C", order: 2 },
      { text: "They ___ (play) soccer now.", options: ["play", "plays", "is playing", "are playing"], answer: "D", order: 3 },
      { text: "He ___ (watch) TV right now.", options: ["watch", "is watching", "are watching", "watches"], answer: "B", order: 4 },
      { text: "We ___ (study) English today.", options: ["study", "studies", "are studying", "is studying"], answer: "C", order: 5 },
      { text: "Look! The baby ___ (sleep).", options: ["sleeps", "is sleeping", "sleep", "are sleeping"], answer: "B", order: 6 },
      { text: "What is the -ING form of 'make'?", options: ["makeing", "making", "makking", "mading"], answer: "B", order: 7 },
      { text: "What is the -ING form of 'run'?", options: ["runing", "running", "runeing", "runinng"], answer: "B", order: 8 },
      { text: "She ___ (not / work) today.", options: ["isn't working", "aren't working", "doesn't working", "not working"], answer: "A", order: 9 },
      { text: "___ you listening to me?", options: ["Do", "Does", "Are", "Is"], answer: "C", order: 10 }
    ],
    exam: [
      { text: "What is the -ING form of 'write'?", options: ["writeing", "writting", "writing", "writhing"], answer: "C", order: 1 },
      { text: "What is the -ING form of 'swim'?", options: ["swiming", "swimming", "swimmng", "swimeing"], answer: "B", order: 2 },
      { text: "They ___ (not / dance) right now.", options: ["isn't dancing", "aren't dancing", "don't dancing", "doesn't dancing"], answer: "B", order: 3 },
      { text: "Is he sleeping? No, ___.", options: ["he not", "he isn't", "he aren't", "he doesn't"], answer: "B", order: 4 },
      { text: "My mom ___ (cook) dinner at the moment.", options: ["cooks", "cooking", "is cooking", "are cooking"], answer: "C", order: 5 },
      { text: "___ they doing homework? Yes, they are.", options: ["Do", "Does", "Is", "Are"], answer: "D", order: 6 },
      { text: "What is the -ING form of 'sit'?", options: ["siting", "sitting", "siteing", "sitteng"], answer: "B", order: 7 },
      { text: "Right now, I ___ (listen) to music.", options: ["listen", "am listening", "listens", "listening"], answer: "B", order: 8 },
      { text: "The kids ___ (not / eat) candy.", options: ["isn't eating", "aren't eating", "don't eating", "doesn't eat"], answer: "B", order: 9 },
      { text: "What is the -ING form of 'die'?", options: ["dieing", "dying", "diing", "dyeing"], answer: "B", order: 10 }
    ]
  },
  c2: {
    ex: [
      { text: "I ___ (play) soccer every Saturday. (habit)", options: ["am playing", "play", "plays", "playing"], answer: "B", order: 1 },
      { text: "Look! He ___ (run) very fast! (now)", options: ["runs", "run", "is running", "running"], answer: "C", order: 2 },
      { text: "She ___ (drink) coffee every morning. (routine)", options: ["is drinking", "drinks", "drink", "drinking"], answer: "B", order: 3 },
      { text: "Right now, we ___ (watch) a movie.", options: ["watch", "watches", "are watching", "watching"], answer: "C", order: 4 },
      { text: "My dad ___ (work) from Monday to Friday. (routine)", options: ["is working", "works", "work", "working"], answer: "B", order: 5 },
      { text: "Be quiet! The baby ___ (sleep). (now)", options: ["sleeps", "is sleeping", "sleep", "sleeping"], answer: "B", order: 6 },
      { text: "I ___ (not/like) spiders. (general)", options: ["am not liking", "don't like", "doesn't like", "not liking"], answer: "B", order: 7 },
      { text: "They ___ (study) for the exam at the moment.", options: ["study", "are studying", "studies", "studying"], answer: "B", order: 8 },
      { text: "Water ___ (boil) at 100°C. (fact)", options: ["is boiling", "boils", "boil", "boiling"], answer: "B", order: 9 },
      { text: "She ___ (talk) on the phone right now.", options: ["talks", "is talking", "talk", "talking"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "Which keyword signals Present Continuous?", options: ["Every day", "Usually", "Right now", "Never"], answer: "C", order: 1 },
      { text: "Which keyword signals Present Simple?", options: ["At the moment", "Look!", "Now", "Always"], answer: "D", order: 2 },
      { text: "Choose the correct one: 'He ___ TV every evening.'", options: ["is watching", "watches", "watch", "watching"], answer: "B", order: 3 },
      { text: "Choose: 'Listen! Someone ___ the piano.'", options: ["plays", "play", "is playing", "playing"], answer: "C", order: 4 },
      { text: "Find the error: 'She is go to school every day.'", options: ["'is go' should be 'goes'", "'is go' should be 'is going'", "No error", "'every day' should be 'now'"], answer: "A", order: 5 },
      { text: "I ___ (not/understand) this question. (general)", options: ["am not understanding", "don't understand", "doesn't understand", "not understanding"], answer: "B", order: 6 },
      { text: "Today, the teacher ___ (wear) a blue shirt.", options: ["wears", "is wearing", "wear", "wearing"], answer: "B", order: 7 },
      { text: "The earth ___ (go) around the sun. (fact)", options: ["is going", "goes", "go", "going"], answer: "B", order: 8 },
      { text: "Shh! I ___ (try) to concentrate right now.", options: ["try", "am trying", "tries", "trying"], answer: "B", order: 9 },
      { text: "We usually ___ (eat) lunch at 1 PM.", options: ["are eating", "eat", "eats", "eating"], answer: "B", order: 10 }
    ]
  },
  c3: {
    ex: [
      { text: "She ___ swim very well.", options: ["cans", "can", "can to", "canning"], answer: "B", order: 1 },
      { text: "I ___ (negative) drive a car.", options: ["can't", "don't can", "not can", "cann't"], answer: "A", order: 2 },
      { text: "___ you speak English?", options: ["Do can", "Can", "Are can", "Does can"], answer: "B", order: 3 },
      { text: "He ___ play the guitar and the piano.", options: ["cans", "can", "is can", "canes"], answer: "B", order: 4 },
      { text: "Can she cook? Yes, she ___.", options: ["cans", "can", "does", "is"], answer: "B", order: 5 },
      { text: "They ___ (negative) come to the party.", options: ["can not", "can't", "cannot", "All are correct"], answer: "D", order: 6 },
      { text: "My little sister ___ read yet.", options: ["can", "cans", "can't", "don't can"], answer: "C", order: 7 },
      { text: "Can you help me? No, I ___.", options: ["can't", "don't", "am not", "doesn't"], answer: "A", order: 8 },
      { text: "We ___ see the mountains from here.", options: ["cans", "can", "are can", "do can"], answer: "B", order: 9 },
      { text: "Birds ___ fly.", options: ["cans", "can", "can to", "canning"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "Which is correct?", options: ["She cans dance", "She can dances", "She can dance", "She can to dance"], answer: "C", order: 1 },
      { text: "Can a fish walk? No, it ___.", options: ["don't", "doesn't", "can't", "isn't"], answer: "C", order: 2 },
      { text: "___ your father cook?", options: ["Does can", "Can", "Is can", "Do can"], answer: "B", order: 3 },
      { text: "We ___ (negative) speak Chinese.", options: ["can't", "don't can", "cans not", "not can"], answer: "A", order: 4 },
      { text: "Translate: '¿Puedes nadar?'", options: ["Do you can swim?", "Can you swim?", "You can swim?", "Are you can swim?"], answer: "B", order: 5 },
      { text: "My grandmother ___ use the computer.", options: ["can", "cans", "can to", "is can"], answer: "A", order: 6 },
      { text: "Babies ___ (negative) talk.", options: ["can't", "don't can", "not can", "cans not"], answer: "A", order: 7 },
      { text: "Can they play basketball? Yes, ___.", options: ["they cans", "they can", "they does", "they are"], answer: "B", order: 8 },
      { text: "I ___ touch my toes! (I have the ability)", options: ["can", "am", "do", "have"], answer: "A", order: 9 },
      { text: "Penguins ___ (negative) fly, but they ___ swim.", options: ["can't / can", "don't / do", "aren't / are", "haven't / have"], answer: "A", order: 10 }
    ]
  },
  c4: {
    ex: [
      { text: "She is a ___ girl. (alta)", options: ["short", "tall", "old", "fat"], answer: "B", order: 1 },
      { text: "He has ___ hair. (rizado)", options: ["straight", "curly", "long", "short"], answer: "B", order: 2 },
      { text: "My sister is very ___. (amigable)", options: ["shy", "mean", "friendly", "ugly"], answer: "C", order: 3 },
      { text: "The opposite of 'tall' is:", options: ["big", "short", "thin", "old"], answer: "B", order: 4 },
      { text: "She has blue ___.", options: ["hair", "nose", "eyes", "mouth"], answer: "C", order: 5 },
      { text: "My grandfather is ___. (viejo)", options: ["young", "old", "new", "short"], answer: "B", order: 6 },
      { text: "He is very ___. He makes everyone laugh. (divertido)", options: ["serious", "shy", "funny", "quiet"], answer: "C", order: 7 },
      { text: "The correct order is:", options: ["A girl tall", "A tall girl", "Girl a tall", "Tall a girl"], answer: "B", order: 8 },
      { text: "She is a ___ person. (inteligente)", options: ["smart", "fat", "ugly", "old"], answer: "A", order: 9 },
      { text: "'Kind' means:", options: ["Malo", "Inteligente", "Amable/Bueno", "Alto"], answer: "C", order: 10 }
    ],
    exam: [
      { text: "The opposite of 'young' is:", options: ["New", "Old", "Short", "Thin"], answer: "B", order: 1 },
      { text: "The opposite of 'friendly' is:", options: ["Happy", "Unfriendly", "Funny", "Short"], answer: "B", order: 2 },
      { text: "He has ___ straight brown hair.", options: ["a", "an", "—(nothing)", "the"], answer: "C", order: 3 },
      { text: "She is ___ and ___. (delgada y alta)", options: ["thin and tall", "fat and short", "thin and short", "tall and fat"], answer: "A", order: 4 },
      { text: "Describe: 'Carlos tiene ojos verdes.'", options: ["Carlos has green eyes", "Carlos have green eyes", "Carlos is green eyes", "Carlos has eyes green"], answer: "A", order: 5 },
      { text: "'Shy' means:", options: ["Enojado", "Tímido", "Fuerte", "Alto"], answer: "B", order: 6 },
      { text: "Which is a personality adjective?", options: ["Tall", "Funny", "Curly", "Blonde"], answer: "B", order: 7 },
      { text: "Which is a physical adjective?", options: ["Kind", "Smart", "Thin", "Brave"], answer: "C", order: 8 },
      { text: "She is ___. She doesn't talk much.", options: ["Outgoing", "Quiet", "Funny", "Talkative"], answer: "B", order: 9 },
      { text: "My brother is very ___. He helps everyone.", options: ["mean", "lazy", "generous", "selfish"], answer: "C", order: 10 }
    ]
  },
  c5: {
    ex: [
      { text: "Complete: She ___ a doctor. (To Be)", options: ["are", "am", "is", "be"], answer: "C", order: 1 },
      { text: "I ___ (wake up) at 6:00 AM every day. (Simple)", options: ["am waking up", "wake up", "wakes up", "waking up"], answer: "B", order: 2 },
      { text: "___ a library near here? (Existence)", options: ["Is there", "Are there", "There is", "Have"], answer: "A", order: 3 },
      { text: "She ___ (read) a book right now. (Continuous)", options: ["reads", "is reading", "read", "reading"], answer: "B", order: 4 },
      { text: "He ___ play the piano. (Ability)", options: ["cans", "can", "is can", "do can"], answer: "B", order: 5 },
      { text: "My phone is ___ the table. (Preposition)", options: ["in", "on", "between", "under"], answer: "B", order: 6 },
      { text: "___ is my book. (Near, singular)", options: ["That", "Those", "This", "These"], answer: "C", order: 7 },
      { text: "She ___ (go) to school every day. (3rd person)", options: ["go", "goes", "going", "goed"], answer: "B", order: 8 },
      { text: "I ___ (never / eat) sushi.", options: ["never eat", "eat never", "am never eat", "never eats"], answer: "A", order: 9 },
      { text: "___ car is red. (Possessive – my)", options: ["I", "Me", "My", "Mine"], answer: "C", order: 10 }
    ],
    exam: [
      { text: "Which is Present Simple?", options: ["She is running", "She runs every day", "She can run", "Is she running?"], answer: "B", order: 1 },
      { text: "Which is Present Continuous?", options: ["He plays soccer", "He can play", "He is playing soccer", "He plays every day"], answer: "C", order: 2 },
      { text: "Complete: ___ two cats in my house.", options: ["There is", "There are", "Have", "Is there"], answer: "B", order: 3 },
      { text: "Where is the bank? It's ___ the school.", options: ["next", "next to", "between to", "front"], answer: "B", order: 4 },
      { text: "___ she speak French? (CAN)", options: ["Does can", "Can", "Is", "Do"], answer: "B", order: 5 },
      { text: "He ___ (not/like) homework. (Simple Negative)", options: ["isn't liking", "don't like", "doesn't like", "not likes"], answer: "C", order: 6 },
      { text: "Translate: 'Ella tiene cabello largo.'", options: ["She has long hair", "She have long hair", "She is long hair", "She haves long hair"], answer: "A", order: 7 },
      { text: "I ___ (usually / take) a shower at 7.", options: ["usually take", "take usually", "am usually taking", "do usually take"], answer: "A", order: 8 },
      { text: "What day comes after Wednesday?", options: ["Friday", "Tuesday", "Thursday", "Monday"], answer: "C", order: 9 },
      { text: "She loves ___. (Singing)", options: ["sing", "sings", "singing", "singed"], answer: "C", order: 10 }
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
    console.log('🚀 Iniciando Carga de Inglés Semana 4: ACTIONS & ABILITIES...');
    
    await updateLesson(client, 4, 1, THEORIES.c1, 'Class 1: Present Continuous – Actions Happening Now!', QUESTIONS.c1);
    await updateLesson(client, 4, 2, THEORIES.c2, 'Class 2: The Big Battle: Simple vs. Continuous', QUESTIONS.c2);
    await updateLesson(client, 4, 3, THEORIES.c3, 'Class 3: I Can Do It! Modal Verb CAN', QUESTIONS.c3);
    await updateLesson(client, 4, 4, THEORIES.c4, 'Class 4: Describing People: Adjectives', QUESTIONS.c4);
    await updateLesson(client, 4, 5, THEORIES.c5, 'Class 5: Month Review & Final Assessment', QUESTIONS.c5);

    console.log('✅ INGLÉS SEMANA 4 COMPLETADA CON ÉXITO.');
  } catch (err) {
    console.error('❌ Error general durante el proceso:', err.message);
  } finally {
    client.release();
    await pool.end();
  }
}

populate();
