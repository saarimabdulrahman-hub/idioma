import { PrismaClient } from "@prisma/client";
import { randomBytes, scryptSync } from "crypto";

const prisma = new PrismaClient();

async function seed() {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync("password123", salt, 64).toString("hex");

  const user = await prisma.user.upsert({
    where: { email: "demo@idioma.dev" },
    update: {},
    create: {
      name: "Demo User",
      email: "demo@idioma.dev",
      passwordHash: `${salt}:${hash}`,
      role: "STUDENT",
    },
  });

  console.log("✅ Test user ready:", user.email);
  console.log("   Password: password123");

  await prisma.$disconnect();
}

seed();
