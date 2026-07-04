import { PrismaClient } from "@prisma/client";
import { randomBytes, scryptSync } from "crypto";

const prisma = new PrismaClient();

async function seed() {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync("password123", salt, 64).toString("hex");
  const passwordHash = `${salt}:${hash}`;

  // Delete old and create fresh
  await prisma.user.deleteMany({ where: { email: "demo@idioma.dev" } });

  const user = await prisma.user.create({
    data: {
      name: "Demo User",
      email: "demo@idioma.dev",
      passwordHash,
      role: "STUDENT",
    },
  });

  console.log("✅ Created:", user.email, "| id:", user.id);
  console.log("   Password: password123");

  // Verify
  const found = await prisma.user.findUnique({ where: { email: "demo@idioma.dev" } });
  if (!found) {
    console.log("❌ User not found after creation!");
  } else {
    const [s, storedHash] = found.passwordHash.split(":");
    const verifyHash = scryptSync("password123", s, 64).toString("hex");
    console.log("   Password verify:", storedHash === verifyHash ? "✅ MATCH" : "❌ MISMATCH");
  }

  await prisma.$disconnect();
}

seed().catch((e) => {
  console.error("Seed error:", e.message);
  process.exit(1);
});
