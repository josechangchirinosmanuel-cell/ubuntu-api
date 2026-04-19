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
        <h2 style="color: #4f46e5; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 4px solid #c7d2fe; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">🏠</span> Class 1: Existence: There is / There are
        </h2>
        
        <p style="font-size: 1.15rem; margin-bottom: 2rem;">
            En inglés, para decir que algo "hay" o "existe", usamos <strong>There is</strong> y <strong>There are</strong>. No uses el verbo "Have" para esto.
        </p>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; margin-bottom: 3rem;">
            <div style="padding: 2.5rem; background: #eef2ff; border-radius: 24px; border-top: 10px solid #4f46e5;">
                <h4 style="color: #3730a3; margin-top: 0; font-size: 1.4rem;">Singular: There is</h4>
                <p>Se usa para una sola cosa o persona.</p>
                <p style="font-style: italic;">"<strong>There is</strong> a book on the desk."</p>
                <p style="font-style: italic;">"<strong>There isn't</strong> a TV here."</p>
            </div>
            <div style="padding: 2.5rem; background: #f8fafc; border-radius: 24px; border-top: 10px solid #94a3b8;">
                <h4 style="color: #1e293b; margin-top: 0; font-size: 1.4rem;">Plural: There are</h4>
                <p>Se usa para dos o más cosas o personas.</p>
                <p style="font-style: italic;">"<strong>There are</strong> two dogs in the park."</p>
                <p style="font-style: italic;">"<strong>There aren't</strong> any pens."</p>
            </div>
        </div>

        <div style="background: #1e293b; color: white; padding: 2.5rem; border-radius: 20px;">
            <h4 style="color: #818cf8; margin-top: 0;">❓ Asking Questions</h4>
            <p>Solo invierte el orden:</p>
            <ul style="margin-bottom: 0;">
                <li><strong>Is there</strong> a cat? → Yes, there is / No, there isn't.</li>
                <li><strong>Are there</strong> any students? → Yes, there are / No, there aren't.</li>
            </ul>
        </div>
    </div>
  `,
  c2: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #1e293b; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #0d9488; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 4px solid #ccfbf1; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">📍</span> Class 2: Prepositions of Place
        </h2>
        
        <p style="font-size: 1.15rem; margin-bottom: 2rem;">
            Las preposiciones nos ayudan a decir exactamente dónde se encuentra un objeto en relación con otro.
        </p>

        <div style="background: #f0fdfa; border-radius: 24px; padding: 2.5rem; margin-bottom: 3rem; border: 1px solid #5eead4;">
            <h3 style="color: #0f766e; margin-top: 0;">Common Prepositions</h3>
            <ul style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; list-style: none; padding-left: 0;">
                <li style="padding: 15px; background: white; border-radius: 12px;">📥 <strong>In:</strong> Dentro de</li>
                <li style="padding: 15px; background: white; border-radius: 12px;">🔝 <strong>On:</strong> Sobre (con contacto)</li>
                <li style="padding: 15px; background: white; border-radius: 12px;">🔽 <strong>Under:</strong> Debajo de</li>
                <li style="padding: 15px; background: white; border-radius: 12px;">👥 <strong>Next to:</strong> Al lado de</li>
                <li style="padding: 15px; background: white; border-radius: 12px;">↔️ <strong>Between:</strong> En medio de (dos cosas)</li>
                <li style="padding: 15px; background: white; border-radius: 12px;">🎭 <strong>Behind:</strong> Detrás de</li>
            </ul>
        </div>

        <div style="background: #1e293b; color: white; border-radius: 20px; padding: 2.5rem;">
            <h4 style="color: #2dd4bf; margin-top: 0;">Example Sentences:</h4>
            <p>1. The keys are <strong>in</strong> my bag.</p>
            <p>2. The computer is <strong>on</strong> the desk.</p>
            <p>3. The cat is <strong>under</strong> the table.</p>
            <p style="margin-bottom: 0;">4. My house is <strong>between</strong> the park and the school.</p>
        </div>
    </div>
  `,
  c3: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #1e293b; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #ea580c; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 4px solid #ffedd5; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">🛏️</span> Class 3: Parts of the House & Furniture
        </h2>
        
        <p style="font-size: 1.15rem; margin-bottom: 2rem;">
            Aprenderemos el vocabulario necesario para describir nuestro hogar y los objetos que hay en cada habitación.
        </p>

        <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 1.5rem; margin-bottom: 3rem;">
            <div style="padding: 2rem; background: #fff7ed; border-radius: 20px; border: 1px solid #fdba74;">
                <h4 style="color: #9a3412; margin-top: 0;">The Rooms</h4>
                <ul style="font-size: 1.1rem;">
                    <li>Living room (Sala)</li>
                    <li>Kitchen (Cocina)</li>
                    <li>Bedroom (Dormitorio)</li>
                    <li>Bathroom (Baño)</li>
                    <li>Garden (Jardín)</li>
                </ul>
            </div>
            <div style="padding: 2rem; background: #f8fafc; border-radius: 20px; border: 1px solid #e2e8f0;">
                <h4 style="color: #1e293b; margin-top: 0;">Common Furniture</h4>
                <ul style="font-size: 1.1rem;">
                    <li>Bed (Cama)</li>
                    <li>Sofa / Couch (Sofá)</li>
                    <li>Fridge (Refrigeradora)</li>
                    <li>Table (Mesa)</li>
                    <li>Chair (Silla)</li>
                </ul>
            </div>
        </div>

        <div style="background: #1e293b; color: white; padding: 2.5rem; border-radius: 24px;">
            <h4 style="color: #fb923c; margin-top: 0;">Describing your house:</h4>
            <p style="margin-bottom: 0;">
                "In my <strong>bedroom</strong>, there is a big <strong>bed</strong> and a <strong>desk</strong>. There are two <strong>chairs</strong> next to the window."
            </p>
        </div>
    </div>
  `,
  c4: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #1e293b; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #0369a1; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 4px solid #bae6fd; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">🏙️</span> Class 4: In the City: Community Places
        </h2>
        
        <p style="font-size: 1.15rem; margin-bottom: 2rem;">
            ¿Dónde está el banco? ¿Hay un parque cerca? Hoy aprenderemos los lugares comunes en una ciudad o vecindario.
        </p>

        <div style="background: #f0f9ff; border-radius: 24px; padding: 2.5rem; border: 1px solid #7dd3fc; margin-bottom: 3rem;">
            <h3 style="color: #0c4a6e; margin-top: 0;">Places in Town</h3>
            <ul style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; list-style: none; padding-left: 0;">
                <li style="padding: 10px; background: white; border-radius: 10px;">🏥 <strong>Hospital:</strong> Hospital</li>
                <li style="padding: 10px; background: white; border-radius: 10px;">🏫 <strong>School:</strong> Escuela</li>
                <li style="padding: 10px; background: white; border-radius: 10px;">🏦 <strong>Bank:</strong> Banco</li>
                <li style="padding: 10px; background: white; border-radius: 10px;">🛒 <strong>Supermarket:</strong> Supermercado</li>
                <li style="padding: 10px; background: white; border-radius: 10px;">🌳 <strong>Park:</strong> Parque</li>
                <li style="padding: 10px; background: white; border-radius: 10px;">👮 <strong>Police station:</strong> Estación de policía</li>
            </ul>
        </div>

        <div style="background: #1e293b; color: white; padding: 2.5rem; border-radius: 20px;">
            <h4 style="color: #38bdf8; margin-top: 0;">❓ Asking for Directions</h4>
            <p><strong>Excuse me, where is the... ?</strong></p>
            <p style="font-style: italic;">"Excuse me, where is the hospital?"</p>
            <p style="margin-bottom: 0;">"It's <strong>behind</strong> the park."</p>
        </div>
    </div>
  `,
  c5: `
    <div style="font-family: 'Outfit', 'Inter', sans-serif; color: #1e293b; line-height: 1.8; max-width: 900px; margin: auto;">
        <h2 style="color: #be123c; font-size: 2.22rem; margin-bottom: 1.5rem; border-bottom: 4px solid #fecdd3; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 2.5rem;">👉</span> Class 5: This, That, These, Those
        </h2>
        
        <p style="font-size: 1.15rem; margin-bottom: 2rem;">
            Los <strong>Demonstrative Adjectives</strong> se usan para señalar objetos dependiendo de si están cerca o lejos, y si son uno o varios.
        </p>

        <div style="background: #fff1f2; border-radius: 24px; padding: 2.5rem; border: 1px solid #fda4af; margin-bottom: 3rem;">
            <h3 style="color: #9f1239; margin-top: 0; text-align: center;">Demonstratives Table</h3>
            <table style="width: 100%; border-collapse: collapse; background: white; border-radius: 15px; overflow: hidden;">
                <tr style="background: #be123c; color: white;">
                    <th style="padding: 15px;">Distance</th>
                    <th style="padding: 15px;">Singular (1)</th>
                    <th style="padding: 15px;">Plural (+2)</th>
                </tr>
                <tr style="border-bottom: 1px solid #fecaca;">
                    <td style="padding: 15px; font-weight: bold;">Near (Cerca)</td>
                    <td style="padding: 15px;"><strong>This</strong> (Este/a)</td>
                    <td style="padding: 15px;"><strong>These</strong> (Estos/as)</td>
                </tr>
                <tr>
                    <td style="padding: 15px; font-weight: bold;">Far (Lejos)</td>
                    <td style="padding: 15px;"><strong>That</strong> (Ese/a)</td>
                    <td style="padding: 15px;"><strong>Those</strong> (Esos/as)</td>
                </tr>
            </table>
        </div>

        <div style="background: #1e293b; color: white; padding: 2.5rem; border-radius: 20px;">
            <h4 style="color: #fb7185; margin-top: 0;">Examples:</h4>
            <p>1. <strong>This</strong> is my pen. (Lo tengo en la mano).</p>
            <p>2. <strong>That</strong> is a plane. (Está allá arriba).</p>
            <p>3. <strong>These</strong> are my shoes. (Puestos).</p>
            <p style="margin-bottom: 0;">4. <strong>Those</strong> are big trees. (A lo lejos).</p>
        </div>
    </div>
  `
};

