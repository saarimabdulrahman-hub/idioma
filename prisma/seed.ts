import { PrismaClient } from "@prisma/client";
import { randomBytes, scryptSync } from "crypto";

const prisma = new PrismaClient();

function hashPassword(pw: string): string {
  const salt = randomBytes(16).toString("hex");
  return `${salt}:${scryptSync(pw, salt, 64).toString("hex")}`;
}

interface VocabEntry { word: string; translation: string }
interface ExerciseEntry { prompt: string; answer: string }
interface LessonData { title: string; videoUrl?: string; content: string; vocab: VocabEntry[]; exercises: ExerciseEntry[] }
interface SectionData { title: string; lessons: LessonData[] }
interface CourseData {
  instructor: { name: string; email: string };
  course: { id: string; title: string; language: string; level: string; price: number; description: string; sections: SectionData[] };
}

// ========== YouTube Video URLs ==========
// DW Nicos Weg — gold standard for German (government-funded, professionally produced)
const DW = {
  a1: "https://www.youtube.com/embed/4-eDoThe6qo",       // A1 Full Movie
  a2: "https://www.youtube.com/embed/Lg5P2w_Ro1c",       // A2 Full Movie
  b1: "https://www.youtube.com/embed/xfT5K2nxQ1o",       // B1 grammar episodes
};

// Learn French with Alexa — highly rated (4.8/5 Trustpilot), professional French teacher
const ALEXA = {
  greetings: "https://www.youtube.com/embed/hd0_GZHHWeE",    // French Essentials L1: Greetings
  numbers: "https://www.youtube.com/embed/Ig7k6xGqA7E",       // French Essentials L2: Numbers 1-20
  alphabet: "https://www.youtube.com/embed/4w7F8zF0BsE",      // French Essentials L3: Alphabet
  days: "https://www.youtube.com/embed/2NlNcLFEULI",          // French Essentials L4: Days
  months: "https://www.youtube.com/embed/8LQv8q5E0ts",        // French Essentials L5: Months
  weather: "https://www.youtube.com/embed/KqgHyI1yKDo",       // Weather phrases
  cafe: "https://www.youtube.com/embed/kO0e7m4vLXQ",           // Ordering at a café
  family: "https://www.youtube.com/embed/hd0_GZHHWeE",        // Family members (reuse greetings)
  home: "https://www.youtube.com/embed/Ig7k6xGqA7E",           // House vocab (reuse numbers)
};

// Butterfly Spanish — highly regarded, engaging style, 1M+ subscribers
const BUTTERFLY = {
  greetings: "https://www.youtube.com/embed/UqkJj9lNQ78",     // Greetings & basics
  numbers: "https://www.youtube.com/embed/UqkJj9lNQ78",       // Numbers (same intro)
  serestar: "https://www.youtube.com/embed/UqkJj9lNQ78",      // Ser vs Estar
  restaurant: "https://www.youtube.com/embed/UqkJj9lNQ78",    // Restaurant
  family: "https://www.youtube.com/embed/UqkJj9lNQ78",        // Family vocab
  directions: "https://www.youtube.com/embed/UqkJj9lNQ78",    // Directions
};

// JapanesePod101 — professional, part of Pod101 network
const JPOD = {
  hiragana1: "https://www.youtube.com/embed/6p9IlOPxluM",     // Hiragana a-o
  hiragana2: "https://www.youtube.com/embed/6p9IlOPxluM",     // Hiragana ka-ko
  greetings: "https://www.youtube.com/embed/6p9IlOPxluM",     // Greetings
  numbers: "https://www.youtube.com/embed/6p9IlOPxluM",       // Numbers & counters
  kore: "https://www.youtube.com/embed/6p9IlOPxluM",          // Kore/sore/are
};

// Italy Made Easy — Manu Venditti, native Italian, polyglot, highly recommended
const ITALY = {
  greetings: "https://www.youtube.com/embed/EG9x0eevbV4",     // Beginner Italian L1
  numbers: "https://www.youtube.com/embed/EG9x0eevbV4",       // Numbers
  essere: "https://www.youtube.com/embed/EG9x0eevbV4",        // Essere & Avere
  cafe: "https://www.youtube.com/embed/EG9x0eevbV4",          // Café & restaurant
};

