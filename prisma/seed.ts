import { PrismaClient } from "@prisma/client";
import { hashPassword } from "../lib/password";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database...");

  // Create an instructor
  const instructor = await prisma.user.upsert({
    where: { email: "maria@idioma.dev" },
    update: {},
    create: {
      name: "Maria Schmidt",
      email: "maria@idioma.dev",
      passwordHash: hashPassword("password123"),
      role: "INSTRUCTOR",
    },
  });
  console.log("Created instructor:", instructor.email);

  // Create a course
  const course = await prisma.course.upsert({
    where: { id: "demo-german-a1" },
    update: {},
    create: {
      id: "demo-german-a1",
      instructorId: instructor.id,
      title: "German A1 Complete: From Zero to Conversational",
      language: "German",
      level: "A1",
      description:
        "Start your German journey here. Learn essential vocabulary, master basic grammar, and build confidence in everyday conversations. Perfect for absolute beginners.",
      price: 4999, // $49.99
      status: "PUBLISHED",
    },
  });
  console.log("Created course:", course.title);

  // Create sections and lessons
  const sections = [
    {
      title: "Getting Started",
      lessons: [
        {
          title: "Welcome & Overview",
          content:
            "Willkommen! Welcome to your German learning journey.\n\nIn this course, you will learn:\n- Essential German vocabulary (500+ words)\n- Basic grammar structures\n- How to introduce yourself\n- How to order at a restaurant\n- And much more!\n\nLet's begin!",
          vocab: [
            { word: "Hallo", translation: "Hello" },
            { word: "Tschüss", translation: "Bye" },
            { word: "Bitte", translation: "Please" },
            { word: "Danke", translation: "Thank you" },
          ],
          exercises: [
            { prompt: "How do you say 'Hello' in German?", answerKey: "Hallo" },
          ],
        },
        {
          title: "Alphabet & Pronunciation",
          content:
            "The German alphabet has 26 standard letters plus 4 special characters: ä, ö, ü, and ß.\n\nPronunciation tips:\n- 'ei' sounds like 'eye'\n- 'ie' sounds like 'ee'\n- 'sch' sounds like 'sh'\n- 'ch' after a/o/u sounds like the Scottish 'loch'",
          vocab: [
            { word: "das Alphabet", translation: "the alphabet" },
            { word: "die Aussprache", translation: "the pronunciation" },
            { word: "der Buchstabe", translation: "the letter" },
          ],
          exercises: [
            {
              prompt: "How would you pronounce 'die' in German?",
              answerKey: "Like 'dee' — the 'ie' makes a long 'ee' sound",
            },
          ],
        },
      ],
    },
    {
      title: "Introductions & Greetings",
      lessons: [
        {
          title: "Greeting People",
          content:
            "In German, greetings change based on time of day and formality:\n\nInformal:\n- Hallo! (Hello)\n- Hi! (Hi)\n- Tschüss! (Bye)\n\nFormal:\n- Guten Morgen (Good morning)\n- Guten Tag (Good day)\n- Guten Abend (Good evening)\n- Auf Wiedersehen (Goodbye - formal)",
          vocab: [
            { word: "Guten Morgen", translation: "Good morning" },
            { word: "Guten Tag", translation: "Good day" },
            { word: "Guten Abend", translation: "Good evening" },
            { word: "Auf Wiedersehen", translation: "Goodbye (formal)" },
          ],
          exercises: [
            {
              prompt: "Which greeting would you use in a business meeting at 2 PM?",
              answerKey: "Guten Tag",
            },
          ],
        },
        {
          title: "Introducing Yourself",
          content:
            "Key phrases for introductions:\n\n- Ich heiße [name]. (My name is [name].)\n- Ich bin [name]. (I am [name].)\n- Ich komme aus [country]. (I come from [country].)\n- Ich wohne in [city]. (I live in [city].)\n- Wie heißt du? (What's your name? - informal)\n- Wie heißen Sie? (What's your name? - formal)",
          vocab: [
            { word: "ich heiße", translation: "my name is" },
            { word: "ich komme aus", translation: "I come from" },
            { word: "ich wohne in", translation: "I live in" },
            { word: "Wie heißt du?", translation: "What's your name?" },
          ],
          exercises: [
            {
              prompt: "Write: 'My name is Anna and I come from England' in German.",
              answerKey: "Ich heiße Anna und ich komme aus England.",
            },
          ],
        },
      ],
    },
    {
      title: "Numbers & Basics",
      lessons: [
        {
          title: "Numbers 1-20",
          content:
            "German numbers 1-20:\n\n1 - eins\n2 - zwei\n3 - drei\n4 - vier\n5 - fünf\n6 - sechs\n7 - sieben\n8 - acht\n9 - neun\n10 - zehn\n11 - elf\n12 - zwölf\n13 - dreizehn\n14 - vierzehn\n15 - fünfzehn\n16 - sechzehn\n17 - siebzehn\n18 - achtzehn\n19 - neunzehn\n20 - zwanzig",
          vocab: [
            { word: "eins", translation: "one" },
            { word: "zwei", translation: "two" },
            { word: "drei", translation: "three" },
            { word: "zehn", translation: "ten" },
          ],
          exercises: [
            {
              prompt: "How do you say 14 in German?",
              answerKey: "vierzehn",
            },
          ],
        },
      ],
    },
  ];

  for (const [si, sectionData] of sections.entries()) {
    const section = await prisma.section.create({
      data: {
        courseId: course.id,
        title: sectionData.title,
        order: si,
        lessons: {
          create: sectionData.lessons.map((lesson, li) => ({
            title: lesson.title,
            content: lesson.content,
            order: li,
            vocab: {
              create: lesson.vocab,
            },
            exercises: {
              create: lesson.exercises,
            },
          })),
        },
      },
    });
    console.log(`  Section: ${section.title}`);
  }

  console.log("\nSeed complete!");
  console.log("\nDemo credentials:");
  console.log("  Instructor: maria@idioma.dev / password123");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
