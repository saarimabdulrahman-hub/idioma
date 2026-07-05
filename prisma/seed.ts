import { PrismaClient } from "@prisma/client";
import { randomBytes, scryptSync } from "crypto";

const prisma = new PrismaClient();

function hashPassword(pw: string): string {
  const salt = randomBytes(16).toString("hex");
  return `${salt}:${scryptSync(pw, salt, 64).toString("hex")}`;
}

interface LessonData { title: string; videoUrl?: string; content: string; vocab: [string, string][]; exercises: { prompt: string; answer: string }[] }
interface SectionData { title: string; lessons: LessonData[] }
interface CourseData {
  instructor: { name: string; email: string };
  course: { id: string; title: string; language: string; level: string; price: number; description: string; sections: SectionData[] };
}

const COURSES: CourseData[] = [
  // ===== GERMAN A1 — Nicos Weg (DW) =====
  {
    instructor: { name: "Maria Schmidt", email: "maria@idioma.dev" },
    course: {
      id: "german-a1", title: "German A1 Complete: Nicos Weg", language: "German", level: "A1", price: 4999,
      description: "Follow Nico's story as he arrives in Germany! Master greetings, numbers, directions, shopping, family, and more through Deutsche Welle's acclaimed video course. 10 sections with real-world scenarios. Perfect for Goethe A1 exam prep.",
      sections: [
        { title: "Greetings & Introductions", lessons: [
          { videoUrl: "https://www.youtube.com/embed/4-eDoThe6qo", title: "Hallo! First Encounters",
            content: "Learn greetings: Hallo, Guten Tag, Tschüss. Introducing yourself: Ich heiße..., Ich bin..., Wie heißt du?", vocab: [["Hallo", "Hello"], ["Guten Tag", "Good day"], ["Tschüss", "Bye"], ["Ich heiße", "My name is"], ["Wie heißt du?", "What's your name?"], ["Ich bin", "I am"]], exercises: [{ prompt: "Introduce yourself in German", answer: "Hallo! Ich heiße [Name]. Ich bin [age] Jahre alt." }, { prompt: "How do you say 'Good day' formally?", answer: "Guten Tag" }] },
          { videoUrl: "https://www.youtube.com/embed/4-eDoThe6qo", title: "The German Alphabet",
            content: "A B C D E F G... plus ä, ö, ü, ß. Practice spelling your name. 'ei' = 'eye', 'ie' = 'ee', 'sch' = 'sh'.", vocab: [["das Alphabet", "alphabet"], ["buchstabieren", "to spell"], ["ä", "ae sound"], ["ö", "oe sound"], ["ü", "ue sound"], ["ß", "sharp s"]], exercises: [{ prompt: "How do you pronounce 'ie' in German?", answer: "Like 'ee' in 'see' — a long E sound" }, { prompt: "Spell 'München' in German letters", answer: "M-Ü-N-C-H-E-N" }] },
          { videoUrl: "https://www.youtube.com/embed/4-eDoThe6qo", title: "Woher kommst du? Countries & Origins",
            content: "Woher kommst du? Ich komme aus... Nationalities: Deutsch, Englisch, Französisch, Spanisch.", vocab: [["Woher kommst du?", "Where are you from?"], ["Ich komme aus", "I come from"], ["Deutschland", "Germany"], ["die Sprache", "language"], ["Englisch", "English"], ["Spanisch", "Spanish"]], exercises: [{ prompt: "Ask 'Where are you from?' in German", answer: "Woher kommst du?" }, { prompt: "Say 'I come from India'", answer: "Ich komme aus Indien." }] },
        ]},
        { title: "Numbers & Everyday Life", lessons: [
          { videoUrl: "https://www.youtube.com/embed/4-eDoThe6qo", title: "Zahlen 1-100", content: "Learn numbers 1-100: eins, zwei, drei... zwanzig, einundzwanzig... hundert. Phone numbers and age.", vocab: [["eins", "one"], ["zehn", "ten"], ["zwanzig", "twenty"], ["hundert", "hundred"], ["Wie alt bist du?", "How old are you?"], ["die Nummer", "number"]], exercises: [{ prompt: "How do you say 23 in German?", answer: "dreiundzwanzig" }, { prompt: "How do you say 87 in German?", answer: "siebenundachtzig" }] },
          { videoUrl: "https://www.youtube.com/embed/4-eDoThe6qo", title: "Shopping & Ordering Food", content: "Was kostet...? Ich hätte gern... Die Rechnung, bitte! Ordering at a café: Eine Tasse Kaffee, bitte.", vocab: [["Was kostet das?", "How much is that?"], ["Ich hätte gern", "I would like"], ["die Rechnung", "the bill"], ["das Geld", "money"], ["billig", "cheap"], ["teuer", "expensive"]], exercises: [{ prompt: "How do you ask 'How much is that?' in a shop?", answer: "Was kostet das?" }, { prompt: "Order a coffee and cake", answer: "Ich hätte gern einen Kaffee und ein Stück Kuchen, bitte." }] },
          { videoUrl: "https://www.youtube.com/embed/4-eDoThe6qo", title: "Telling Time & Daily Routine", content: "Wie spät ist es? Es ist... Uhr. Wann...? Um... Uhr. Morning routine: aufstehen, frühstücken, zur Arbeit gehen.", vocab: [["Wie spät ist es?", "What time is it?"], ["Es ist... Uhr", "It is... o'clock"], ["aufstehen", "to get up"], ["frühstücken", "to have breakfast"], ["morgens", "in the morning"], ["abends", "in the evening"]], exercises: [{ prompt: "How do you say 'It is 3 o'clock'?", answer: "Es ist drei Uhr." }, { prompt: "Describe your morning in 2 sentences", answer: "Ich stehe um 7 Uhr auf. Dann frühstücke ich." }] },
        ]},
        { title: "Home & Directions", lessons: [
          { videoUrl: "https://www.youtube.com/embed/4-eDoThe6qo", title: "My Home — Rooms & Furniture", content: "die Wohnung, das Haus, das Zimmer. Rooms: Küche, Bad, Schlafzimmer, Wohnzimmer. Furniture: Tisch, Stuhl, Bett, Sofa.", vocab: [["die Wohnung", "apartment"], ["das Zimmer", "room"], ["die Küche", "kitchen"], ["das Schlafzimmer", "bedroom"], ["der Tisch", "table"], ["der Stuhl", "chair"]], exercises: [{ prompt: "Say 'The kitchen is big' in German", answer: "Die Küche ist groß." }, { prompt: "Name 3 rooms in German", answer: "das Schlafzimmer, die Küche, das Wohnzimmer" }] },
          { videoUrl: "https://www.youtube.com/embed/4-eDoThe6qo", title: "Asking for Directions", content: "Wo ist...? links, rechts, geradeaus. An der Ampel links. Der Bahnhof, die Apotheke, der Supermarkt.", vocab: [["Wo ist...?", "Where is...?"], ["links", "left"], ["rechts", "right"], ["geradeaus", "straight ahead"], ["der Bahnhof", "train station"], ["die Ampel", "traffic light"]], exercises: [{ prompt: "How do you say 'Turn left at the traffic light'?", answer: "An der Ampel links." }, { prompt: "Ask 'Where is the train station?'", answer: "Wo ist der Bahnhof?" }] },
        ]},
        { title: "Family & Friends", lessons: [
          { videoUrl: "https://www.youtube.com/embed/4-eDoThe6qo", title: "Family Members", content: "die Familie: Mutter, Vater, Schwester, Bruder, Tochter, Sohn, Oma, Opa. Possessive: mein, dein, sein, ihr.", vocab: [["die Mutter", "mother"], ["der Vater", "father"], ["die Schwester", "sister"], ["der Bruder", "brother"], ["mein", "my"], ["dein", "your"]], exercises: [{ prompt: "Say 'This is my sister' in German", answer: "Das ist meine Schwester." }, { prompt: "Say 'My brother is 12 years old'", answer: "Mein Bruder ist zwölf Jahre alt." }] },
        ]},
      ],
    },
  },
  // ===== FRENCH A1 — Learn French with Alexa =====
  {
    instructor: { name: "Pierre Dubois", email: "pierre@idioma.dev" },
    course: {
      id: "french-a1", title: "French A1: Parlons Français!", language: "French", level: "A1", price: 4499,
      description: "Learn French with structured video lessons. Master greetings, numbers, pronunciation, and everyday conversations. 4 sections covering all A1 essentials.",
      sections: [
        { title: "Bonjour! First Steps", lessons: [
          { videoUrl: "https://www.youtube.com/embed/ujDtm0hZyII", title: "Greetings & Introductions", content: "Bonjour, Salut, Bonsoir, Au revoir. Je m'appelle..., Je suis..., Enchanté(e). Formal vs informal: vous vs tu.", vocab: [["Bonjour", "Hello/Good morning"], ["Salut", "Hi/Bye"], ["Je m'appelle", "My name is"], ["Enchanté(e)", "Nice to meet you"], ["Comment allez-vous?", "How are you? (formal)"], ["Ça va?", "How's it going? (informal)"]], exercises: [{ prompt: "How do you greet someone formally?", answer: "Bonjour, comment allez-vous?" }, { prompt: "Introduce yourself in French", answer: "Bonjour! Je m'appelle [Name]. Enchanté(e)." }] },
          { videoUrl: "https://www.youtube.com/embed/ujDtm0hZyII", title: "Numbers 1-100 & Age", content: "un, deux, trois... dix, vingt, trente... cent. J'ai... ans. Quel âge as-tu? Phone numbers.", vocab: [["un", "one"], ["cinq", "five"], ["dix", "ten"], ["vingt", "twenty"], ["J'ai... ans", "I am... years old"], ["Quel âge as-tu?", "How old are you?"]], exercises: [{ prompt: "How do you say 17 in French?", answer: "dix-sept" }, { prompt: "Say 'I am 25 years old'", answer: "J'ai vingt-cinq ans." }] },
          { videoUrl: "https://www.youtube.com/embed/ujDtm0hZyII", title: "The French Alphabet & Pronunciation", content: "A (ah), B (bay), C (say)... Special sounds: é, è, ê, ç. Nasal vowels: an, en, in, on, un. Silent letters at word endings.", vocab: [["l'alphabet", "alphabet"], ["épeler", "to spell"], ["é", "acute e"], ["è", "grave e"], ["ç", "cedilla"], ["les accents", "accents"]], exercises: [{ prompt: "How is 'ç' pronounced?", answer: "Like 's' — as in 'garçon'" }, { prompt: "Spell 'français' out loud", answer: "F-R-A-N-Ç-A-I-S" }] },
        ]},
        { title: "Everyday Life", lessons: [
          { videoUrl: "https://www.youtube.com/embed/ujDtm0hZyII", title: "Days, Months & Weather", content: "lundi, mardi... dimanche. janvier, février... décembre. Quel temps fait-il? Il fait beau, Il pleut, Il fait froid.", vocab: [["lundi", "Monday"], ["dimanche", "Sunday"], ["janvier", "January"], ["Quel temps fait-il?", "What's the weather?"], ["Il fait beau", "It's nice out"], ["Il pleut", "It's raining"]], exercises: [{ prompt: "What day is 'mercredi'?", answer: "Wednesday" }, { prompt: "How do you say 'It's cold'?", answer: "Il fait froid." }] },
          { videoUrl: "https://www.youtube.com/embed/ujDtm0hZyII", title: "Ordering at a Café", content: "Je voudrais..., L'addition s'il vous plaît, Un café au lait, Un croissant. French café culture.", vocab: [["Je voudrais", "I would like"], ["l'addition", "the bill"], ["un café", "a coffee"], ["un croissant", "a croissant"], ["s'il vous plaît", "please"], ["merci beaucoup", "thank you very much"]], exercises: [{ prompt: "Order a coffee and croissant", answer: "Je voudrais un café et un croissant, s'il vous plaît." }, { prompt: "Ask for the bill politely", answer: "L'addition, s'il vous plaît." }] },
        ]},
      ],
    },
  },
  // ===== SPANISH A1 — Butterfly Spanish =====
  {
    instructor: { name: "Sofía García", email: "sofia@idioma.dev" },
    course: {
      id: "spanish-a1", title: "Spanish A1: ¡Vamos!", language: "Spanish", level: "A1", price: 4499,
      description: "Learn Spanish with engaging video lessons. Master greetings, pronunciation, essential verbs, and everyday vocabulary. 4 sections covering beginner essentials.",
      sections: [
        { title: "¡Hola! Greetings & Basics", lessons: [
          { videoUrl: "https://www.youtube.com/embed/UqkJj9lNQ78", title: "Greetings & Introductions", content: "Hola, Buenos días, Buenas tardes, Buenas noches. ¿Cómo estás? Me llamo..., Mucho gusto. Formal (usted) vs informal (tú).", vocab: [["Hola", "Hello"], ["Buenos días", "Good morning"], ["¿Cómo estás?", "How are you?"], ["Me llamo", "My name is"], ["Mucho gusto", "Nice to meet you"], ["Adiós", "Goodbye"]], exercises: [{ prompt: "Greet someone in the morning", answer: "¡Buenos días! ¿Cómo estás?" }, { prompt: "Introduce yourself in Spanish", answer: "Hola, me llamo [Name]. Mucho gusto." }] },
          { videoUrl: "https://www.youtube.com/embed/UqkJj9lNQ78", title: "Numbers & Pronunciation", content: "0-100: cero, uno, dos... cien. Spanish pronunciation: all vowels are pure (a-e-i-o-u). 'ñ' = 'ny'. Rolled 'rr'.", vocab: [["uno", "one"], ["diez", "ten"], ["cien", "one hundred"], ["¿Cuánto cuesta?", "How much?"], ["la pronunciación", "pronunciation"], ["la letra", "letter"]], exercises: [{ prompt: "How do you say 55 in Spanish?", answer: "cincuenta y cinco" }, { prompt: "What sound does 'ñ' make?", answer: "Like 'ny' in 'canyon' — as in 'mañana'" }] },
          { videoUrl: "https://www.youtube.com/embed/UqkJj9lNQ78", title: "Ser vs Estar — The Two 'To Be' Verbs", content: "SER (permanent): Yo soy, tú eres, él es... Used for identity, origin, time. ESTAR (temporary): Yo estoy, tú estás... Used for location, mood, condition.", vocab: [["ser", "to be (permanent)"], ["estar", "to be (temporary)"], ["Yo soy", "I am (ser)"], ["Yo estoy", "I am (estar)"], ["¿De dónde eres?", "Where are you from?"], ["¿Dónde estás?", "Where are you?"]], exercises: [{ prompt: "Which verb for 'I am from Spain' — ser or estar?", answer: "Ser — Soy de España (permanent origin)" }, { prompt: "Say 'I am happy' (right now)", answer: "Estoy feliz." }] },
        ]},
        { title: "Everyday Conversations", lessons: [
          { videoUrl: "https://www.youtube.com/embed/UqkJj9lNQ78", title: "At the Restaurant", content: "La carta, por favor. Quisiera... La cuenta, por favor. ¿Qué me recomienda? Spanish food: paella, tapas, tortilla.", vocab: [["la carta", "the menu"], ["Quisiera", "I would like"], ["la cuenta", "the bill"], ["¿Qué me recomienda?", "What do you recommend?"], ["delicioso", "delicious"], ["el camarero", "the waiter"]], exercises: [{ prompt: "How do you ask for the menu?", answer: "La carta, por favor." }, { prompt: "Order a paella in Spanish", answer: "Quisiera una paella, por favor." }] },
        ]},
      ],
    },
  },
  // ===== JAPANESE N5 =====
  {
    instructor: { name: "Yuki Tanaka", email: "yuki@idioma.dev" },
    course: {
      id: "japanese-n5", title: "Japanese N5: はじめての日本語", language: "Japanese", level: "N5", price: 5999,
      description: "Start your Japanese journey! Master hiragana, katakana, basic kanji, greetings, and essential grammar. Structured for JLPT N5 preparation with video lessons.",
      sections: [
        { title: "Hiragana & Greetings", lessons: [
          { videoUrl: "https://www.youtube.com/embed/6p9IlOPxluM", title: "Hiragana あ〜お", content: "あ (a), い (i), う (u), え (e), お (o). Stroke order. Words: あい (love), いえ (house), うえ (above), え (picture), おかね (money).", vocab: [["あい", "love"], ["いえ", "house"], ["うえ", "above"], ["おかね", "money"], ["あお", "blue"], ["いい", "good"]], exercises: [{ prompt: "Write 'house' in hiragana", answer: "いえ" }, { prompt: "What does 'うえ' mean?", answer: "above / on top" }] },
          { videoUrl: "https://www.youtube.com/embed/6p9IlOPxluM", title: "Hiragana か〜こ", content: "か (ka), き (ki), く (ku), け (ke), こ (ko). Words: かお (face), きく (to listen), ここ (here), こえ (voice). Dakuten: がぎぐげご.", vocab: [["かお", "face"], ["きく", "to listen/hear"], ["ここ", "here"], ["こえ", "voice"], ["がいこく", "foreign country"], ["にほんご", "Japanese language"]], exercises: [{ prompt: "Write 'koko' (here) in hiragana", answer: "ここ" }, { prompt: "What is が vs か?", answer: "が = ga (voiced), か = ka (unvoiced)" }] },
          { videoUrl: "https://www.youtube.com/embed/6p9IlOPxluM", title: "Greetings & Self-Introduction", content: "おはようございます (Good morning), こんにちは (Hello), こんばんは (Good evening), はじめまして (Nice to meet you). わたしは [name] です (I am [name]). よろしくおねがいします.", vocab: [["おはようございます", "Good morning (polite)"], ["こんにちは", "Hello/Good afternoon"], ["こんばんは", "Good evening"], ["はじめまして", "Nice to meet you"], ["わたし", "I/me"], ["〜です", "is/am/are"]], exercises: [{ prompt: "How do you greet someone at 2 PM?", answer: "こんにちは" }, { prompt: "Introduce yourself: 'I am Yuki'", answer: "はじめまして。わたしは Yuki です。よろしくおねがいします。" }] },
        ]},
        { title: "Basic Grammar & Numbers", lessons: [
          { videoUrl: "https://www.youtube.com/embed/6p9IlOPxluM", title: "Numbers & Counters", content: "いち、に、さん... じゅう (1-10). Counters: 〜つ (general), 〜にん (people), 〜さい (age). なんさいですか？ (How old?)", vocab: [["いち", "one"], ["に", "two"], ["さん", "three"], ["じゅう", "ten"], ["なんさいですか？", "How old?"], ["〜さい", "years old"]], exercises: [{ prompt: "How do you say 'I am 20 years old'?", answer: "わたしは はたちです。(20 = はたち, special reading)" }, { prompt: "Count to 5 in Japanese", answer: "いち、に、さん、し/よん、ご" }] },
          { videoUrl: "https://www.youtube.com/embed/6p9IlOPxluM", title: "これ・それ・あれ (This/That)", content: "これは なんですか？ (What is this?). それは ほんです (That is a book). あれは やまです (That over there is a mountain).", vocab: [["これ", "this"], ["それ", "that"], ["あれ", "that over there"], ["なんですか？", "What is?"], ["ほん", "book"], ["やま", "mountain"]], exercises: [{ prompt: "How do you ask 'What is this?'", answer: "これは なんですか？" }, { prompt: "Say 'That is a book'", answer: "それは ほんです。" }] },
        ]},
      ],
    },
  },
  // ===== ITALIAN A1 =====
  {
    instructor: { name: "Marco Rossi", email: "marco@idioma.dev" },
    course: {
      id: "italian-a1", title: "Italian A1: Buongiorno Italia!", language: "Italian", level: "A1", price: 4499,
      description: "Learn Italian from a native Roman! Master greetings, numbers, essential grammar, and everyday conversations. 4 sections with video lessons.",
      sections: [
        { title: "Benvenuti! First Steps", lessons: [
          { videoUrl: "https://www.youtube.com/embed/iZwfA8wCnmQ", title: "Greetings & Introductions", content: "Ciao, Buongiorno, Buonasera, Arrivederci. Mi chiamo..., Piacere! Come stai? Bene, grazie. Formal: Lei vs informal: tu.", vocab: [["Ciao", "Hello/Bye"], ["Buongiorno", "Good morning"], ["Arrivederci", "Goodbye"], ["Mi chiamo", "My name is"], ["Piacere", "Nice to meet you"], ["Come stai?", "How are you?"]], exercises: [{ prompt: "How do you say 'Good morning' formally?", answer: "Buongiorno" }, { prompt: "Introduce yourself in Italian", answer: "Ciao! Mi chiamo [Name]. Piacere!" }] },
          { videoUrl: "https://www.youtube.com/embed/iZwfA8wCnmQ", title: "Numbers 1-100", content: "uno, due, tre... dieci, venti... cento. Quanti anni hai? Ho... anni. Italian numbers: venti + uno = ventuno (drop the 'i').", vocab: [["uno", "one"], ["cinque", "five"], ["dieci", "ten"], ["venti", "twenty"], ["Quanti anni hai?", "How old?"], ["Ho... anni", "I am... years old"]], exercises: [{ prompt: "How do you say 28 in Italian?", answer: "ventotto" }, { prompt: "Say 'I am 30 years old'", answer: "Ho trent'anni." }] },
          { videoUrl: "https://www.youtube.com/embed/iZwfA8wCnmQ", title: "Essere & Avere (To Be & To Have)", content: "ESSERE: io sono, tu sei, lui/lei è, noi siamo, voi siete, loro sono. AVERE: io ho, tu hai, lui/lei ha, noi abbiamo, voi avete, loro hanno.", vocab: [["essere", "to be"], ["avere", "to have"], ["io sono", "I am"], ["io ho", "I have"], ["fame", "hunger"], ["sete", "thirst"]], exercises: [{ prompt: "Conjugate 'essere' for 'we'", answer: "noi siamo" }, { prompt: "Say 'I am hungry' (use avere)", answer: "Ho fame. (Literally: I have hunger)" }] },
        ]},
        { title: "Everyday Life", lessons: [
          { videoUrl: "https://www.youtube.com/embed/iZwfA8wCnmQ", title: "At the Café & Restaurant", content: "Un caffè, per favore. Il conto, per favore. Vorrei... Che cosa mi consiglia? Italian coffee culture: espresso, cappuccino (only before 11am!).", vocab: [["un caffè", "a coffee"], ["per favore", "please"], ["il conto", "the bill"], ["Vorrei", "I would like"], ["buonissimo", "very good/delicious"], ["la colazione", "breakfast"]], exercises: [{ prompt: "Order a coffee in Italian", answer: "Un caffè, per favore." }, { prompt: "Ask for the bill", answer: "Il conto, per favore." }] },
        ]},
      ],
    },
  },
  // ===== GERMAN A2 =====
  {
    instructor: { name: "Maria Schmidt", email: "maria@idioma.dev" },
    course: {
      id: "german-a2", title: "German A2: Expanding Horizons", language: "German", level: "A2", price: 5499,
      description: "Build on A1 foundations. Master daily routines, travel vocabulary, separable verbs, and past tense. 4 sections with video lessons.",
      sections: [
        { title: "Daily Life & Routines", lessons: [
          { videoUrl: "https://www.youtube.com/embed/6Ka_3Rq8JZ4", title: "Tagesablauf — Daily Routine", content: "aufstehen, frühstücken, zur Arbeit gehen, einkaufen, kochen, fernsehen, schlafen gehen. Separable verbs: aufstehen → Ich stehe um 7 Uhr auf.", vocab: [["aufstehen", "to get up"], ["frühstücken", "to have breakfast"], ["einkaufen", "to shop"], ["kochen", "to cook"], ["fernsehen", "to watch TV"], ["schlafen gehen", "to go to sleep"]], exercises: [{ prompt: "How does 'aufstehen' split?", answer: "Ich stehe auf — the prefix 'auf' goes to the end" }, { prompt: "Describe your morning in 3 sentences", answer: "Ich stehe um 7 Uhr auf. Dann frühstücke ich. Um 8 Uhr gehe ich zur Arbeit." }] },
          { videoUrl: "https://www.youtube.com/embed/6Ka_3Rq8JZ4", title: "Travel & Transportation", content: "der Zug, das Flugzeug, der Bus.Ich fahre mit dem Zug. Fahrkarte, Abfahrt, Ankunft, Verspätung. Am Bahnhof.", vocab: [["der Zug", "train"], ["das Flugzeug", "airplane"], ["die Fahrkarte", "ticket"], ["die Abfahrt", "departure"], ["die Verspätung", "delay"], ["der Bahnhof", "train station"]], exercises: [{ prompt: "How do you say 'I travel by train'?", answer: "Ich fahre mit dem Zug." }, { prompt: "What does 'Verspätung' mean?", answer: "Delay — very common word in Germany!" }] },
        ]},
      ],
    },
  },
  // ===== GERMAN B1 =====
  {
    instructor: { name: "Maria Schmidt", email: "maria@idioma.dev" },
    course: {
      id: "german-b1", title: "German B1: Intermediate Mastery", language: "German", level: "B1", price: 5999,
      description: "Master complex grammar, past tenses, subordinate clauses, and modal verbs. Goethe-Zertifikat B1 preparation with video lessons.",
      sections: [
        { title: "Grammar Deep Dive", lessons: [
          { videoUrl: "https://www.youtube.com/embed/xfT5K2nxQ1o", title: "Perfekt Tense — Speaking About the Past", content: "Perfekt = haben/sein + Partizip II. Ich habe gegessen, Ich bin gefahren. Regular: ge-verb-t. Irregular: special forms (gegangen, geschlafen).", vocab: [["gegessen", "eaten"], ["getrunken", "drunk"], ["gegangen", "gone"], ["gekommen", "come"], ["geschlafen", "slept"], ["gearbeitet", "worked"]], exercises: [{ prompt: "Form Perfekt: 'Ich ___ das Buch ___' (lesen)", answer: "Ich habe das Buch gelesen." }, { prompt: "When to use 'sein' vs 'haben' in Perfekt?", answer: "'sein' for movement/change of state verbs. 'haben' for most others." }] },
          { videoUrl: "https://www.youtube.com/embed/xfT5K2nxQ1o", title: "Subordinate Clauses — weil, dass, obwohl", content: "Verb goes to END in subordinate clauses. Ich bin müde, weil ich wenig geschlafen habe. Ich weiß, dass du recht hast. Obwohl es regnet, gehe ich raus.", vocab: [["weil", "because"], ["dass", "that"], ["obwohl", "although"], ["wenn", "if/when"], ["damit", "so that"], ["bevor", "before"]], exercises: [{ prompt: "Combine: 'I am happy. The sun is shining.' using 'weil'", answer: "Ich bin glücklich, weil die Sonne scheint." }, { prompt: "Where does the verb go in a 'dass' clause?", answer: "At the END — Ich denke, dass er morgen kommt." }] },
          { videoUrl: "https://www.youtube.com/embed/xfT5K2nxQ1o", title: "Modal Verbs Mastery", content: "müssen, können, dürfen, wollen, sollen, mögen. Present: Ich muss arbeiten. Past (Perfekt): Ich habe arbeiten müssen (double infinitive).", vocab: [["müssen", "must/have to"], ["können", "can"], ["dürfen", "may/allowed to"], ["wollen", "want to"], ["sollen", "should"], ["mögen", "to like"]], exercises: [{ prompt: "How do you say 'I had to work' in Perfekt?", answer: "Ich habe arbeiten müssen." }, { prompt: "What's the difference between 'müssen' and 'dürfen'?", answer: "müssen = must/have to (obligation), dürfen = may/allowed to (permission)" }] },
        ]},
      ],
    },
  },
];

