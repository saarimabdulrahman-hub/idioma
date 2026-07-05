import { PrismaClient } from "@prisma/client";
import { randomBytes, scryptSync } from "crypto";

const prisma = new PrismaClient();

function hashPassword(password: string): string {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

const COURSES = [
  {
    instructor: { name: "Maria Schmidt", email: "maria@idioma.dev", bio: "Native German speaker with 10+ years of teaching experience." },
    course: {
      title: "German A1 Complete: From Zero to Conversational",
      language: "German", level: "A1", price: 4999,
      videoUrl: "https://www.youtube.com/embed/6Ka_3Rq8JZ4",
      description: "Start your German journey here. Learn essential vocabulary, master basic grammar, and build confidence in everyday conversations. Perfect for absolute beginners. By the end of this course, you'll be able to introduce yourself, order at restaurants, ask for directions, and hold simple conversations.",
      sections: [
        {
          title: "Getting Started",
          lessons: [
            { title: "Welcome & Overview", content: "Willkommen! In this course, you'll learn essential German vocabulary (500+ words), basic grammar structures, how to introduce yourself, how to order at a restaurant, and much more. Let's begin!", vocab: [["Hallo", "Hello"], ["Tschüss", "Bye"], ["Bitte", "Please"], ["Danke", "Thank you"]], exercises: [{ prompt: "How do you say 'Hello' in German?", answer: "Hallo" }] },
            { title: "Alphabet & Pronunciation", content: "The German alphabet has 26 standard letters plus 4 special characters: ä, ö, ü, and ß. 'ei' sounds like 'eye', 'ie' sounds like 'ee', 'sch' sounds like 'sh'.", vocab: [["das Alphabet", "the alphabet"], ["die Aussprache", "the pronunciation"], ["der Buchstabe", "the letter"]], exercises: [{ prompt: "How would you pronounce 'die' in German?", answer: "Like 'dee' — 'ie' makes a long 'ee' sound" }] },
          ]
        },
        {
          title: "Introductions & Greetings",
          lessons: [
            { title: "Greeting People", content: "Informal: Hallo! (Hello), Tschüss! (Bye). Formal: Guten Morgen (Good morning), Guten Tag (Good day), Guten Abend (Good evening), Auf Wiedersehen (Goodbye formal).", vocab: [["Guten Morgen", "Good morning"], ["Guten Tag", "Good day"], ["Guten Abend", "Good evening"], ["Auf Wiedersehen", "Goodbye (formal)"]], exercises: [{ prompt: "Which greeting for a business meeting at 2 PM?", answer: "Guten Tag" }] },
            { title: "Introducing Yourself", content: "Key phrases: Ich heiße [name] (My name is...), Ich komme aus [country] (I come from...), Ich wohne in [city] (I live in...).", vocab: [["ich heiße", "my name is"], ["ich komme aus", "I come from"], ["ich wohne in", "I live in"], ["Wie heißt du?", "What's your name?"]], exercises: [{ prompt: "Write: 'My name is Anna and I come from England' in German.", answer: "Ich heiße Anna und ich komme aus England." }] },
          ]
        },
      ],
    },
  },
  {
    instructor: { name: "Maria Schmidt", email: "maria@idioma.dev", bio: "Native German speaker with 10+ years of teaching experience." },
    course: {
      title: "German A2: Expanding Your Horizons",
      language: "German", level: "A2", price: 5499,
      videoUrl: "https://www.youtube.com/embed/RuGmc662HDg",
      description: "Build on your A1 foundation. Learn to handle routine situations, describe your background, express preferences, and understand common phrases about shopping, work, and family. Master 300+ new vocabulary words and essential grammar for daily life.",
      sections: [
        {
          title: "Shopping & Food",
          lessons: [
            { title: "At the Supermarket", content: "Learn how to navigate a German supermarket. Key phrases: Wo finde ich...? (Where do I find...?), Was kostet...? (How much is...?), Ich hätte gern... (I would like...).", vocab: [["der Supermarkt", "supermarket"], ["das Brot", "bread"], ["die Milch", "milk"], ["der Käse", "cheese"], ["das Gemüse", "vegetables"]], exercises: [{ prompt: "How do you say 'I would like 500g of cheese'?", answer: "Ich hätte gern 500 Gramm Käse." }] },
            { title: "At the Restaurant", content: "Ordering food and drinks. Ich möchte... (I would like...), Die Rechnung, bitte (The bill, please), Das schmeckt gut! (This tastes good!).", vocab: [["das Restaurant", "restaurant"], ["die Speisekarte", "menu"], ["die Rechnung", "the bill"], ["der Kellner", "waiter"]], exercises: [{ prompt: "How do you ask for the bill?", answer: "Die Rechnung, bitte." }] },
          ]
        },
      ],
    },
  },
  {
    instructor: { name: "Pierre Dubois", email: "pierre@idioma.dev", bio: "French language specialist from Paris. 8 years teaching experience." },
    course: {
      title: "French A1: Parlons Français!",
      language: "French", level: "A1", price: 4499,
      videoUrl: "https://www.youtube.com/embed/ujDtm0hZyII",
      description: "Begin your French journey! Learn essential vocabulary, master pronunciation, and build confidence in everyday conversations. From bonjour to ordering croissants, you'll be speaking French from day one.",
      sections: [
        {
          title: "First Steps",
          lessons: [
            { title: "Bonjour! First Words", content: "Bonjour (Hello), Salut (Hi), Merci (Thank you), S'il vous plaît (Please), Au revoir (Goodbye). French has formal (vous) and informal (tu) ways of addressing people.", vocab: [["Bonjour", "Hello"], ["Salut", "Hi"], ["Merci", "Thank you"], ["Au revoir", "Goodbye"]], exercises: [{ prompt: "How do you say 'Thank you very much'?", answer: "Merci beaucoup" }] },
            { title: "Je m'appelle...", content: "Introduce yourself: Je m'appelle [name], Je suis [nationality], J'habite à [city]. The verb 'être' (to be): je suis, tu es, il/elle est.", vocab: [["Je m'appelle", "My name is"], ["Je suis", "I am"], ["J'habite à", "I live in"]], exercises: [{ prompt: "Say 'My name is Pierre' in French.", answer: "Je m'appelle Pierre." }] },
          ]
        },
      ],
    },
  },
  {
    instructor: { name: "Sofia García", email: "sofia@idioma.dev", bio: "Spanish teacher from Madrid. DELE examiner with 12 years experience." },
    course: {
      title: "Spanish A1: ¡Vamos a Aprender!",
      language: "Spanish", level: "A1", price: 4499,
      videoUrl: "https://www.youtube.com/embed/UqkJj9lNQ78",
      description: "Learn Spanish from a native Madrileña! Master greetings, numbers, basic grammar, and everyday vocabulary. By the end, you'll handle basic conversations with confidence. ¡Olé!",
      sections: [
        {
          title: "Primeros Pasos",
          lessons: [
            { title: "¡Hola! Greetings", content: "Hola (Hello), Buenos días (Good morning), Buenas tardes (Good afternoon), Buenas noches (Good night), Adiós (Goodbye), Hasta luego (See you later).", vocab: [["Hola", "Hello"], ["Buenos días", "Good morning"], ["Buenas tardes", "Good afternoon"], ["Adiós", "Goodbye"]], exercises: [{ prompt: "How do you say 'Good morning' in Spanish?", answer: "Buenos días" }] },
            { title: "Me llamo...", content: "Introduce yourself: Me llamo [name], Soy de [country], Vivo en [city]. The verb 'ser' (to be): yo soy, tú eres, él/ella es.", vocab: [["Me llamo", "My name is"], ["Soy de", "I am from"], ["Vivo en", "I live in"]], exercises: [{ prompt: "Say 'I am from Spain' in Spanish.", answer: "Soy de España." }] },
          ]
        },
      ],
    },
  },
  {
    instructor: { name: "Yuki Tanaka", email: "yuki@idioma.dev", bio: "Certified Japanese language instructor. 6 years teaching JLPT preparation." },
    course: {
      title: "Japanese N5: はじめての日本語",
      language: "Japanese", level: "A1", price: 5999,
      videoUrl: "https://www.youtube.com/embed/6p9IlOPxluM",
      description: "Start learning Japanese! Master hiragana, katakana, basic kanji, and essential phrases. Learn proper pronunciation and understand Japanese culture along the way. Perfect for JLPT N5 preparation.",
      sections: [
        {
          title: "ひらがな (Hiragana)",
          lessons: [
            { title: "あいうえお — The Basics", content: "Learn the first 5 hiragana: あ (a), い (i), う (u), え (e), お (o). Practice writing each character and saying simple words: あい (love), いえ (house), うえ (above).", vocab: [["あい", "love"], ["いえ", "house"], ["うえ", "above"], ["え", "picture"], ["おかね", "money"]], exercises: [{ prompt: "Write 'house' in hiragana.", answer: "いえ" }] },
            { title: "Greetings in Japanese", content: "おはようございます (Good morning), こんにちは (Hello), こんばんは (Good evening), ありがとうございます (Thank you). Bowing is important — the deeper the bow, the more respect.", vocab: [["おはよう", "Good morning (casual)"], ["こんにちは", "Hello/Good afternoon"], ["ありがとう", "Thank you (casual)"]], exercises: [{ prompt: "How do you say 'Good morning' formally?", answer: "おはようございます" }] },
          ]
        },
      ],
    },
  },
  {
    instructor: { name: "Marco Rossi", email: "marco@idioma.dev", bio: "Italian language professor from Rome. 15 years teaching experience." },
    course: {
      title: "Italian A1: Buongiorno Italia!",
      language: "Italian", level: "A1", price: 4499,
      videoUrl: "https://www.youtube.com/embed/iZwfA8wCnmQ",
      description: "Learn Italian from a native Roman! Master greetings, numbers, basic grammar, and everyday vocabulary. By the end, you'll order coffee like a local and navigate Italian cities with confidence.",
      sections: [
        { title: "Benvenuti!", lessons: [
          { title: "Ciao! First Words", content: "Ciao (Hello/Bye), Buongiorno (Good morning), Buonasera (Good evening), Arrivederci (Goodbye), Grazie (Thank you), Prego (You're welcome).", vocab: [["Ciao", "Hello/Bye"], ["Buongiorno", "Good morning"], ["Grazie", "Thank you"], ["Prego", "You're welcome"]], exercises: [{ prompt: "How do you say 'Good morning' in Italian?", answer: "Buongiorno" }] },
          { title: "Mi chiamo...", content: "Introduce yourself: Mi chiamo [name], Sono di [country], Piacere (Nice to meet you). The verb 'essere' (to be): io sono, tu sei, lui/lei è.", vocab: [["Mi chiamo", "My name is"], ["Sono di", "I am from"], ["Piacere", "Nice to meet you"]], exercises: [{ prompt: "Say 'My name is Marco' in Italian.", answer: "Mi chiamo Marco." }] },
        ]},
      ],
    },
  },
  {
    instructor: { name: "Maria Schmidt", email: "maria@idioma.dev", bio: "Native German speaker with 10+ years of teaching experience." },
    course: {
      title: "German B1: Intermediate Mastery",
      language: "German", level: "B1", price: 5999,
      videoUrl: "https://www.youtube.com/embed/xfT5K2nxQ1o",
      description: "Take your German to the next level. Master complex grammar, build a rich vocabulary, and gain confidence for real conversations. Ideal for Goethe-Zertifikat B1 preparation. Covers Perfekt vs Präteritum, subordinate clauses, modal verbs, and more.",
      sections: [
        { title: "Past Tenses", lessons: [
          { title: "Perfekt vs Präteritum", content: "German has two main past tenses. Perfekt (spoken): Ich habe gegessen (I ate). Präteritum (written/formal): Ich aß. Most verbs use 'haben' as auxiliary, but movement/change verbs use 'sein'.", vocab: [["gegessen", "eaten"], ["gefahren", "driven/gone"], ["geschlafen", "slept"], ["geblieben", "stayed"]], exercises: [{ prompt: "Form the Perfekt: 'Ich ___ nach Berlin ___' (fahren)", answer: "Ich bin nach Berlin gefahren." }] },
          { title: "Modal Verbs in Past", content: "Modal verbs in Perfekt use double infinitive: Ich habe gehen müssen (I had to go). The modal stays in infinitive form at the end.", vocab: [["müssen", "must/have to"], ["können", "can"], ["dürfen", "may/allowed to"], ["wollen", "want to"]], exercises: [{ prompt: "Translate: 'I had to work yesterday'", answer: "Ich habe gestern arbeiten müssen." }] },
        ]},
        { title: "Complex Sentences", lessons: [
          { title: "weil, dass, obwohl", content: "Subordinate clauses push the conjugated verb to the END. Weil: Ich bin müde, weil ich wenig geschlafen habe. Dass: Ich weiß, dass du recht hast. Obwohl: Obwohl es regnet, gehe ich spazieren.", vocab: [["weil", "because"], ["dass", "that"], ["obwohl", "although"], ["während", "while/during"]], exercises: [{ prompt: "Combine: 'I am happy. The sun is shining.' using 'weil'", answer: "Ich bin glücklich, weil die Sonne scheint." }] },
        ]},
      ],
    },
  },
];

async function main() {
  console.log("Seeding Idioma database...\n");

  for (const data of COURSES) {
    // Create or find instructor
    const instructor = await prisma.user.upsert({
      where: { email: data.instructor.email },
      update: {},
      create: {
        name: data.instructor.name,
        email: data.instructor.email,
        passwordHash: hashPassword("password123"),
        role: "INSTRUCTOR",
      },
    });
    console.log(`Instructor: ${instructor.name}`);

    // Create course
    const course = await prisma.course.upsert({
      where: { id: `${data.course.language.toLowerCase()}-${data.course.level.toLowerCase()}` },
      update: {},
      create: {
        id: `${data.course.language.toLowerCase()}-${data.course.level.toLowerCase()}`,
        instructorId: instructor.id,
        title: data.course.title,
        language: data.course.language,
        level: data.course.level,
        description: data.course.description,
        price: data.course.price,
        status: "PUBLISHED",
      },
    });
    console.log(`  Course: ${course.title} ($${(course.price / 100).toFixed(2)})`);

    // Create sections and lessons
    for (const [si, sectionData] of data.course.sections.entries()) {
      await prisma.section.upsert({
        where: { id: `${course.id}-section-${si}` },
        update: {},
        create: {
          id: `${course.id}-section-${si}`,
          courseId: course.id,
          title: sectionData.title,
          order: si,
          lessons: {
            create: sectionData.lessons.map((lesson, li) => ({
              id: `${course.id}-section-${si}-lesson-${li}`,
              title: lesson.title,
              content: lesson.content,
              videoUrl: si === 0 && li === 0 ? data.course.videoUrl : null,
              order: li,
              vocab: {
                create: lesson.vocab.map(([word, translation]) => ({ id: `${course.id}-s${si}-l${li}-v-${word}`, word, translation })),
              },
              exercises: {
                create: lesson.exercises.map((ex, ei) => ({ id: `${course.id}-s${si}-l${li}-e-${ei}`, prompt: ex.prompt, answerKey: ex.answer })),
              },
            })),
          },
        },
      });
      console.log(`    Section ${si + 1}: ${sectionData.title} (${sectionData.lessons.length} lessons)`);
    }
  }

  // Create demo student
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync("password123", salt, 64).toString("hex");
  await prisma.user.upsert({
    where: { email: "demo@idioma.dev" },
    update: {},
    create: { name: "Demo User", email: "demo@idioma.dev", passwordHash: `${salt}:${hash}`, role: "STUDENT" },
  });

  console.log("\n✅ Seed complete!");
  console.log("   Demo login: demo@idioma.dev / password123");
  console.log("   Instructors: maria@idioma.dev, pierre@idioma.dev, sofia@idioma.dev, yuki@idioma.dev / password123");
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());