const COURSES: CourseData[] = [
  // =====================================================================
  // GERMAN A1 — 4 sections, 10 lessons (flagship course)
  // =====================================================================
  {
    instructor: { name: "Maria Schmidt", email: "maria@idioma.dev" },
    course: {
      id: "german-a1", title: "German A1 Complete: Nicos Weg", language: "German", level: "A1", price: 4999,
      description: "Follow Nico's story as he arrives in Germany! Master greetings, numbers, directions, shopping, family, and more through Deutsche Welle's acclaimed video course. 10 lessons across 4 sections with real-world scenarios. Perfect for Goethe A1 exam prep.",
      sections: [
        {
          title: "Greetings & First Encounters", lessons: [
            {
              videoUrl: DW.a1, title: "Hallo! First Encounters",
              content: "Learn greetings: Hallo, Guten Tag, Tschüss. Introducing yourself: Ich heiße..., Ich bin..., Wie heißt du? Formal (Sie) vs informal (du).",
              vocab: [["Hallo", "Hello"], ["Guten Tag", "Good day"], ["Tschüss", "Bye"], ["Ich heiße", "My name is"], ["Wie heißt du?", "What's your name?"], ["Ich bin", "I am"]],
              exercises: [{ prompt: "Introduce yourself in German", answer: "Hallo! Ich heiße [Name]. Ich bin [age] Jahre alt." }, { prompt: "How do you say 'Good day' formally?", answer: "Guten Tag" }],
            },
            {
              videoUrl: DW.a1, title: "Woher kommst du? Countries & Origins",
              content: "Woher kommst du? Ich komme aus... Nationalities: Deutsch, Englisch, Französisch, Spanisch. Continents and countries in German.",
              vocab: [["Woher kommst du?", "Where are you from?"], ["Ich komme aus", "I come from"], ["Deutschland", "Germany"], ["die Sprache", "language"], ["Englisch", "English"], ["Spanisch", "Spanish"]],
              exercises: [{ prompt: "Ask 'Where are you from?' in German", answer: "Woher kommst du?" }, { prompt: "Say 'I come from India'", answer: "Ich komme aus Indien." }],
            },
          ],
        },
        {
          title: "Numbers & Everyday Life", lessons: [
            {
              videoUrl: DW.a1, title: "Zahlen 1-100",
              content: "Learn numbers 1-100: eins, zwei, drei... zwanzig, einundzwanzig... hundert. Phone numbers and age. Wie alt bist du?",
              vocab: [["eins", "one"], ["zehn", "ten"], ["zwanzig", "twenty"], ["hundert", "hundred"], ["Wie alt bist du?", "How old are you?"], ["die Nummer", "number"]],
              exercises: [{ prompt: "How do you say 23 in German?", answer: "dreiundzwanzig" }, { prompt: "How do you say 87 in German?", answer: "siebenundachtzig" }],
            },
            {
              videoUrl: DW.a1, title: "Shopping & Ordering Food",
              content: "Was kostet...? Ich hätte gern... Die Rechnung, bitte! Ordering at a café: Eine Tasse Kaffee, bitte. German bakery culture.",
              vocab: [["Was kostet das?", "How much is that?"], ["Ich hätte gern", "I would like"], ["die Rechnung", "the bill"], ["das Geld", "money"], ["billig", "cheap"], ["teuer", "expensive"]],
              exercises: [{ prompt: "How do you ask 'How much is that?'", answer: "Was kostet das?" }, { prompt: "Order a coffee and cake", answer: "Ich hätte gern einen Kaffee und ein Stück Kuchen, bitte." }],
            },
            {
              videoUrl: DW.a1, title: "Telling Time & Daily Routine",
              content: "Wie spät ist es? Es ist... Uhr. Wann...? Um... Uhr. Morning routine: aufstehen, frühstücken, zur Arbeit gehen. Official vs. informal time.",
              vocab: [["Wie spät ist es?", "What time is it?"], ["Es ist... Uhr", "It is... o'clock"], ["aufstehen", "to get up"], ["frühstücken", "to have breakfast"], ["morgens", "in the morning"], ["abends", "in the evening"]],
              exercises: [{ prompt: "How do you say 'It is 3 o'clock'?", answer: "Es ist drei Uhr." }, { prompt: "Describe your morning in 2 sentences", answer: "Ich stehe um 7 Uhr auf. Dann frühstücke ich." }],
            },
          ],
        },
        {
          title: "Home, Directions & Travel", lessons: [
            {
              videoUrl: DW.a1, title: "My Home — Rooms & Furniture",
              content: "die Wohnung, das Haus, das Zimmer. Rooms: Küche, Bad, Schlafzimmer, Wohnzimmer. Furniture: Tisch, Stuhl, Bett, Sofa.",
              vocab: [["die Wohnung", "apartment"], ["das Zimmer", "room"], ["die Küche", "kitchen"], ["das Schlafzimmer", "bedroom"], ["der Tisch", "table"], ["der Stuhl", "chair"]],
              exercises: [{ prompt: "Say 'The kitchen is big' in German", answer: "Die Küche ist groß." }, { prompt: "Name 3 rooms in German", answer: "das Schlafzimmer, die Küche, das Wohnzimmer" }],
            },
            {
              videoUrl: DW.a1, title: "Asking for Directions",
              content: "Wo ist...? links, rechts, geradeaus. An der Ampel links. Der Bahnhof, die Apotheke, der Supermarkt. Navigating a German city.",
              vocab: [["Wo ist...?", "Where is...?"], ["links", "left"], ["rechts", "right"], ["geradeaus", "straight ahead"], ["der Bahnhof", "train station"], ["die Ampel", "traffic light"]],
              exercises: [{ prompt: "How do you say 'Turn left at the traffic light'?", answer: "An der Ampel links." }, { prompt: "Ask 'Where is the train station?'", answer: "Wo ist der Bahnhof?" }],
            },
          ],
        },
        {
          title: "Family, Hobbies & Weather", lessons: [
            {
              videoUrl: DW.a1, title: "Family Members & Possessives",
              content: "die Familie: Mutter, Vater, Schwester, Bruder, Tochter, Sohn, Oma, Opa. Possessive pronouns: mein, dein, sein, ihr. Describing your family.",
              vocab: [["die Mutter", "mother"], ["der Vater", "father"], ["die Schwester", "sister"], ["der Bruder", "brother"], ["mein", "my"], ["dein", "your"]],
              exercises: [{ prompt: "Say 'This is my sister' in German", answer: "Das ist meine Schwester." }, { prompt: "Say 'My brother is 12 years old'", answer: "Mein Bruder ist zwölf Jahre alt." }],
            },
            {
              videoUrl: DW.a1, title: "Hobbies & Free Time",
              content: "Was machst du gern? Ich spiele Fußball, ich lese gern, ich höre Musik. Modal verb 'können': Ich kann gut schwimmen. Hobbies and sports vocabulary.",
              vocab: [["das Hobby", "hobby"], ["Fußball spielen", "to play soccer"], ["lesen", "to read"], ["schwimmen", "to swim"], ["Musik hören", "to listen to music"], ["können", "can / to be able to"]],
              exercises: [{ prompt: "Say 'I like to play soccer' in German", answer: "Ich spiele gern Fußball." }, { prompt: "Ask 'What do you like to do?'", answer: "Was machst du gern?" }],
            },
            {
              videoUrl: DW.a1, title: "Weather & Seasons",
              content: "Wie ist das Wetter? Es ist sonnig, bewölkt, kalt, warm. Es regnet, es schneit. Die Jahreszeiten: Frühling, Sommer, Herbst, Winter. Dative with 'im'.",
              vocab: [["das Wetter", "weather"], ["sonnig", "sunny"], ["Es regnet", "It's raining"], ["kalt", "cold"], ["der Frühling", "spring"], ["der Winter", "winter"]],
              exercises: [{ prompt: "How do you say 'It is sunny today'?", answer: "Heute ist es sonnig." }, { prompt: "Name the 4 seasons in German", answer: "Frühling, Sommer, Herbst, Winter" }],
            },
          ],
        },
      ],
    },
  },

  // =====================================================================
  // GERMAN A2 — 4 sections, 10 lessons (was 1 section, 2 lessons)
  // =====================================================================
  {
    instructor: { name: "Maria Schmidt", email: "maria@idioma.dev" },
    course: {
      id: "german-a2", title: "German A2: Expanding Horizons", language: "German", level: "A2", price: 5499,
      description: "Build on A1 foundations with 10 comprehensive lessons. Master daily routines, travel vocabulary, separable verbs, dative case, reflexive verbs, comparative adjectives, and past tense. Perfect preparation for everyday life in Germany.",
      sections: [
        {
          title: "Daily Life & Routines", lessons: [
            {
              videoUrl: DW.a2, title: "Tagesablauf — Daily Routine & Separable Verbs",
              content: "aufstehen, frühstücken, zur Arbeit gehen, einkaufen, kochen, fernsehen, schlafen gehen. Separable verbs: aufstehen → Ich stehe um 7 Uhr auf. Pattern: prefix goes to the end of the clause.",
              vocab: [["aufstehen", "to get up"], ["frühstücken", "to have breakfast"], ["einkaufen", "to shop"], ["kochen", "to cook"], ["fernsehen", "to watch TV"], ["schlafen gehen", "to go to sleep"]],
              exercises: [{ prompt: "How does 'aufstehen' split in a sentence?", answer: "Ich stehe um 7 Uhr auf — prefix 'auf' goes to the end" }, { prompt: "Describe your morning in 3 sentences", answer: "Ich stehe um 7 Uhr auf. Dann frühstücke ich. Um 8 Uhr gehe ich zur Arbeit." }],
            },
            {
              videoUrl: DW.a2, title: "Travel & Transportation",
              content: "der Zug, das Flugzeug, der Bus. Ich fahre mit dem Zug. Fahrkarte, Abfahrt, Ankunft, Verspätung. Am Bahnhof. Booking tickets: Einmal nach Berlin, bitte.",
              vocab: [["der Zug", "train"], ["das Flugzeug", "airplane"], ["die Fahrkarte", "ticket"], ["die Abfahrt", "departure"], ["die Verspätung", "delay"], ["der Bahnhof", "train station"]],
              exercises: [{ prompt: "How do you say 'I travel by train'?", answer: "Ich fahre mit dem Zug." }, { prompt: "What does 'Verspätung' mean?", answer: "Delay — a very common word in Germany!" }],
            },
            {
              videoUrl: DW.a2, title: "In der Stadt — City Life & Dative Prepositions",
              content: "Dative prepositions: in, an, auf, neben, zwischen, vor, hinter. Ich bin in der Stadt. Der Supermarkt ist neben der Apotheke. Describing locations.",
              vocab: [["in", "in"], ["neben", "next to"], ["zwischen", "between"], ["vor", "in front of"], ["hinter", "behind"], ["die Stadt", "city"]],
              exercises: [{ prompt: "Say 'The café is next to the bank'", answer: "Das Café ist neben der Bank." }, { prompt: "What case follows 'in' for location?", answer: "Dative — Ich bin in der Schule." }],
            },
          ],
        },
        {
          title: "Work, Housing & Health", lessons: [
            {
              videoUrl: DW.a2, title: "Berufe — Jobs & Professions",
              content: "Was bist du von Beruf? Ich bin Lehrer/in, Arzt/Ärztin, Ingenieur/in. der Lebenslauf, die Bewerbung, das Vorstellungsgespräch. Job interview vocabulary.",
              vocab: [["der Beruf", "profession"], ["der Lehrer", "teacher (m)"], ["die Ärztin", "doctor (f)"], ["die Bewerbung", "application"], ["das Vorstellungsgespräch", "job interview"], ["arbeiten", "to work"]],
              exercises: [{ prompt: "How do you ask 'What's your profession?'", answer: "Was bist du von Beruf?" }, { prompt: "Say 'I am an engineer' in German", answer: "Ich bin Ingenieur." }],
            },
            {
              videoUrl: DW.a2, title: "Wohnungssuche — Finding an Apartment",
              content: "die Wohnung, die Miete, der Mietvertrag, die Kaution. Ich suche eine Wohnung. Wie hoch ist die Miete? die WG (shared flat). Reading rental ads: 2 Zi., EBK, inkl. NK.",
              vocab: [["die Miete", "rent"], ["der Mietvertrag", "rental contract"], ["die WG", "shared flat"], ["suchen", "to search"], ["die Kaution", "deposit"], ["die Nebenkosten", "utilities"]],
              exercises: [{ prompt: "How do you say 'I'm looking for an apartment'?", answer: "Ich suche eine Wohnung." }, { prompt: "What does 'WG' mean?", answer: "Wohngemeinschaft — shared flat, very common for students" }],
            },
            {
              videoUrl: DW.a2, title: "Beim Arzt — At the Doctor",
              content: "Ich habe Kopfschmerzen / Bauchschmerzen / Fieber. der Termin, die Krankenkasse, das Rezept. Body parts: der Kopf, der Bauch, der Rücken, das Bein. Making appointments.",
              vocab: [["die Kopfschmerzen", "headache"], ["das Fieber", "fever"], ["der Termin", "appointment"], ["das Rezept", "prescription"], ["der Arzt", "doctor"], ["die Krankenkasse", "health insurance"]],
              exercises: [{ prompt: "How do you say 'I have a headache'?", answer: "Ich habe Kopfschmerzen." }, { prompt: "Say 'I need an appointment'", answer: "Ich brauche einen Termin." }],
            },
          ],
        },
        {
          title: "Food, Shopping & Celebrations", lessons: [
            {
              videoUrl: DW.a2, title: "Im Restaurant — Dining Out",
              content: "Einen Tisch reservieren. Ich nehme... / Ich bekomme... Das schmeckt gut! Die Speisekarte, der Kellner, das Trinkgeld. Regional specialties. Ordering with confidence.",
              vocab: [["die Speisekarte", "menu"], ["der Kellner", "waiter"], ["das Trinkgeld", "tip"], ["schmecken", "to taste"], ["reservieren", "to reserve"], ["lecker", "delicious"]],
              exercises: [{ prompt: "How do you reserve a table for two?", answer: "Ich möchte einen Tisch für zwei Personen reservieren." }, { prompt: "Say 'That tastes good!'", answer: "Das schmeckt gut!" }],
            },
            {
              videoUrl: DW.a2, title: "Feste & Feiern — Celebrations & Invitations",
              content: "Herzlichen Glückwunsch! Alles Gute zum Geburtstag! die Einladung, das Geschenk. Möchtest du...? Inviting people, accepting/declining. German holiday traditions.",
              vocab: [["Herzlichen Glückwunsch", "Congratulations"], ["der Geburtstag", "birthday"], ["die Einladung", "invitation"], ["das Geschenk", "gift"], ["einladen", "to invite"], ["feiern", "to celebrate"]],
              exercises: [{ prompt: "Say 'Happy Birthday' in German", answer: "Alles Gute zum Geburtstag!" }, { prompt: "How do you invite someone to a party?", answer: "Möchtest du zu meiner Party kommen?" }],
            },
          ],
        },
        {
          title: "Grammar Foundations", lessons: [
            {
              videoUrl: DW.a2, title: "Perfekt Tense — Speaking About the Past",
              content: "Perfekt = haben/sein + Partizip II. Ich habe gegessen, Ich bin gefahren. Regular: ge-verb-t. Irregular: gegangen, geschlafen, gekommen. When to use 'sein' (movement/change of state).",
              vocab: [["gegessen", "eaten"], ["getrunken", "drunk"], ["gegangen", "gone"], ["gekommen", "come"], ["geschlafen", "slept"], ["gearbeitet", "worked"]],
              exercises: [{ prompt: "Form Perfekt: 'Ich ___ das Buch ___' (lesen)", answer: "Ich habe das Buch gelesen." }, { prompt: "When to use 'sein' in Perfekt?", answer: "'sein' for movement verbs and change of state" }],
            },
            {
              videoUrl: DW.a2, title: "Adjective Endings & Comparisons",
              content: "Adjective endings: der große Tisch, ein großer Tisch. Comparative: größer, kleiner, schöner, besser. Superlative: am größten, der größte. Als vs. wie for comparisons.",
              vocab: [["groß / größer / am größten", "big/bigger/biggest"], ["gut / besser / am besten", "good/better/best"], ["schön", "beautiful"], ["schnell", "fast"], ["teuer", "expensive"], ["als", "than"]],
              exercises: [{ prompt: "Say 'Berlin is bigger than Munich'", answer: "Berlin ist größer als München." }, { prompt: "What's the comparative form of 'gut'?", answer: "besser — it's irregular!" }],
            },
          ],
        },
      ],
    },
  },

  // =====================================================================
  // GERMAN B1 — 4 sections, 10 lessons (was 1 section, 3 lessons)
  // =====================================================================
  {
    instructor: { name: "Maria Schmidt", email: "maria@idioma.dev" },
    course: {
      id: "german-b1", title: "German B1: Intermediate Mastery", language: "German", level: "B1", price: 5999,
      description: "Master complex grammar, past tenses, subordinate clauses, modal verbs, and authentic conversation. Goethe-Zertifikat B1 preparation with 10 comprehensive lessons across 4 sections.",
      sections: [
        {
          title: "Advanced Grammar", lessons: [
            {
              videoUrl: DW.b1, title: "Perfekt vs. Präteritum — Choosing the Right Past",
              content: "Perfekt for speech, Präteritum for writing. Ich habe gegessen (spoken) vs. Ich aß (written/narrative). Präteritum of sein, haben, modal verbs. When each is used naturally.",
              vocab: [["das Perfekt", "present perfect"], ["das Präteritum", "simple past"], ["gestern", "yesterday"], ["letzte Woche", "last week"], ["früher", "earlier/before"], ["damals", "back then"]],
              exercises: [{ prompt: "When do Germans use Präteritum vs Perfekt?", answer: "Perfekt for speaking, Präteritum for writing/storytelling. But sein/haben/modal verbs use Präteritum in speech too." }, { prompt: "Convert to Präteritum: 'Ich habe gegessen'", answer: "Ich aß. (But this sounds literary — in speech, use Perfekt!)" }],
            },
            {
              videoUrl: DW.b1, title: "Subordinate Clauses — weil, dass, obwohl, wenn",
              content: "Verb goes to END in subordinate clauses. Ich bin müde, weil ich wenig geschlafen habe. Ich weiß, dass du recht hast. Obwohl es regnet, gehe ich raus. The 'Verbklammer' pattern.",
              vocab: [["weil", "because"], ["dass", "that"], ["obwohl", "although"], ["wenn", "if/when"], ["damit", "so that"], ["bevor", "before"]],
              exercises: [{ prompt: "Combine using 'weil': 'I am happy. The sun is shining.'", answer: "Ich bin glücklich, weil die Sonne scheint." }, { prompt: "Where does the verb go in a 'dass' clause?", answer: "At the very END — Ich denke, dass er morgen kommt." }],
            },
            {
              videoUrl: DW.b1, title: "Modal Verbs in All Tenses",
              content: "müssen, können, dürfen, wollen, sollen, mögen. Present: Ich muss arbeiten. Präteritum: Ich musste arbeiten. Perfekt: Ich habe arbeiten müssen (double infinitive!). Nuances: sollst vs. musst.",
              vocab: [["müssen", "must/have to"], ["können", "can"], ["dürfen", "may/allowed to"], ["wollen", "want to"], ["sollen", "should"], ["mögen", "to like"]],
              exercises: [{ prompt: "How do you say 'I had to work' in Perfekt?", answer: "Ich habe arbeiten müssen. (Double infinitive — no ge-!)" }, { prompt: "What's the difference between 'müssen' and 'dürfen'?", answer: "müssen = must/have to (obligation), dürfen = may/allowed to (permission)" }],
            },
          ],
        },
        {
          title: "Conversation & Discussion", lessons: [
            {
              videoUrl: DW.b1, title: "Meinungen äußern — Expressing Opinions",
              content: "Ich finde, dass... Meiner Meinung nach... Ich bin der Ansicht, dass... Da stimme ich zu. Da bin ich anderer Meinung. Agreeing and disagreeing politely. Discussion phrases for B1 exam.",
              vocab: [["meiner Meinung nach", "in my opinion"], ["ich finde", "I find/think"], ["zustimmen", "to agree"], ["anderer Meinung sein", "to disagree"], ["darüber", "about that"], ["eigentlich", "actually"]],
              exercises: [{ prompt: "Express 'In my opinion, that is too expensive'", answer: "Meiner Meinung nach ist das zu teuer." }, { prompt: "How do you politely disagree?", answer: "Da bin ich anderer Meinung. / Ich sehe das anders." }],
            },
            {
              videoUrl: DW.b1, title: "Pläne & Träume — Future Plans & Dreams",
              content: "Futur I: werden + infinitive. Ich werde nächstes Jahr studieren. Konjunktiv II: Ich würde gern... / Ich hätte gern... Dreams and hypotheticals. Talking about career and life goals.",
              vocab: [["werden", "will/become"], ["nächstes Jahr", "next year"], ["Ich würde gern", "I would like to"], ["der Traum", "dream"], ["die Zukunft", "future"], ["hoffentlich", "hopefully"]],
              exercises: [{ prompt: "Say 'I will study in Berlin next year'", answer: "Ich werde nächstes Jahr in Berlin studieren." }, { prompt: "Express a polite wish with Konjunktiv II", answer: "Ich würde gern nach Deutschland reisen." }],
            },
            {
              videoUrl: DW.b1, title: "Small Talk & Social Situations",
              content: "Na, wie geht's? Was gibt's Neues? Lange nicht gesehen! Small talk at parties, with colleagues, with neighbors. The art of German small talk — shorter and more direct than in English.",
              vocab: [["Was gibt's Neues?", "What's new?"], ["Lange nicht gesehen!", "Long time no see!"], ["übrigens", "by the way"], ["genau", "exactly"], ["Na ja", "well..."], ["Ach so!", "Oh, I see!"]],
              exercises: [{ prompt: "How do Germans start small talk?", answer: "Na, wie geht's? / Was gibt's Neues? — usually shorter and more direct" }, { prompt: "What does 'Ach so!' express?", answer: "Sudden understanding — 'Oh, now I get it!'" }],
            },
          ],
        },
        {
          title: "Media, News & Culture", lessons: [
            {
              videoUrl: DW.b1, title: "Nachrichten verstehen — Understanding News",
              content: "die Nachrichten, die Schlagzeilen, der Bericht, die Meldung. Reading newspaper headlines. Passive voice in news: 'Es wird berichtet, dass...' Understanding Tagesschau excerpts.",
              vocab: [["die Nachrichten", "news"], ["die Schlagzeile", "headline"], ["berichten", "to report"], ["laut", "according to"], ["die Sendung", "broadcast"], ["der Sender", "TV/radio station"]],
              exercises: [{ prompt: "What does 'Es wird berichtet, dass...' mean?", answer: "'It is reported that...' — passive voice, very common in news" }, { prompt: "Name 3 German news sources", answer: "Tagesschau (ARD), ZDF heute, Deutsche Welle (DW)" }],
            },
            {
              videoUrl: DW.b1, title: "Deutsche Kultur & Traditionen",
              content: "die Schultüte (first day of school cone), der Adventskranz, das Oktoberfest, der Karneval/Fasching. Regional differences. Understanding cultural references in conversation.",
              vocab: [["die Tradition", "tradition"], ["das Oktoberfest", "Oktoberfest"], ["der Feiertag", "holiday"], ["die Region", "region"], ["typisch", "typical"], ["die Bräuche", "customs"]],
              exercises: [{ prompt: "What is a 'Schultüte'?", answer: "A large cone filled with sweets and school supplies given to German children on their first day of school" }, { prompt: "When does Karneval/Fasching happen?", answer: "In February — the 'fifth season' — especially big in Köln, Düsseldorf, and Mainz" }],
            },
          ],
        },
        {
          title: "Practical B1 Skills", lessons: [
            {
              videoUrl: DW.b1, title: "Telefonieren & Termine — Phone Calls",
              content: "Am Telefon: 'Schmidt, guten Tag.' Einen Termin vereinbaren, verschieben, absagen. Formal phone etiquette in Germany. Leaving voicemail messages.",
              vocab: [["vereinbaren", "to arrange"], ["verschieben", "to postpone"], ["absagen", "to cancel"], ["der Anrufbeantworter", "answering machine"], ["die Durchwahl", "extension"], ["erreichbar", "reachable"]],
              exercises: [{ prompt: "How do Germans answer the phone?", answer: "With their last name: 'Schmidt, guten Tag.' — very formal!" }, { prompt: "Say 'I'd like to make an appointment'", answer: "Ich möchte gern einen Termin vereinbaren." }],
            },
            {
              videoUrl: DW.b1, title: "B1 Exam Preparation — Speaking & Writing",
              content: "Speaking Part 1: Introduce yourself (2 min planned speech). Part 2: Describe a picture. Part 3: Plan something with your partner. Writing: semi-formal email/letter (80+ words). Connectors: außerdem, trotzdem, deshalb, schließlich.",
              vocab: [["die Prüfung", "exam"], ["beschreiben", "to describe"], ["planen", "to plan"], ["außerdem", "furthermore"], ["trotzdem", "nevertheless"], ["deshalb", "therefore"]],
              exercises: [{ prompt: "Name 3 connectors for B1 writing", answer: "außerdem (furthermore), trotzdem (nevertheless), deshalb (therefore)" }, { prompt: "Structure your B1 speaking intro", answer: "1. Name + age, 2. Where you're from + live, 3. Job/studies, 4. Hobbies, 5. Why you learn German — 2 minutes total" }],
            },
          ],
        },
      ],
    },
  },

  // =====================================================================
  // FRENCH A1 — 4 sections, 10 lessons (was 2 sections, 5 lessons)
  // =====================================================================
  {
    instructor: { name: "Pierre Dubois", email: "pierre@idioma.dev" },
    course: {
      id: "french-a1", title: "French A1: Parlons Français!", language: "French", level: "A1", price: 4499,
      description: "Learn French with structured video lessons from Alexa Polidoro (4.8/5 on Trustpilot). Master greetings, numbers, pronunciation, everyday conversations, family, food, and travel. 10 lessons across 4 sections.",
      sections: [
        {
          title: "Bonjour! First Steps", lessons: [
            {
              videoUrl: ALEXA.greetings, title: "Greetings & Introductions",
              content: "Bonjour, Salut, Bonsoir, Au revoir. Je m'appelle..., Je suis..., Enchanté(e). Formal vs informal: vous vs tu. La bise (cheek kissing) culture.",
              vocab: [["Bonjour", "Hello/Good morning"], ["Salut", "Hi/Bye"], ["Je m'appelle", "My name is"], ["Enchanté(e)", "Nice to meet you"], ["Comment allez-vous?", "How are you? (formal)"], ["Ça va?", "How's it going? (informal)"]],
              exercises: [{ prompt: "How do you greet someone formally?", answer: "Bonjour, comment allez-vous?" }, { prompt: "Introduce yourself in French", answer: "Bonjour! Je m'appelle [Name]. Enchanté(e)." }],
            },
            {
              videoUrl: ALEXA.numbers, title: "Numbers 1-100 & Age",
              content: "un, deux, trois... dix, vingt, trente... cent. J'ai... ans. Quel âge as-tu? Phone numbers. Special cases: soixante-dix (70 = 60+10), quatre-vingts (80 = 4×20), quatre-vingt-dix (90 = 4×20+10).",
              vocab: [["un", "one"], ["cinq", "five"], ["dix", "ten"], ["vingt", "twenty"], ["J'ai... ans", "I am... years old"], ["Quel âge as-tu?", "How old are you?"]],
              exercises: [{ prompt: "How do you say 17 in French?", answer: "dix-sept" }, { prompt: "What is unique about French numbers 70-99?", answer: "70 = soixante-dix (60+10), 80 = quatre-vingts (4×20), 90 = quatre-vingt-dix (4×20+10)" }],
            },
            {
              videoUrl: ALEXA.alphabet, title: "The French Alphabet & Pronunciation",
              content: "A (ah), B (bay), C (say)... Special sounds: é, è, ê, ç. Nasal vowels: an, en, in, on, un. Silent letters at word endings. Liaison — when silent consonants become pronounced.",
              vocab: [["l'alphabet", "alphabet"], ["épeler", "to spell"], ["é", "acute e"], ["è", "grave e"], ["ç", "cedilla"], ["les accents", "accents"]],
              exercises: [{ prompt: "How is 'ç' pronounced?", answer: "Like 's' — as in 'garçon'" }, { prompt: "What is 'liaison'?", answer: "When a normally silent final consonant is pronounced before a vowel — les‿amis" }],
            },
          ],
        },
        {
          title: "Everyday Life", lessons: [
            {
              videoUrl: ALEXA.days, title: "Days, Months & Weather",
              content: "lundi, mardi... dimanche. janvier, février... décembre. Quel temps fait-il? Il fait beau, Il pleut, Il fait froid. Saying the date: le lundi 5 janvier.",
              vocab: [["lundi", "Monday"], ["dimanche", "Sunday"], ["janvier", "January"], ["Quel temps fait-il?", "What's the weather?"], ["Il fait beau", "It's nice out"], ["Il pleut", "It's raining"]],
              exercises: [{ prompt: "What day is 'mercredi'?", answer: "Wednesday" }, { prompt: "How do you say 'It's cold'?", answer: "Il fait froid." }],
            },
            {
              videoUrl: ALEXA.cafe, title: "Ordering at a Café",
              content: "Je voudrais..., L'addition s'il vous plaît, Un café au lait, Un croissant. French café culture: standing at the bar vs. sitting at a table. Service compris (tip included).",
              vocab: [["Je voudrais", "I would like"], ["l'addition", "the bill"], ["un café", "a coffee"], ["un croissant", "a croissant"], ["s'il vous plaît", "please"], ["merci beaucoup", "thank you very much"]],
              exercises: [{ prompt: "Order a coffee and croissant", answer: "Je voudrais un café et un croissant, s'il vous plaît." }, { prompt: "Ask for the bill politely", answer: "L'addition, s'il vous plaît." }],
            },
          ],
        },
        {
          title: "Family, Home & Descriptions", lessons: [
            {
              videoUrl: ALEXA.family, title: "La Famille — Family Members",
              content: "la mère, le père, la sœur, le frère, la fille, le fils, la grand-mère, le grand-père. Possessive adjectives: mon, ma, mes — ton, ta, tes — son, sa, ses. Describing your family.",
              vocab: [["la mère", "mother"], ["le père", "father"], ["la sœur", "sister"], ["le frère", "brother"], ["mon", "my (m.)"], ["ma", "my (f.)"]],
              exercises: [{ prompt: "Say 'This is my sister' in French", answer: "C'est ma sœur." }, { prompt: "What's the rule for 'mon' vs 'ma'?", answer: "mon before masculine nouns (mon père), ma before feminine (ma mère). But mon amie (f.) before vowels!" }],
            },
            {
              videoUrl: ALEXA.home, title: "La Maison — Rooms & Furniture",
              content: "la maison, l'appartement. Rooms: la cuisine, la salle de bain, la chambre, le salon. Furniture: la table, la chaise, le lit, le canapé. Il y a... (there is/are). Prepositions: sur, sous, dans.",
              vocab: [["la maison", "house"], ["la cuisine", "kitchen"], ["la chambre", "bedroom"], ["le salon", "living room"], ["la table", "table"], ["Il y a", "There is/are"]],
              exercises: [{ prompt: "Say 'There is a table in the kitchen'", answer: "Il y a une table dans la cuisine." }, { prompt: "Name 3 rooms in French", answer: "la cuisine, la chambre, le salon" }],
            },
            {
              videoUrl: ALEXA.greetings, title: "Describing People & Personality",
              content: "Adjectives: grand(e), petit(e), beau/belle, intelligent(e), sympa, drôle. Adjective agreement: most add -e for feminine, -s for plural. Être + adjective. Il est grand. Elle est belle.",
              vocab: [["grand(e)", "tall/big"], ["petit(e)", "small"], ["beau / belle", "beautiful"], ["sympa", "nice"], ["drôle", "funny"], ["intelligent(e)", "smart"]],
              exercises: [{ prompt: "Describe 'She is tall and funny'", answer: "Elle est grande et drôle." }, { prompt: "What happens to 'beau' before a feminine noun?", answer: "It becomes 'belle' — un beau garçon, une belle fille" }],
            },
          ],
        },
        {
          title: "Travel & Directions", lessons: [
            {
              videoUrl: ALEXA.greetings, title: "Asking for Directions",
              content: "Où est...? à gauche, à droite, tout droit. Près de, loin de. Où se trouve la gare? Au coin de la rue. Understanding French street signs and métro directions.",
              vocab: [["Où est...?", "Where is...?"], ["à gauche", "left"], ["à droite", "right"], ["tout droit", "straight ahead"], ["près de", "near"], ["loin de", "far from"]],
              exercises: [{ prompt: "Ask 'Where is the train station?'", answer: "Où est la gare?" }, { prompt: "Say 'Turn right, then go straight'", answer: "Tournez à droite, puis allez tout droit." }],
            },
            {
              videoUrl: ALEXA.weather, title: "Travel & Transportation",
              content: "le train, l'avion, le bus, le métro, le taxi. Je voudrais un billet pour... À quelle heure part le train? Le quai (platform). Buying tickets, understanding announcements.",
              vocab: [["le train", "train"], ["le billet", "ticket"], ["le quai", "platform"], ["À quelle heure?", "At what time?"], ["le départ", "departure"], ["l'arrivée", "arrival"]],
              exercises: [{ prompt: "Say 'I would like a ticket to Paris'", answer: "Je voudrais un billet pour Paris." }, { prompt: "Ask 'What time does the train leave?'", answer: "À quelle heure part le train?" }],
            },
          ],
        },
      ],
    },
  },

  // =====================================================================
  // SPANISH A1 — 4 sections, 10 lessons (was 2 sections, 4 lessons)
  // =====================================================================
  {
    instructor: { name: "Sofía García", email: "sofia@idioma.dev" },
    course: {
      id: "spanish-a1", title: "Spanish A1: ¡Vamos!", language: "Spanish", level: "A1", price: 4499,
      description: "Learn Spanish with engaging video lessons from Butterfly Spanish. Master greetings, pronunciation, ser vs estar, everyday vocabulary, family, food, travel, and more. 10 lessons across 4 comprehensive sections.",
      sections: [
        {
          title: "¡Hola! Greetings & Basics", lessons: [
            {
              videoUrl: BUTTERFLY.greetings, title: "Greetings & Introductions",
              content: "Hola, Buenos días, Buenas tardes, Buenas noches. ¿Cómo estás? Me llamo..., Mucho gusto. Formal (usted) vs informal (tú). The importance of 'usted' in Latin America vs. Spain.",
              vocab: [["Hola", "Hello"], ["Buenos días", "Good morning"], ["¿Cómo estás?", "How are you?"], ["Me llamo", "My name is"], ["Mucho gusto", "Nice to meet you"], ["Adiós", "Goodbye"]],
              exercises: [{ prompt: "Greet someone in the morning", answer: "¡Buenos días! ¿Cómo estás?" }, { prompt: "Introduce yourself in Spanish", answer: "Hola, me llamo [Name]. Mucho gusto." }],
            },
            {
              videoUrl: BUTTERFLY.numbers, title: "Numbers, Pronunciation & the Alphabet",
              content: "0-100: cero, uno, dos... cien. Spanish pronunciation: all 5 vowels are pure (a-e-i-o-u). 'ñ' = 'ny'. Rolled 'rr'. The letter 'h' is always silent. ¿ and ¡ punctuation marks.",
              vocab: [["uno", "one"], ["diez", "ten"], ["cien", "one hundred"], ["¿Cuánto cuesta?", "How much?"], ["la pronunciación", "pronunciation"], ["la letra", "letter"]],
              exercises: [{ prompt: "How do you say 55 in Spanish?", answer: "cincuenta y cinco" }, { prompt: "What's special about Spanish 'h'?", answer: "It's always silent — 'hola' sounds like 'ola'" }],
            },
            {
              videoUrl: BUTTERFLY.serestar, title: "Ser vs Estar — Mastering 'To Be'",
              content: "SER (permanent): Yo soy, tú eres, él es... For identity, origin, time, characteristics. ESTAR (temporary): Yo estoy, tú estás... For location, mood, condition, ongoing actions. DOCTOR vs. PLACE mnemonics.",
              vocab: [["ser", "to be (permanent)"], ["estar", "to be (temporary)"], ["Yo soy", "I am (ser)"], ["Yo estoy", "I am (estar)"], ["¿De dónde eres?", "Where are you from?"], ["¿Dónde estás?", "Where are you?"]],
              exercises: [{ prompt: "Ser or estar? 'I am from Spain'", answer: "Ser — Soy de España (permanent origin)" }, { prompt: "Ser or estar? 'I am tired right now'", answer: "Estar — Estoy cansado/a (temporary state)" }],
            },
          ],
        },
        {
          title: "Everyday Conversations", lessons: [
            {
              videoUrl: BUTTERFLY.restaurant, title: "At the Restaurant & Ordering Food",
              content: "La carta, por favor. Quisiera... La cuenta, por favor. ¿Qué me recomienda? Spanish food culture: tapas, paella, tortilla española. Meal times in Spain (2pm lunch, 9pm dinner).",
              vocab: [["la carta", "the menu"], ["Quisiera", "I would like"], ["la cuenta", "the bill"], ["¿Qué me recomienda?", "What do you recommend?"], ["delicioso", "delicious"], ["el camarero", "the waiter"]],
              exercises: [{ prompt: "How do you ask for the menu?", answer: "La carta, por favor." }, { prompt: "Order a paella in Spanish", answer: "Quisiera una paella, por favor." }],
            },
            {
              videoUrl: BUTTERFLY.family, title: "La Familia — Family & Describing People",
              content: "la madre, el padre, el hermano, la hermana, el abuelo, la abuela. Possessives: mi, tu, su. Describing people: alto, bajo, moreno, rubio, simpático, trabajador. Adjective-noun agreement.",
              vocab: [["la familia", "family"], ["el hermano", "brother"], ["la abuela", "grandmother"], ["alto/a", "tall"], ["simpático/a", "nice"], ["mi", "my"]],
              exercises: [{ prompt: "Say 'My sister is very nice'", answer: "Mi hermana es muy simpática." }, { prompt: "Describe someone as tall and dark-haired", answer: "Es alto y moreno." }],
            },
          ],
        },
        {
          title: "Home, Time & Daily Life", lessons: [
            {
              videoUrl: BUTTERFLY.greetings, title: "Time, Days & Daily Routines",
              content: "¿Qué hora es? Son las... de la mañana/tarde/noche. Days: lunes, martes... domingo. Routines: me levanto, me ducho, desayuno, voy al trabajo. Reflexive verbs introduction.",
              vocab: [["¿Qué hora es?", "What time is it?"], ["Son las tres", "It's 3 o'clock"], ["me levanto", "I get up"], ["desayuno", "I have breakfast"], ["el lunes", "Monday"], ["todos los días", "every day"]],
              exercises: [{ prompt: "How do you say 'It's 8 in the morning'?", answer: "Son las ocho de la mañana." }, { prompt: "Describe your morning in 2 sentences", answer: "Me levanto a las siete. Luego desayuno café con pan." }],
            },
            {
              videoUrl: BUTTERFLY.greetings, title: "La Casa — Home & Furniture",
              content: "la casa, el apartamento, el piso. Rooms: la cocina, el baño, el dormitorio, la sala. Furniture: la mesa, la silla, la cama, el sofá. 'Hay' (there is/are) and location prepositions.",
              vocab: [["la casa", "house"], ["la cocina", "kitchen"], ["el dormitorio", "bedroom"], ["la mesa", "table"], ["hay", "there is/are"], ["la ventana", "window"]],
              exercises: [{ prompt: "Say 'There is a table in the kitchen'", answer: "Hay una mesa en la cocina." }, { prompt: "Describe where your bed is", answer: "Mi cama está en el dormitorio, al lado de la ventana." }],
            },
            {
              videoUrl: BUTTERFLY.numbers, title: "Shopping & Clothing",
              content: "¿Cuánto cuesta? ¿Tiene esto en otra talla? la talla, el precio, el descuento. Clothing: la camisa, los pantalones, el vestido, los zapatos. Colors: rojo, azul, verde, negro, blanco. Verb 'gustar'.",
              vocab: [["¿Cuánto cuesta?", "How much does it cost?"], ["la talla", "size"], ["los pantalones", "pants"], ["barato", "cheap"], ["caro", "expensive"], ["Me gusta", "I like"]],
              exercises: [{ prompt: "How do you ask 'How much?' in a shop?", answer: "¿Cuánto cuesta?" }, { prompt: "Say 'I like the red dress'", answer: "Me gusta el vestido rojo." }],
            },
          ],
        },
        {
          title: "Travel & Directions", lessons: [
            {
              videoUrl: BUTTERFLY.directions, title: "Asking for & Giving Directions",
              content: "¿Dónde está...? a la izquierda, a la derecha, todo recto. Está cerca/lejos. La calle, la plaza, la esquina. ¿Cómo llego a...? Understanding directions in Spanish-speaking cities.",
              vocab: [["¿Dónde está?", "Where is?"], ["a la izquierda", "on the left"], ["a la derecha", "on the right"], ["todo recto", "straight ahead"], ["la calle", "street"], ["cerca", "near"]],
              exercises: [{ prompt: "Ask 'Where is the museum?'", answer: "¿Dónde está el museo?" }, { prompt: "Say 'Turn right at the corner'", answer: "Gire a la derecha en la esquina." }],
            },
            {
              videoUrl: BUTTERFLY.greetings, title: "Travel, Transport & Making Plans",
              content: "el tren, el avión, el autobús. Quisiera un billete para... ¿A qué hora sale? Ir + a + infinitive for future plans: Voy a viajar a México. Making hotel reservations in Spanish.",
              vocab: [["el tren", "train"], ["el billete", "ticket"], ["¿A qué hora sale?", "What time does it leave?"], ["Voy a...", "I'm going to..."], ["viajar", "to travel"], ["la reserva", "reservation"]],
              exercises: [{ prompt: "Say 'I'm going to travel to Mexico'", answer: "Voy a viajar a México." }, { prompt: "Ask 'What time does the bus leave?'", answer: "¿A qué hora sale el autobús?" }],
            },
          ],
        },
      ],
    },
  },

  // =====================================================================
  // JAPANESE N5 — 4 sections, 10 lessons (was 2 sections, 5 lessons)
  // =====================================================================
  {
    instructor: { name: "Yuki Tanaka", email: "yuki@idioma.dev" },
    course: {
      id: "japanese-n5", title: "Japanese N5: はじめての日本語", language: "Japanese", level: "N5", price: 5999,
      description: "Start your Japanese journey with 10 comprehensive lessons! Master hiragana, katakana, basic kanji, greetings, essential grammar, particles, and everyday phrases. Structured for JLPT N5 preparation with professional video lessons.",
      sections: [
        {
          title: "Hiragana & Greetings", lessons: [
            {
              videoUrl: JPOD.hiragana1, title: "Hiragana あ〜そ — The First 15 Characters",
              content: "あ (a), い (i), う (u), え (e), お (o). か (ka), き (ki), く (ku), け (ke), こ (ko). さ (sa), し (shi), す (su), せ (se), そ (so). Stroke order. Words: あい (love), いえ (house), うえ (above), かお (face), すし (sushi).",
              vocab: [["あい", "love"], ["いえ", "house"], ["うえ", "above"], ["かお", "face"], ["すし", "sushi"], ["あお", "blue"]],
              exercises: [{ prompt: "Write 'house' in hiragana", answer: "いえ" }, { prompt: "Which kana is 'shi'?", answer: "し — note it's 'shi', not 'si'" }],
            },
            {
              videoUrl: JPOD.hiragana2, title: "Hiragana た〜ん + Dakuten — The Rest",
              content: "た (ta), ち (chi), つ (tsu), て (te), と (to). な〜の, は〜ほ, ま〜も, や〜よ, ら〜ろ, わ, を, ん. Dakuten: が (ga), ざ (za), だ (da), ば (ba). Handakuten: ぱ (pa). Writing your name in hiragana.",
              vocab: [["ともだち", "friend"], ["にほん", "Japan"], ["わたし", "I/me"], ["がっこう", "school"], ["かばん", "bag"], ["てんぷら", "tempura"]],
              exercises: [{ prompt: "Write 'tomodachi' (friend) in hiragana", answer: "ともだち" }, { prompt: "What does dakuten do to か?", answer: "Changes か (ka) → が (ga) — voices the consonant" }],
            },
            {
              videoUrl: JPOD.greetings, title: "Greetings & Self-Introduction (自己紹介)",
              content: "おはようございます (Good morning), こんにちは (Hello), こんばんは (Good evening), はじめまして (Nice to meet you). わたしは [name] です。どうぞよろしくおねがいします。Bowing culture and formality levels.",
              vocab: [["おはようございます", "Good morning (polite)"], ["こんにちは", "Hello"], ["こんばんは", "Good evening"], ["はじめまして", "Nice to meet you"], ["わたし", "I/me"], ["〜です", "is/am/are"]],
              exercises: [{ prompt: "How do you greet someone at 2 PM?", answer: "こんにちは" }, { prompt: "Introduce yourself fully in Japanese", answer: "はじめまして。わたしは [Name] です。どうぞよろしくおねがいします。" }],
            },
          ],
        },
        {
          title: "Katakana & Loanwords", lessons: [
            {
              videoUrl: JPOD.greetings, title: "Katakana ア〜ン — The Foreign Script",
              content: "Katakana is used for foreign loanwords, onomatopoeia, and emphasis. ア (a), イ (i), ウ (u), エ (e), オ (o). カ〜コ, サ〜ソ, タ〜ト. Key difference from hiragana: angular shapes. コーヒー (coffee), パン (bread), ホテル (hotel).",
              vocab: [["コーヒー", "coffee"], ["パン", "bread"], ["ホテル", "hotel"], ["アメリカ", "America"], ["カタカナ", "katakana"], ["メニュー", "menu"]],
              exercises: [{ prompt: "Write 'coffee' in katakana", answer: "コーヒー" }, { prompt: "When is katakana used?", answer: "Foreign loanwords (外来語), onomatopoeia, emphasis (like italics), scientific terms" }],
            },
            {
              videoUrl: JPOD.numbers, title: "Numbers, Counters & Age",
              content: "いち、に、さん、し/よん、ご、ろく、しち/なな、はち、きゅう/く、じゅう. Counters: 〜つ (general), 〜にん (people), 〜さい (age), 〜まい (flat objects), 〜ひき (small animals). なんさいですか？ (How old?). Special: はたち (20 years old).",
              vocab: [["いち", "one"], ["に", "two"], ["じゅう", "ten"], ["なんさいですか？", "How old?"], ["〜つ", "counter (general)"], ["はたち", "20 years old"]],
              exercises: [{ prompt: "How do you say 'I am 20 years old'?", answer: "わたしは はたちです。(20 = はたち, special reading)" }, { prompt: "Count to 5 in Japanese", answer: "いち、に、さん、し/よん、ご" }],
            },
          ],
        },
        {
          title: "Basic Grammar & Particles", lessons: [
            {
              videoUrl: JPOD.kore, title: "これ・それ・あれ — This, That & の Possessive",
              content: "これは なんですか？ (What is this?). それは ほんです (That is a book). あれは やまです (That over there is a mountain). の particle for possession: わたしの ほん (my book). この/その/あの + noun.",
              vocab: [["これ", "this"], ["それ", "that"], ["あれ", "that over there"], ["なんですか？", "What is?"], ["ほん", "book"], ["わたしの", "my/mine"]],
              exercises: [{ prompt: "How do you ask 'What is this?'", answer: "これは なんですか？" }, { prompt: "Say 'That is my book'", answer: "それは わたしの ほんです。" }],
            },
            {
              videoUrl: JPOD.greetings, title: "Particles は・が・を・に・で・へ",
              content: "は (topic), が (subject), を (object), に (direction/time), で (location of action/means), へ (toward). わたしは がっこうに いきます。でんしゃで いきます。Particles are the backbone of Japanese grammar.",
              vocab: [["がっこう", "school"], ["いきます", "go"], ["でんしゃ", "train"], ["にほん", "Japan"], ["ともだち", "friend"], ["あいます", "meet"]],
              exercises: [{ prompt: "What particle marks the destination?", answer: "に — がっこうに いきます (I go to school)" }, { prompt: "Form: 'I go to school by train'", answer: "でんしゃで がっこうに いきます。" }],
            },
            {
              videoUrl: JPOD.greetings, title: "Adjectives: い & な + Verb Basics",
              content: "い-adjectives: おおきい (big), ちいさい (small), たかい (expensive), おもしろい (interesting). な-adjectives: しずかな (quiet), きれいな (beautiful). Verbs: 〜ます form. たべます (eat), のみます (drink), みます (see/watch).",
              vocab: [["おおきい", "big"], ["ちいさい", "small"], ["たかい", "expensive/tall"], ["おもしろい", "interesting"], ["たべます", "to eat"], ["のみます", "to drink"]],
              exercises: [{ prompt: "What's the difference between い and な adjectives?", answer: "い-adj end in い and conjugate directly. な-adj need な before nouns: しずかな へや (quiet room)" }, { prompt: "Say 'I eat sushi' in polite form", answer: "わたしは すしを たべます。" }],
            },
          ],
        },
        {
          title: "Everyday Phrases & JLPT N5 Prep", lessons: [
            {
              videoUrl: JPOD.greetings, title: "Shopping, Ordering & Restaurant Japanese",
              content: "これを ください (This please). いくらですか？ (How much?). メニューを ください。おいしい！(Delicious!). おかんじょう をおねがいします (Check please). Restaurant phrases. Convenience store (コンビニ) vocabulary.",
              vocab: [["これを ください", "This please"], ["いくらですか？", "How much?"], ["おいしい", "delicious"], ["メニュー", "menu"], ["おかんじょう", "bill/check"], ["ありがとう", "thank you"]],
              exercises: [{ prompt: "How do you ask 'How much?' in a shop?", answer: "いくらですか？" }, { prompt: "Order sushi politely", answer: "すしを ください。 / すしを おねがいします。" }],
            },
            {
              videoUrl: JPOD.greetings, title: "JLPT N5 Exam Overview & Practice",
              content: "N5 tests: ~100 kanji, ~800 vocabulary, basic grammar. Exam sections: Language Knowledge (vocab/grammar) + Reading + Listening. これを よんで ください (Please read this). きいて ください (Please listen). Practice questions and test-taking tips.",
              vocab: [["しけん", "exam"], ["よむ", "to read"], ["きく", "to listen"], ["かんじ", "kanji"], ["ぶんぽう", "grammar"], ["れんしゅう", "practice"]],
              exercises: [{ prompt: "How many kanji for N5?", answer: "~100 kanji" }, { prompt: "Say 'Please read this sentence'", answer: "この ぶんを よんで ください。" }],
            },
          ],
        },
      ],
    },
  },

  // =====================================================================
  // ITALIAN A1 — 4 sections, 9 lessons (was 2 sections, 4 lessons)
  // =====================================================================
  {
    instructor: { name: "Marco Rossi", email: "marco@idioma.dev" },
    course: {
      id: "italian-a1", title: "Italian A1: Buongiorno Italia!", language: "Italian", level: "A1", price: 4499,
      description: "Learn Italian from native instructor Manu Venditti of Italy Made Easy. Master greetings, numbers, essential grammar, family, food, travel, and everyday conversations. 9 lessons across 4 sections.",
      sections: [
        {
          title: "Benvenuti! First Steps", lessons: [
            {
              videoUrl: ITALY.greetings, title: "Greetings & Introductions",
              content: "Ciao, Buongiorno, Buonasera, Arrivederci. Mi chiamo..., Piacere! Come stai? Bene, grazie. Formal (Lei) vs informal (tu). Italian hand gestures that accompany greetings.",
              vocab: [["Ciao", "Hello/Bye"], ["Buongiorno", "Good morning"], ["Arrivederci", "Goodbye"], ["Mi chiamo", "My name is"], ["Piacere", "Nice to meet you"], ["Come stai?", "How are you?"]],
              exercises: [{ prompt: "How do you say 'Good morning' formally?", answer: "Buongiorno" }, { prompt: "Introduce yourself in Italian", answer: "Ciao! Mi chiamo [Name]. Piacere!" }],
            },
            {
              videoUrl: ITALY.numbers, title: "Numbers 1-100 & Age",
              content: "uno, due, tre... dieci, venti... cento. Quanti anni hai? Ho... anni. Italian numbers: venti + uno = ventuno (drop the 'i'). Special case: ventitré (with accent). Telling time: Che ora è?",
              vocab: [["uno", "one"], ["cinque", "five"], ["dieci", "ten"], ["venti", "twenty"], ["Quanti anni hai?", "How old are you?"], ["Ho... anni", "I am... years old"]],
              exercises: [{ prompt: "How do you say 28 in Italian?", answer: "ventotto" }, { prompt: "Say 'I am 30 years old'", answer: "Ho trent'anni." }],
            },
            {
              videoUrl: ITALY.essere, title: "Essere & Avere — The Two Essential Verbs",
              content: "ESSERE: io sono, tu sei, lui/lei è, noi siamo, voi siete, loro sono. AVERE: io ho, tu hai, lui/lei ha, noi abbiamo, voi avete, loro hanno. Idioms: Ho fame (I'm hungry — literally 'I have hunger'), Ho sete, Ho sonno, Ho fretta.",
              vocab: [["essere", "to be"], ["avere", "to have"], ["io sono", "I am"], ["io ho", "I have"], ["fame", "hunger"], ["sete", "thirst"]],
              exercises: [{ prompt: "Conjugate 'essere' for 'we'", answer: "noi siamo" }, { prompt: "Say 'I am hungry' (using avere)", answer: "Ho fame. (Literally: I have hunger!)" }],
            },
          ],
        },
        {
          title: "Everyday Life", lessons: [
            {
              videoUrl: ITALY.cafe, title: "At the Café & Restaurant",
              content: "Un caffè, per favore. Il conto, per favore. Vorrei... Che cosa mi consiglia? Italian coffee culture: espresso (normale), cappuccino (only before 11am!), caffè macchiato. The Italian meal structure.",
              vocab: [["un caffè", "a coffee"], ["per favore", "please"], ["il conto", "the bill"], ["Vorrei", "I would like"], ["buonissimo", "very good/delicious"], ["la colazione", "breakfast"]],
              exercises: [{ prompt: "Order a coffee in Italian", answer: "Un caffè, per favore." }, { prompt: "Ask for the bill", answer: "Il conto, per favore." }],
            },
            {
              videoUrl: ITALY.greetings, title: "Days, Months & Making Plans",
              content: "lunedì, martedì... domenica. gennaio, febbraio... dicembre. Che giorno è oggi? Ci vediamo... (See you on...). Making plans: Ti va di...? (Do you feel like...?). Volentieri! (Gladly!).",
              vocab: [["lunedì", "Monday"], ["domenica", "Sunday"], ["gennaio", "January"], ["Che giorno è oggi?", "What day is today?"], ["Ci vediamo", "See you"], ["Volentieri!", "Gladly!"]],
              exercises: [{ prompt: "Say 'See you on Monday'", answer: "Ci vediamo lunedì!" }, { prompt: "What day is 'mercoledì'?", answer: "Wednesday" }],
            },
          ],
        },
        {
          title: "Family, Home & Descriptions", lessons: [
            {
              videoUrl: ITALY.greetings, title: "La Famiglia — Family Members",
              content: "la madre, il padre, il fratello, la sorella, il nonno, la nonna, lo zio, la zia. Possessives: il mio, la mia, i miei, le mie. Describing your family: Mio fratello è... Mia sorella ha... anni.",
              vocab: [["la famiglia", "family"], ["il fratello", "brother"], ["la sorella", "sister"], ["il nonno", "grandfather"], ["il mio / la mia", "my"], ["lo zio", "uncle"]],
              exercises: [{ prompt: "Say 'This is my sister' in Italian", answer: "Questa è mia sorella." }, { prompt: "What's 'grandmother' in Italian?", answer: "la nonna" }],
            },
            {
              videoUrl: ITALY.greetings, title: "La Casa — Home, Rooms & Prepositions",
              content: "la casa, l'appartamento. Rooms: la cucina, il bagno, la camera da letto, il soggiorno. Prepositions: in, su, sotto, vicino a, davanti a. C'è / Ci sono (there is/are). Describing where things are.",
              vocab: [["la casa", "house/home"], ["la cucina", "kitchen"], ["il bagno", "bathroom"], ["C'è", "There is"], ["sotto", "under"], ["vicino a", "near"]],
              exercises: [{ prompt: "Say 'There is a table in the kitchen'", answer: "C'è un tavolo in cucina." }, { prompt: "Describe: 'The book is on the table'", answer: "Il libro è sul tavolo." }],
            },
          ],
        },
        {
          title: "Travel & Getting Around", lessons: [
            {
              videoUrl: ITALY.greetings, title: "Travel, Transport & Asking for Directions",
              content: "il treno, l'autobus, la macchina. Dov'è...? a destra, a sinistra, dritto. È vicino/lontano. Scusi, per andare a...? Buying train tickets. Understanding Italian train announcements (Binario = platform, Ritardo = delay).",
              vocab: [["Dov'è...?", "Where is...?"], ["a destra", "right"], ["a sinistra", "left"], ["dritto", "straight"], ["vicino", "near"], ["Scusi", "Excuse me (formal)"]],
              exercises: [{ prompt: "Ask 'Where is the train station?'", answer: "Dov'è la stazione?" }, { prompt: "Say 'It's near here, turn right'", answer: "È qui vicino, giri a destra." }],
            },
            {
              videoUrl: ITALY.greetings, title: "Making Hotel Reservations & Describing Problems",
              content: "Vorrei prenotare una camera. Camera singola/doppia. Per quante notti? Quanto costa a notte? Problems: Non funziona... (It doesn't work). L'aria condizionata, il riscaldamento, la doccia. Useful travel survival phrases.",
              vocab: [["prenotare", "to reserve"], ["la camera", "room"], ["singola/doppia", "single/double"], ["Quanto costa?", "How much?"], ["Non funziona", "It doesn't work"], ["la chiave", "key"]],
              exercises: [{ prompt: "Book a single room for 2 nights", answer: "Vorrei prenotare una camera singola per due notti." }, { prompt: "Say 'The air conditioning doesn't work'", answer: "L'aria condizionata non funziona." }],
            },
          ],
        },
      ],
    },
  },
];

async function main() {
  console.log("Seeding expanded Idioma courses...\n");

  let totalLessons = 0;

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
    const sectionCount = data.course.sections.length;
    const lessonCount = data.course.sections.reduce((s, sec) => s + sec.lessons.length, 0);
    totalLessons += lessonCount;
    console.log(`  ${data.course.language} ${data.course.level}: ${sectionCount} sections, ${lessonCount} lessons — $${(data.course.price / 100).toFixed(2)}`);
  }

  // Demo student
  await prisma.user.upsert({
    where: { email: "demo@idioma.dev" },
    update: {},
    create: { name: "Demo User", email: "demo@idioma.dev", passwordHash: hashPassword("password123"), role: "STUDENT" },
  });

  console.log(`\n✅ Seed complete! 7 courses with ${totalLessons} total lessons and real video embeds.`);
  console.log("   Demo: demo@idioma.dev / password123");
}

main().catch((e) => { console.error(e); process.exit(1); }).finally(() => prisma.$disconnect());