const QUESTIONS = {
  c1: {
    ex: [
      { text: "___ a book on the table.", options: ["There are", "There is", "Have", "Has"], answer: "B", order: 1 },
      { text: "___ two apples in the fridge.", options: ["There is", "There are", "There am", "There isn't"], answer: "B", order: 2 },
      { text: "___ (negative) a cat in my room.", options: ["There aren't", "There isn't", "There not is", "There is not"], answer: "B", order: 3 },
      { text: "___ any students in the classroom?", options: ["Is there", "Are there", "There are", "Am there"], answer: "B", order: 4 },
      { text: "Is there a computer? Yes, ___.", options: ["there are", "there is", "is there", "it is"], answer: "B", order: 5 },
      { text: "___ (negative) any cookies.", options: ["There isn't", "There aren't", "There are not any", "B and C are correct"], answer: "D", order: 6 },
      { text: "___ a beautiful park near here.", options: ["There are", "There is", "Exist", "Is have"], answer: "B", order: 7 },
      { text: "Are there five cars? No, ___.", options: ["there isn't", "there aren't", "aren't there", "they aren't"], answer: "B", order: 8 },
      { text: "In my house, ___ one kitchen.", options: ["there are", "there is", "has", "is have"], answer: "B", order: 9 },
      { text: "___ any problems? No, ___.", options: ["Is there / there isn't", "Are there / there aren't", "Have there / not have", "Be there / no be"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "Choose the correct sentence:", options: ["There is three pens", "There are three pens", "There am three pens", "Have three pens"], answer: "B", order: 1 },
      { text: "___ a library in the school?", options: ["Are there", "Is there", "Am there", "There is"], answer: "B", order: 2 },
      { text: "___ (negative) a mirror in the bathroom.", options: ["There aren't", "There isn't", "Not is there", "No there is"], answer: "B", order: 3 },
      { text: "Are there many people? ___.", options: ["Yes, there are", "No, there isn't", "Yes, they are", "Yes, there is"], answer: "A", order: 4 },
      { text: "___ 12 months in a year.", options: ["There are", "There is", "Has", "Have"], answer: "A", order: 5 },
      { text: "___ a message for you.", options: ["There are", "There is", "Is have", "Am there"], answer: "B", order: 6 },
      { text: "___ (negative) any clouds in the sky.", options: ["There isn't", "There aren't", "Not are there", "It isn't"], answer: "B", order: 7 },
      { text: "Is there water? Yes, ___.", options: ["there is", "there are", "it is", "water is"], answer: "A", order: 8 },
      { text: "___ 24 hours in a day.", options: ["There is", "There are", "Has", "Have"], answer: "B", order: 9 },
      { text: "___ a mistake in the text?", options: ["Are there", "Is there", "Be there", "Have there"], answer: "B", order: 10 }
    ]
  },
  c2: {
    ex: [
      { text: "The cat is ___ the box. (Dentro)", options: ["on", "in", "under", "behind"], answer: "B", order: 1 },
      { text: "The book is ___ the table. (Sobre)", options: ["in", "at", "on", "between"], answer: "C", order: 2 },
      { text: "My shoes are ___ the bed. (Debajo)", options: ["next to", "under", "in front of", "on"], answer: "B", order: 3 },
      { text: "The bank is ___ the supermarket. (Al lado)", options: ["behind", "next to", "between", "on"], answer: "B", order: 4 },
      { text: "The chair is ___ the desk and the bed. (Entre)", options: ["next to", "behind", "between", "under"], answer: "C", order: 5 },
      { text: "Who is ___ the door? (Detrás)", options: ["in", "on", "behind", "under"], answer: "C", order: 6 },
      { text: "The TV is ___ of the sofa. (Frente a)", options: ["behind", "in front", "under", "between"], answer: "B", order: 7 },
      { text: "The coffee is ___ the cup.", options: ["on", "in", "under", "between"], answer: "B", order: 8 },
      { text: "My house is ___ to the park.", options: ["next", "behind", "under", "between"], answer: "A", order: 9 },
      { text: "There is a pen ___ my ear.", options: ["behind", "in", "under", "between"], answer: "A", order: 10 }
    ],
    exam: [
      { text: "The picture is ___ the wall.", options: ["in", "on", "at", "under"], answer: "B", order: 1 },
      { text: "The toy is ___ the car. (Debajo)", options: ["behind", "under", "next to", "on"], answer: "B", order: 2 },
      { text: "We are sitting ___ the table.", options: ["on", "at", "in", "under"], answer: "B", order: 3 },
      { text: "The pencil is ___ the two books.", options: ["next to", "between", "behind", "on"], answer: "B", order: 4 },
      { text: "My car is ___ the garage.", options: ["on", "between", "in", "under"], answer: "C", order: 5 },
      { text: "The hospital is ___ the school and the library.", options: ["next to", "between", "under", "on"], answer: "B", order: 6 },
      { text: "The dog is sleeping ___ the chair.", options: ["in", "at", "under", "between"], answer: "C", order: 7 },
      { text: "There is a fly ___ the ceiling (techo).", options: ["in", "on", "under", "between"], answer: "B", order: 8 },
      { text: "Don't stand ___ the TV! I can't see.", options: ["behind", "in front of", "under", "next to"], answer: "B", order: 9 },
      { text: "My phone is ___ my pocket.", options: ["on", "in", "between", "under"], answer: "B", order: 10 }
    ]
  },
  c3: {
    ex: [
      { text: "Where do you cook?", options: ["In the bedroom", "In the kitchen", "In the bathroom", "In the garden"], answer: "B", order: 1 },
      { text: "Where do you sleep?", options: ["In the kitchen", "In the bedroom", "In the living room", "In the bathroom"], answer: "B", order: 2 },
      { text: "You keep food cold in the ___.", options: ["Sofa", "Fridge / Refrigerator", "Bed", "Table"], answer: "B", order: 3 },
      { text: "You sit on a ___.", options: ["Bed", "Chair", "Fridge", "Sink"], answer: "B", order: 4 },
      { text: "Where do you take a shower?", options: ["In the garden", "In the bathroom", "In the bedroom", "In the kitchen"], answer: "B", order: 5 },
      { text: "A 'Dining room' is used for:", options: ["Sleeping", "Eating", "Cooking", "Washing"], answer: "B", order: 6 },
      { text: "A piece of furniture for three people is a ___.", options: ["Chair", "Sofa", "Bed", "Fridge"], answer: "B", order: 7 },
      { text: "'Living room' means:", options: ["Cocina", "Sala", "Comedor", "Baño"], answer: "B", order: 8 },
      { text: "You wash your hands in the ___.", options: ["Desk", "Sink", "Fridge", "Wardrobe"], answer: "B", order: 9 },
      { text: "You sleep on a ___.", options: ["Table", "Bed", "Chair", "Stove"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "The place where you park the car is the ___.", options: ["Kitchen", "Garage", "Garden", "Bedroom"], answer: "B", order: 1 },
      { text: "Where is the stove (cocina)?", options: ["In the bathroom", "In the kitchen", "In the attic", "In the living room"], answer: "B", order: 2 },
      { text: "A 'Wardrobe' or 'Closet' is for ___.", options: ["Food", "Clothes", "Cars", "Water"], answer: "B", order: 3 },
      { text: "'Bedside table' means:", options: ["Escritorio", "Mesa de noche", "Mesa de comedor", "Silla"], answer: "B", order: 4 },
      { text: "The 'Roof' is the ___ part of the house.", options: ["Bottom", "Top", "Side", "Inside"], answer: "B", order: 5 },
      { text: "Where do children usually play outdoors?", options: ["In the kitchen", "In the garden", "In the garage", "In the bathroom"], answer: "B", order: 6 },
      { text: "You use a ___ to see yourself.", options: ["Window", "Mirror", "Door", "Wall"], answer: "B", order: 7 },
      { text: "You study on a ___.", options: ["Bed", "Desk", "Sofa", "Stove"], answer: "B", order: 8 },
      { text: "A 'Bathroom' contains a ___.", options: ["Stove", "Shower/Toilet", "Bed", "Sofa"], answer: "B", order: 9 },
      { text: "Choose the odd one out:", options: ["Fridge", "Sofa", "Bed", "Car"], answer: "D", order: 10 }
    ]
  },
  c4: {
    ex: [
      { text: "You can buy food at the ___.", options: ["Hospital", "Supermarket", "Church", "Police station"], answer: "B", order: 1 },
      { text: "You go here when you are sick:", options: ["Park", "Hospital", "Cinema", "Bank"], answer: "B", order: 2 },
      { text: "You can get money at the ___.", options: ["School", "Bank", "Library", "Zoo"], answer: "B", order: 3 },
      { text: "A place with many trees and grass is a ___.", options: ["Supermarket", "Park", "Bank", "Police station"], answer: "B", order: 4 },
      { text: "Pupils go to ___ every day.", options: ["Airport", "School", "Mall", "Museum"], answer: "B", order: 5 },
      { text: "You can watch movies here:", options: ["Church", "Cinema / Movie Theater", "Bank", "Hospital"], answer: "B", order: 6 },
      { text: "Where do you go to pray?", options: ["School", "Church", "Zoo", "Mall"], answer: "B", order: 7 },
      { text: "A 'Libraray' is a place for ___.", options: ["Buying bread", "Reading/Borrowing books", "Watching animals", "Dancing"], answer: "B", order: 8 },
      { text: "'Drugstore' or 'Pharmacy' means:", options: ["Zapatería", "Farmacia", "Librería", "Panadería"], answer: "B", order: 9 },
      { text: "Where do you catch a bus?", options: ["At the school", "At the bus stop", "In the hospital", "In the garden"], answer: "B", order: 10 }
    ],
    exam: [
      { text: "The police work at the ___.", options: ["School", "Police station", "Bank", "Hospital"], answer: "B", order: 1 },
      { text: "You can send letters at the ___.", options: ["Post office", "Supermarket", "Cinema", "Park"], answer: "A", order: 2 },
      { text: "Where do airplanes land?", options: ["Station", "Airport", "Bus stop", "Parking"], answer: "B", order: 3 },
      { text: "A place to see wild animals is the ___.", options: ["Park", "Zoo", "Museum", "School"], answer: "B", order: 4 },
      { text: "A 'Bakery' is for buying ___.", options: ["Shoes", "Bread", "Books", "Medicine"], answer: "B", order: 5 },
      { text: "'Museum' means:", options: ["Museo", "Música", "Mesa", "Mercado"], answer: "A", order: 6 },
      { text: "Where can you go shopping for many different clothes?", options: ["Hospital", "Mall / Shopping Center", "Library", "Park"], answer: "B", order: 7 },
      { text: "The 'Town Hall' is for:", options: ["Sleeping", "Local Government/City business", "Watching movies", "Exercise"], answer: "B", order: 8 },
      { text: "A 'Bookstore' is for ___ books.", options: ["Borrowing", "Buying", "Stealing", "Burning"], answer: "B", order: 9 },
      { text: "Where do you eat at a table but outside your house?", options: ["In the park", "In a restaurant", "In the school", "In the bank"], answer: "B", order: 10 }
    ]
  },
  c5: {
    ex: [
      { text: "___ is my pen (in my hand).", options: ["That", "Those", "This", "They"], answer: "C", order: 1 },
      { text: "___ are my shoes (on my feet).", options: ["This", "These", "That", "Those"], answer: "B", order: 2 },
      { text: "Look at ___ bird in the sky (far).", options: ["this", "that", "these", "those"], answer: "B", order: 3 },
      { text: "___ are the stars (far).", options: ["These", "Those", "This", "That"], answer: "B", order: 4 },
      { text: "Is ___ your bag over there?", options: ["this", "that", "these", "those"], answer: "B", order: 5 },
      { text: "What are ___? (pointing to group near you).", options: ["these", "those", "that", "this"], answer: "A", order: 6 },
      { text: "___ is my brother (near me).", options: ["These", "This", "That", "Those"], answer: "B", order: 7 },
      { text: "___ are my parents (far from me).", options: ["These", "Those", "That", "This"], answer: "B", order: 8 },
      { text: "___ pencil is broken. (pointing far away).", options: ["This", "That", "These", "Those"], answer: "B", order: 9 },
      { text: "___ cookies are delicious! (eating them).", options: ["These", "Those", "That", "This"], answer: "A", order: 10 }
    ],
    exam: [
      { text: "Which is for Singular Near?", options: ["That", "This", "These", "Those"], answer: "B", order: 1 },
      { text: "Which is for Plural Far?", options: ["These", "Those", "This", "That"], answer: "B", order: 2 },
      { text: "___ is my house. (pointing to the other side of the street).", options: ["This", "That", "These", "Those"], answer: "B", order: 3 },
      { text: "___ people are waiting for the bus. (far).", options: ["These", "Those", "This", "That"], answer: "B", order: 4 },
      { text: "Are ___ your keys? (in your pocket).", options: ["this", "these", "that", "those"], answer: "B", order: 5 },
      { text: "___ book is interesting. (reading it).", options: ["This", "That", "These", "Those"], answer: "A", order: 6 },
      { text: "Who are ___ boys? (playing over there).", options: ["these", "those", "that", "this"], answer: "B", order: 7 },
      { text: "Give me ___ box, please. (near you).", options: ["that", "those", "this", "these"], answer: "C", order: 8 },
      { text: "___ is a beautiful day!", options: ["This", "These", "Those", "They"], answer: "A", order: 9 },
      { text: "Look! ___ is a shooting star!", options: ["This", "That", "These", "Those"], answer: "B", order: 10 }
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
    console.log('🚀 Iniciando Carga de Inglés Semana 3: MY SURROUNDINGS...');
    
    await updateLesson(client, 3, 1, THEORIES.c1, 'Class 1: Existence: Mastering There is / There are', QUESTIONS.c1);
    await updateLesson(client, 3, 2, THEORIES.c2, 'Class 2: Location: Prepositions of Place', QUESTIONS.c2);
    await updateLesson(client, 3, 3, THEORIES.c3, 'Class 3: Home Sweet Home: Parts & Furniture', QUESTIONS.c3);
    await updateLesson(client, 3, 4, THEORIES.c4, 'Class 4: Around Town: Community Places', QUESTIONS.c4);
    await updateLesson(client, 3, 5, THEORIES.c5, 'Class 5: Pointing: This, That, These, Those', QUESTIONS.c5);

    console.log('✅ INGLÉS SEMANA 3 COMPLETADA CON ÉXITO.');
  } catch (err) {
    console.error('❌ Error general durante el proceso:', err.message);
  } finally {
    client.release();
    await pool.end();
  }
}

populate();
