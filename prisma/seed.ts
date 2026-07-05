import { PrismaClient } from "@prisma/client";
import { randomBytes, scryptSync } from "crypto";

const prisma = new PrismaClient();

function hashPassword(password: string): string {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

const COURSES = [
  // ---- GERMAN A1 ----
  {
    instructor: { name: "Maria Schmidt", email: "maria@idioma.dev", bio: "Native German speaker with 10+ years of teaching experience." },
    course: {
      title: "German A1 Complete: From Zero to Conversational",
      language: "German", level: "A1", price: 4999,
      description: "Start your German journey here. Learn essential vocabulary, master basic grammar, and build confidence in everyday conversations.",
      sections: [
        {
          title: "Getting Started",
          lessons: [
            { title: "Alphabet & Pronunciation", videoUrl: "https://www.youtube.com/embed/6Ka_3Rq8JZ4", content: "The German alphabet has 26 standard letters plus 4 special characters: ä, ö, ü, and ß. Practice each letter's pronunciation.", vocab: [["das Alphabet", "alphabet"], ["die Aussprache", "pronunciation"], ["der Buchstabe", "letter"]], exercises: [{ prompt: "How do you pronounce 'ß'?", answer: "Like a sharp 's' sound, as in 'Straße'" }] },
            { title: "Greeting People", videoUrl: "https://www.youtube.com/embed/RuGmc662HDg", content: "Informal: Hallo, Tschüss. Formal: Guten Morgen, Guten Tag, Guten Abend, Auf Wiedersehen.", vocab: [["Hallo", "Hello"], ["Guten Morgen", "Good morning"], ["Tschüss", "Bye"], ["Auf Wiedersehen", "Goodbye (formal)"]], exercises: [{ prompt: "How do you greet someone at 2 PM in a business meeting?", answer: "Guten Tag" }] },
            { title: "Introducing Yourself", videoUrl: "https://www.youtube.com/embed/xfT5K2nxQ1o", content: "Ich heiße [name]. Ich komme aus [country]. Ich wohne in [city]. Wie heißt du?", vocab: [["ich heiße", "my name is"], ["ich komme aus", "I come from"], ["ich wohne in", "I live in"], ["Wie heißt du?", "What's your name?"]], exercises: [{ prompt: "Introduce yourself in German", answer: "Ich heiße Anna. Ich komme aus England." }] },
          ]
        },
      ],
    },
  },
  // ---- GERMAN A2 ----
  {
    instructor: { name: "Maria Schmidt", email: "maria@idioma.dev", bio: "Native German speaker with 10+ years of teaching experience." },
    course: {
      title: "German A2: Expanding Your Horizons",
      language: "German", level: "A2", price: 5499,
      description: "Build on your A1 foundation. Handle routine situations, describe your background, and express preferences.",
      sections: [
        {
          title: "Daily Life",
          lessons: [
            { title: "At the Supermarket", videoUrl: "https://www.youtube.com/embed/6Ka_3Rq8JZ4", content: "Wo finde ich...? Was kostet...? Ich hätte gern... Numbers and prices in German.", vocab: [["der Supermarkt", "supermarket"], ["das Brot", "bread"], ["die Milch", "milk"], ["Was kostet...?", "How much is...?"]], exercises: [{ prompt: "How do you say 'I would like 500g of cheese'?", answer: "Ich hätte gern 500 Gramm Käse." }] },
            { title: "At the Restaurant", videoUrl: "https://www.youtube.com/embed/RuGmc662HDg", content: "Ordering food: Ich möchte..., Die Rechnung bitte, Das schmeckt gut!", vocab: [["das Restaurant", "restaurant"], ["die Speisekarte", "menu"], ["die Rechnung", "bill"], ["der Kellner", "waiter"]], exercises: [{ prompt: "How do you ask for the bill?", answer: "Die Rechnung, bitte." }] },
          ]
        },
      ],
    },
  },
  // ---- GERMAN B1 ----
  {
    instructor: { name: "Maria Schmidt", email: "maria@idioma.dev", bio: "Native German speaker with 10+ years of teaching experience." },
    course: {
      title: "German B1: Intermediate Mastery",
      language: "German", level: "B1", price: 5999,
      description: "Master complex grammar, build rich vocabulary, and gain confidence for real conversations. Goethe B1 preparation.",
      sections: [
        {
          title: "Past Tenses & Complex Sentences",
          lessons: [
            { title: "Perfekt vs Präteritum", videoUrl: "https://www.youtube.com/embed/xfT5K2nxQ1o", content: "Perfekt (spoken): Ich habe gegessen. Präteritum (written): Ich aß. Most verbs use 'haben', movement verbs use 'sein'.", vocab: [["gegessen", "eaten"], ["gefahren", "driven"], ["geschlafen", "slept"], ["geblieben", "stayed"]], exercises: [{ prompt: "Form Perfekt: 'Ich ___ nach Berlin ___' (fahren)", answer: "Ich bin nach Berlin gefahren." }] },
            { title: "weil, dass, obwohl", videoUrl: "https://www.youtube.com/embed/6Ka_3Rq8JZ4", content: "Subordinate clauses push the verb to the END. Ich bin müde, weil ich wenig geschlafen habe.", vocab: [["weil", "because"], ["dass", "that"], ["obwohl", "although"]], exercises: [{ prompt: "Combine using 'weil': I'm happy. The sun is shining.", answer: "Ich bin glücklich, weil die Sonne scheint." }] },
          ]
        },
      ],
    },
  },
  // ---- FRENCH A1 ----
  {
    instructor: { name: "Pierre Dubois", email: "pierre@idioma.dev", bio: "French language specialist from Paris. 8 years teaching experience." },
    course: {
      title: "French A1: Parlons Français!",
      language: "French", level: "A1", price: 4499,
      description: "Begin your French journey! Learn essential vocabulary, master pronunciation, and build confidence.",
      sections: [
        {
          title: "First Steps",
          lessons: [
            { title: "Bonjour! Greetings", videoUrl: "https://www.youtube.com/embed/ujDtm0hZyII", content: "Bonjour (Hello), Salut (Hi), Merci (Thank you), S'il vous plaît (Please), Au revoir (Goodbye).", vocab: [["Bonjour", "Hello"], ["Salut", "Hi"], ["Merci", "Thank you"], ["Au revoir", "Goodbye"]], exercises: [{ prompt: "How do you say 'Thank you very much'?", answer: "Merci beaucoup" }] },
            { title: "Je m'appelle...", videoUrl: "https://www.youtube.com/embed/ujDtm0hZyII", content: "Je m'appelle [name], Je suis [nationality], J'habite à [city]. The verb 'être': je suis, tu es.", vocab: [["Je m'appelle", "My name is"], ["Je suis", "I am"], ["J'habite à", "I live in"]], exercises: [{ prompt: "Say 'My name is Pierre' in French.", answer: "Je m'appelle Pierre." }] },
          ]
        },
      ],
    },
  },
  // ---- SPANISH A1 ----
  {
    instructor: { name: "Sofía García", email: "sofia@idioma.dev", bio: "Spanish teacher from Madrid. DELE examiner with 12 years experience." },
    course: {
      title: "Spanish A1: ¡Vamos a Aprender!",
      language: "Spanish", level: "A1", price: 4499,
      description: "Learn Spanish from a native Madrileña! Master greetings, numbers, basic grammar, and everyday vocabulary.",
      sections: [
        {
          title: "Primeros Pasos",
          lessons: [
            { title: "¡Hola! Greetings", videoUrl: "https://www.youtube.com/embed/UqkJj9lNQ78", content: "Hola, Buenos días, Buenas tardes, Buenas noches, Adiós, Hasta luego.", vocab: [["Hola", "Hello"], ["Buenos días", "Good morning"], ["Buenas tardes", "Good afternoon"], ["Adiós", "Goodbye"]], exercises: [{ prompt: "How do you say 'Good morning'?", answer: "Buenos días" }] },
            { title: "Me llamo...", videoUrl: "https://www.youtube.com/embed/UqkJj9lNQ78", content: "Me llamo [name], Soy de [country], Vivo en [city]. The verb 'ser': yo soy, tú eres.", vocab: [["Me llamo", "My name is"], ["Soy de", "I am from"], ["Vivo en", "I live in"]], exercises: [{ prompt: "Say 'I am from Spain' in Spanish.", answer: "Soy de España." }] },
          ]
        },
      ],
    },
  },
  // ---- JAPANESE N5 ----
  {
    instructor: { name: "Yuki Tanaka", email: "yuki@idioma.dev", bio: "Certified Japanese language instructor. 6 years teaching JLPT preparation." },
    course: {
      title: "Japanese N5: はじめての日本語",
      language: "Japanese", level: "N5", price: 5999,
      description: "Start learning Japanese! Master hiragana, katakana, basic kanji, and essential phrases.",
      sections: [
        {
          title: "ひらがな (Hiragana)",
          lessons: [
            { title: "あいうえお — The Basics", videoUrl: "https://www.youtube.com/embed/6p9IlOPxluM", content: "Learn the first 5 hiragana: あ (a), い (i), う (u), え (e), お (o).", vocab: [["あい", "love"], ["いえ", "house"], ["うえ", "above"], ["おかね", "money"]], exercises: [{ prompt: "Write 'house' in hiragana.", answer: "いえ" }] },
            { title: "Greetings in Japanese", videoUrl: "https://www.youtube.com/embed/6p9IlOPxluM", content: "おはようございます (Good morning), こんにちは (Hello), ありがとうございます (Thank you).", vocab: [["おはよう", "Good morning (casual)"], ["こんにちは", "Hello"], ["ありがとう", "Thank you"]], exercises: [{ prompt: "How do you say 'Good morning' formally?", answer: "おはようございます" }] },
          ]
        },
      ],
    },
  },
  // ---- ITALIAN A1 ----
  {
    instructor: { name: "Marco Rossi", email: "marco@idioma.dev", bio: "Italian language professor from Rome. 15 years teaching experience." },
    course: {
      title: "Italian A1: Buongiorno Italia!",
      language: "Italian", level: "A1", price: 4499,
      description: "Learn Italian from a native Roman! Master greetings, numbers, basic grammar, and everyday vocabulary.",
      sections: [
        {
          title: "Benvenuti!",
          lessons: [
            { title: "Ciao! First Words", videoUrl: "https://www.youtube.com/embed/iZwfA8wCnmQ", content: "Ciao (Hello/Bye), Buongiorno (Good morning), Buonasera (Good evening), Arrivederci (Goodbye), Grazie (Thank you).", vocab: [["Ciao", "Hello/Bye"], ["Buongiorno", "Good morning"], ["Grazie", "Thank you"], ["Prego", "You're welcome"]], exercises: [{ prompt: "How do you say 'Good morning' in Italian?", answer: "Buongiorno" }] },
            { title: "Mi chiamo...", videoUrl: "https://www.youtube.com/embed/iZwfA8wCnmQ", content: "Mi chiamo [name], Sono di [country], Piacere (Nice to meet you). The verb 'essere': io sono, tu sei.", vocab: [["Mi chiamo", "My name is"], ["Sono di", "I am from"], ["Piacere", "Nice to meet you"]], exercises: [{ prompt: "Say 'My name is Marco' in Italian.", answer: "Mi chiamo Marco." }] },
          ]
        },
      ],
    },
  },
];

async function main() {
  console.log("Seeding Idioma database...\n");

  for (const data of COURSES) {
    const instructor = await prisma.user.upsert({
      where: { email: data.instructor.email },
      update: {},
      create: { name: data.instructor.name, email: data.instructor.email, passwordHash: hashPassword("password123"), role: "INSTRUCTOR" },
    });
    console.log(`Instructor: ${instructor.name}`);

    const cid = `${data.course.language.toLowerCase()}-${data.course.level.toLowerCase()}`.replace(/[^a-z0-9-]/g, "");
    const course = await prisma.course.upsert({
      where: { id: cid },
      update: { title: data.course.title, description: data.course.description, price: data.course.price },
      create: { id: cid, instructorId: instructor.id, title: data.course.title, language: data.course.language, level: data.course.level, description: data.course.description, price: data.course.price, status: "PUBLISHED" },
    });
    console.log(`  Course: ${course.title} ($${(course.price / 100).toFixed(2)})`);

    // Delete old sections and recreate
    await prisma.section.deleteMany({ where: { courseId: course.id } });

    for (const [si, sectionData] of data.course.sections.entries()) {
      const section = await prisma.section.create({
        data: {
          courseId: course.id, title: sectionData.title, order: si,
          lessons: {
            create: sectionData.lessons.map((lesson, li) => ({
              title: lesson.title, content: lesson.content, videoUrl: lesson.videoUrl || null, order: li,
              vocab: { create: lesson.vocab.map(([word, translation]) => ({ word, translation })) },
              exercises: { create: lesson.exercises.map((ex) => ({ prompt: ex.prompt, answerKey: ex.answer })) },
            })),
          },
        },
      });
      console.log(`    Section ${si + 1}: ${section.title} (${sectionData.lessons.length} lessons)`);
    }
  }

  // Demo student
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync("password123", salt, 64).toString("hex");
  await prisma.user.upsert({
    where: { email: "demo@idioma.dev" },
    update: {},
    create: { name: "Demo User", email: "demo@idioma.dev", passwordHash: `${salt}:${hash}`, role: "STUDENT" },
  });

  console.log("\n✅ Seed complete! 7 courses across 5 languages with video embeds.");
  console.log("   Demo login: demo@idioma.dev / password123");
}

main().catch((e) => { console.error(e); process.exit(1); }).finally(() => prisma.$disconnect());