async function main() {
  console.log("Seeding comprehensive Idioma courses...\n");

  for (const data of COURSES) {
    const instructor = await prisma.user.upsert({
      where: { email: data.instructor.email },
      update: {},
      create: { name: data.instructor.name, email: data.instructor.email, passwordHash: hashPassword("password123"), role: "INSTRUCTOR" },
    });

    const course = await prisma.course.upsert({
      where: { id: data.course.id },
      update: { title: data.course.title, description: data.course.description, price: data.course.price },
      create: { id: data.course.id, instructorId: instructor.id, title: data.course.title, language: data.course.language, level: data.course.level, description: data.course.description, price: data.course.price, status: "PUBLISHED" },
    });

    await prisma.section.deleteMany({ where: { courseId: course.id } });

    for (const [si, sec] of data.course.sections.entries()) {
      await prisma.section.create({
        data: {
          courseId: course.id, title: sec.title, order: si,
          lessons: { create: sec.lessons.map((l, li) => ({
            title: l.title, content: l.content, videoUrl: l.videoUrl || null, order: li,
            vocab: { create: l.vocab.map(([w, t]) => ({ word: w, translation: t })) },
            exercises: { create: l.exercises.map((e) => ({ prompt: e.prompt, answerKey: e.answer })) },
          }))},
        },
      });
    }
    const total = data.course.sections.reduce((s, sec) => s + sec.lessons.length, 0);
    console.log(`  ${course.language} ${course.level}: ${data.course.sections.length} sections, ${total} lessons`);
  }

  // Demo student
  await prisma.user.upsert({
    where: { email: "demo@idioma.dev" },
    update: {},
    create: { name: "Demo User", email: "demo@idioma.dev", passwordHash: hashPassword("password123"), role: "STUDENT" },
  });

  console.log("\n✅ Seed complete! 7 courses with 30+ total lessons and real video embeds.");
  console.log("   Demo: demo@idioma.dev / password123");
}

main().catch((e) => { console.error(e); process.exit(1); }).finally(() => prisma.$disconnect());
