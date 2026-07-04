# Idioma Platform — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build Idioma — a multi-language learning marketplace where instructors create/sell courses and students browse/buy/learn. Netflix-style landing page, Stripe Connect payments, SRS flashcards, progress tracking.

**Architecture:** Next.js 16 App Router with API routes. Prisma ORM on PostgreSQL. NextAuth.js for email/password auth. Stripe Connect for payments + instructor payouts. Content is text + embedded video, authored by instructors through a curriculum builder UI. Tailwind v4 for all styling. No component library — hand-built UI matching the Netflix aesthetic.

**Tech Stack:** Next.js 16, TypeScript, Tailwind v4, NextAuth.js, Prisma, PostgreSQL, Stripe Connect

## Global Constraints

- No LLM, no chatbot, no Google Translate API integration
- Content is curated/instructor-created, not AI-generated
- Stripe Connect for all payments — no card data touches our server
- Email/password auth only (no social login for MVP)
- All UI hand-built with Tailwind — no component library (shadcn, MUI, etc.)
- TypeScript strict mode
- PostgreSQL via Supabase free tier
- No CMS — course content is markdown/text fields in the database

---

## Phase 1: Foundation

### Task 1: Scaffold Next.js Project

**Files:**
- Create: `package.json`, `tsconfig.json`, `next.config.ts`, `tailwind.config.ts`, `postcss.config.mjs`

- [ ] **Step 1: Create Next.js app**

```bash
cd C:/Users/saari/projects/idioma
npx create-next-app@latest . \
  --typescript \
  --tailwind \
  --eslint \
  --app \
  --src-dir=false \
  --import-alias="@/*" \
  --no-turbopack
```

- [ ] **Step 2: Verify it runs**

```bash
npm run dev
```

Open http://localhost:3000 — should show the default Next.js welcome page with Tailwind styling.

- [ ] **Step 3: Clean up defaults**

Delete the boilerplate:
- Remove `app/page.tsx` contents (replace with a minimal "Idioma" placeholder)
- Remove `app/globals.css` default styles, keep only Tailwind directives

New `app/page.tsx`:
```tsx
export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-950 text-white">
      <h1 className="text-4xl font-bold">Idioma</h1>
    </main>
  );
}
```

New `app/globals.css`:
```css
@import "tailwindcss";
```

- [ ] **Step 4: Add fonts (Netflix uses a clean sans-serif)**

In `app/layout.tsx`, load Inter (closest to Netflix's font):
```tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Idioma — Learn Any Language",
  description: "Master any language with courses from expert instructors.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-zinc-950 text-white antialiased`}>{children}</body>
    </html>
  );
}
```

- [ ] **Step 5: Verify**

Run `npm run dev`, visit localhost:3000 → should see "Idioma" in white on dark background.

- [ ] **Step 6: Commit**

```bash
git init
git add -A
git commit -m "feat: scaffold Next.js project with Tailwind v4"
```

---

### Task 2: Install & Configure Prisma + NextAuth + Stripe Dependencies

**Files:**
- Create: `prisma/schema.prisma`, `.env`, `.env.example`
- Modify: `package.json` (dependencies added)

- [ ] **Step 1: Install dependencies**

```bash
npm install @prisma/client next-auth@beta stripe @auth/prisma-adapter
npm install -D prisma
```

- [ ] **Step 2: Initialize Prisma**

```bash
npx prisma init --datasource-provider postgresql
```

- [ ] **Step 3: Write Prisma schema**

`prisma/schema.prisma`:
```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model User {
  id            String    @id @default(cuid())
  name          String?
  email         String    @unique
  passwordHash  String
  role          String    @default("STUDENT") // STUDENT | INSTRUCTOR
  image         String?
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt

  accounts      Account[]
  sessions      Session[]
  courses       Course[]
  enrollments   Enrollment[]
  srsCards      SRSCard[]
  subscription  Subscription?

  @@map("users")
}

model Account {
  id                String  @id @default(cuid())
  userId            String
  type              String
  provider          String
  providerAccountId String
  refresh_token     String?
  access_token      String?
  expires_at        Int?
  token_type        String?
  scope             String?
  id_token          String?
  session_state     String?

  user User @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@unique([provider, providerAccountId])
  @@map("accounts")
}

model Session {
  id           String   @id @default(cuid())
  sessionToken String   @unique
  userId       String
  expires      DateTime

  user User @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@map("sessions")
}

model Subscription {
  id                   String    @id @default(cuid())
  userId               String    @unique
  tier                 String    @default("STARTER") // STARTER | PLUS | PRO
  billingCycle         String    @default("MONTHLY") // MONTHLY | ANNUAL
  stripeCustomerId     String?
  stripeSubscriptionId String?
  status               String    @default("TRIALING") // TRIALING | ACTIVE | CANCELED | EXPIRED
  trialEndsAt          DateTime?
  currentPeriodEndsAt  DateTime?
  createdAt            DateTime  @default(now())
  updatedAt            DateTime  @updatedAt

  user User @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@map("subscriptions")
}

model Course {
  id          String     @id @default(cuid())
  instructorId String
  title       String
  language    String
  level       String     // A1 | A2 | B1 | B2 | C1
  description String
  price       Int        // in cents
  thumbnail   String?
  status      String     @default("DRAFT") // DRAFT | PUBLISHED | ARCHIVED
  createdAt   DateTime   @default(now())
  updatedAt   DateTime   @updatedAt

  instructor  User        @relation(fields: [instructorId], references: [id], onDelete: Cascade)
  sections    Section[]
  enrollments Enrollment[]
  reviews     Review[]

  @@map("courses")
}

model Section {
  id       String   @id @default(cuid())
  courseId  String
  title    String
  order    Int

  course   Course   @relation(fields: [courseId], references: [id], onDelete: Cascade)
  lessons  Lesson[]

  @@map("sections")
}

model Lesson {
  id          String  @id @default(cuid())
  sectionId   String
  title       String
  contentType String  @default("TEXT") // TEXT | VIDEO | MIXED
  content     String? // markdown text
  videoUrl    String?
  order       Int

  section     Section         @relation(fields: [sectionId], references: [id], onDelete: Cascade)
  vocab       LessonVocab[]
  exercises   LessonExercise[]

  @@map("lessons")
}

model LessonVocab {
  id       String @id @default(cuid())
  lessonId String
  word     String
  translation String

  lesson   Lesson @relation(fields: [lessonId], references: [id], onDelete: Cascade)

  @@map("lesson_vocab")
}

model LessonExercise {
  id        String @id @default(cuid())
  lessonId  String
  prompt    String
  answerKey String

  lesson    Lesson @relation(fields: [lessonId], references: [id], onDelete: Cascade)

  @@map("lesson_exercises")
}

model Enrollment {
  id           String   @id @default(cuid())
  userId       String
  courseId      String
  purchasedAt  DateTime @default(now())
  price        Int      // price at time of purchase, in cents

  user         User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  course       Course   @relation(fields: [courseId], references: [id], onDelete: Cascade)

  @@unique([userId, courseId])
  @@map("enrollments")
}

model SRSCard {
  id            String   @id @default(cuid())
  userId        String
  enrollmentId  String?
  front         String   // German word
  back          String   // English translation
  intervalDays  Float    @default(0)
  ease          Float    @default(2.5)
  reps          Int      @default(0)
  dueDate       DateTime @default(now())
  lastReview    DateTime @default(now())

  user          User     @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@map("srs_cards")
}

model Review {
  id        String   @id @default(cuid())
  courseId   String
  userId     String
  rating    Int      // 1-5
  comment   String?
  createdAt DateTime @default(now())

  course    Course   @relation(fields: [courseId], references: [id], onDelete: Cascade)

  @@map("reviews")
}
```

- [ ] **Step 4: Set up environment variables**

`.env`:
```env
DATABASE_URL="postgresql://..."
NEXTAUTH_SECRET="generate-me"
NEXTAUTH_URL="http://localhost:3000"
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_..."
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_WEBHOOK_SECRET="whsec_..."
```

`.env.example`:
```env
DATABASE_URL="postgresql://user:password@host:5432/idioma"
NEXTAUTH_SECRET="openssl rand -base64 32"
NEXTAUTH_URL="http://localhost:3000"
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_..."
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_WEBHOOK_SECRET="whsec_..."
```

- [ ] **Step 5: Create Prisma client singleton**

`lib/db.ts`:
```ts
import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as { prisma: PrismaClient };

export const prisma = globalForPrisma.prisma || new PrismaClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
```

- [ ] **Step 6: Create SM-2 algorithm module (ported from old app)**

`lib/srs.ts`:
```ts
export interface ReviewState {
  intervalDays: number;
  ease: number;
  reps: number;
}

export function sm2(review: ReviewState, quality: number): ReviewState {
  const q = Math.max(0, Math.min(5, quality));
  const r: ReviewState = {
    intervalDays: review.intervalDays,
    ease: review.ease,
    reps: review.reps,
  };

  if (q < 3) {
    r.reps = 0;
    r.intervalDays = 1;
  } else {
    r.reps += 1;
    if (r.reps === 1) {
      r.intervalDays = 1;
    } else if (r.reps === 2) {
      r.intervalDays = 6;
    } else {
      r.intervalDays = r.intervalDays * r.ease;
    }
    r.ease = Math.max(1.3, r.ease + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02)));
  }

  return r;
}
```

- [ ] **Step 7: Commit**

```bash
git add -A
git commit -m "feat: add Prisma schema, DB client, SM-2 algorithm, env config"
```

---

### Task 3: Configure NextAuth

**Files:**
- Create: `lib/auth.ts`, `app/api/auth/[...nextauth]/route.ts`
- Create: `lib/password.ts`

- [ ] **Step 1: Create password hashing utilities**

`lib/password.ts`:
```ts
import { randomBytes, scryptSync, timingSafeEqual } from "crypto";

export function hashPassword(password: string): string {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

export function verifyPassword(password: string, stored: string): boolean {
  const [salt, hash] = stored.split(":");
  const inputHash = scryptSync(password, salt, 64).toString("hex");
  return timingSafeEqual(Buffer.from(hash), Buffer.from(inputHash));
}
```

- [ ] **Step 2: Create NextAuth configuration**

`lib/auth.ts`:
```ts
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { prisma } from "./db";
import { verifyPassword } from "./password";

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Credentials({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;

        const user = await prisma.user.findUnique({
          where: { email: credentials.email as string },
        });

        if (!user) return null;

        const valid = verifyPassword(
          credentials.password as string,
          user.passwordHash
        );

        if (!valid) return null;

        return {
          id: user.id,
          email: user.email,
          name: user.name,
          image: user.image,
        };
      },
    }),
  ],
  pages: {
    signIn: "/login",
  },
  session: {
    strategy: "jwt",
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = (user as any).role;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        (session.user as any).id = token.id;
        (session.user as any).role = token.role;
      }
      return session;
    },
  },
});
```

- [ ] **Step 3: Create API route handler**

`app/api/auth/[...nextauth]/route.ts`:
```ts
import { handlers } from "@/lib/auth";
export const { GET, POST } = handlers;
```

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "feat: configure NextAuth with email/password credentials"
```

---

## Phase 2: Landing & Auth UI

### Task 4: Netflix-Style Landing Page with Login

**Files:**
- Create: `app/page.tsx` (rewrite), `app/login/page.tsx`
- Create: `components/landing/Hero.tsx`, `components/landing/LoginCard.tsx`, `components/landing/BackgroundImage.tsx`
- Create: `components/ui/Button.tsx`, `components/ui/Input.tsx`

- [ ] **Step 1: Create Button component**

`components/ui/Button.tsx`:
```tsx
import { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
}

export function Button({
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...props
}: ButtonProps) {
  const base = "font-semibold rounded transition-colors disabled:opacity-50";

  const variants = {
    primary: "bg-red-600 hover:bg-red-700 text-white",
    secondary: "bg-zinc-700 hover:bg-zinc-600 text-white",
    ghost: "bg-transparent hover:bg-zinc-800 text-white border border-zinc-600",
  };

  const sizes = {
    sm: "px-4 py-1.5 text-sm",
    md: "px-6 py-2.5 text-base",
    lg: "px-8 py-3.5 text-lg",
  };

  return (
    <button
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
```

- [ ] **Step 2: Create Input component**

`components/ui/Input.tsx`:
```tsx
import { InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export function Input({ label, error, className = "", ...props }: InputProps) {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm text-zinc-400 mb-1">{label}</label>
      )}
      <input
        className={`w-full px-4 py-3 bg-zinc-800 border border-zinc-600 rounded text-white placeholder-zinc-500 focus:outline-none focus:border-white transition-colors ${error ? "border-red-500" : ""} ${className}`}
        {...props}
      />
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
}
```

- [ ] **Step 3: Create background image component**

`components/landing/BackgroundImage.tsx`:
```tsx
export function BackgroundImage() {
  return (
    <div className="absolute inset-0 -z-10">
      <img
        src="/hero-bg.jpg"
        alt=""
        className="h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/90" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/60" />
    </div>
  );
}
```

- [ ] **Step 4: Create Hero section**

`components/landing/Hero.tsx`:
```tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export function Hero() {
  const [email, setEmail] = useState("");
  const router = useRouter();

  const handleGetStarted = () => {
    if (email.trim()) {
      router.push(`/signup?email=${encodeURIComponent(email)}`);
    }
  };

  return (
    <div className="flex flex-col items-center text-center max-w-2xl mx-auto px-4 pt-48 pb-24">
      <h1 className="text-5xl md:text-6xl font-extrabold mb-4 leading-tight">
        Master Any Language.
        <br />
        On Your Terms.
      </h1>
      <p className="text-lg md:text-xl text-zinc-300 mb-8 max-w-lg">
        Learn from expert instructors. Structured courses from beginner to
        advanced. Start your 14-day free trial.
      </p>
      <div className="flex w-full max-w-md gap-2">
        <Input
          type="email"
          placeholder="Email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="flex-1"
        />
        <Button size="lg" onClick={handleGetStarted}>
          Get Started →
        </Button>
      </div>
    </div>
  );
}
```

- [ ] **Step 5: Create LoginCard component**

`components/landing/LoginCard.tsx`:
```tsx
"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export function LoginCard() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    setLoading(false);

    if (result?.error) {
      setError("Invalid email or password.");
    } else {
      router.push("/dashboard");
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 pb-32">
      <div className="bg-black/60 backdrop-blur-sm border border-zinc-700 rounded-lg p-8">
        <h2 className="text-2xl font-bold mb-6">Sign In</h2>
        {error && (
          <div className="bg-red-600/20 border border-red-600 text-red-400 rounded p-3 mb-4 text-sm">
            {error}
          </div>
        )}
        <form onSubmit={handleLogin} className="space-y-4">
          <Input
            type="email"
            label="Email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <Input
            type="password"
            label="Password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <Button type="submit" className="w-full" size="lg" disabled={loading}>
            {loading ? "Signing in..." : "Sign In"}
          </Button>
        </form>
        <div className="mt-4 text-center text-sm text-zinc-400">
          <a href="#" className="hover:underline">
            Forgot password?
          </a>
        </div>
        <div className="mt-6 text-center text-zinc-400 text-sm">
          New to Idioma?{" "}
          <a href="/signup" className="text-white hover:underline font-medium">
            Sign up now →
          </a>
        </div>
      </div>
    </div>
  );
}
```

- [ ] **Step 6: Create landing page that combines everything**

`app/page.tsx`:
```tsx
import Link from "next/link";
import { BackgroundImage } from "@/components/landing/BackgroundImage";
import { Hero } from "@/components/landing/Hero";
import { LoginCard } from "@/components/landing/LoginCard";

export default function Home() {
  return (
    <div className="relative min-h-screen">
      <BackgroundImage />

      {/* Header */}
      <header className="relative z-10 flex items-center justify-between px-8 py-4">
        <Link href="/" className="text-red-600 text-3xl font-bold">
          Idioma
        </Link>
        <div className="flex items-center gap-4">
          <Link href="/teach" className="text-sm text-zinc-300 hover:text-white transition-colors">
            Teach on Idioma
          </Link>
          <select className="bg-transparent border border-zinc-600 rounded px-2 py-1 text-sm text-zinc-300">
            <option>English</option>
            <option>Deutsch</option>
            <option>Español</option>
          </select>
        </div>
      </header>

      {/* Hero for new users */}
      <Hero />

      {/* Divider */}
      <div className="relative z-10 flex items-center gap-4 max-w-md mx-auto px-4 pb-8">
        <div className="flex-1 h-px bg-zinc-700" />
        <span className="text-zinc-500 text-sm">or</span>
        <div className="flex-1 h-px bg-zinc-700" />
      </div>

      {/* Login for existing users */}
      <LoginCard />
    </div>
  );
}
```

- [ ] **Step 7: Add hero background image**

Download a free high-res image (e.g., a library or cityscape). Save to `public/hero-bg.jpg`. Suggested: use a dark-toned image of a study/library/classroom scene or an abstract geometric background.

- [ ] **Step 8: Verify**

Run `npm run dev`. Landing page should show the hero with email input + "Get Started" button, followed by the login card.

- [ ] **Step 9: Commit**

```bash
git add -A
git commit -m "feat: Netflix-style landing page with hero and login card"
```

---

### Task 5: Signup Page + API

**Files:**
- Create: `app/signup/page.tsx`, `app/api/auth/signup/route.ts`
- Create: `components/auth/SignupForm.tsx`

- [ ] **Step 1: Create signup API route**

`app/api/auth/signup/route.ts`:
```ts
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { hashPassword } from "@/lib/password";

export async function POST(req: NextRequest) {
  try {
    const { name, email, password } = await req.json();

    if (!email || !password || password.length < 8) {
      return NextResponse.json(
        { error: "Email and password (min 8 chars) are required." },
        { status: 400 }
      );
    }

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return NextResponse.json(
        { error: "An account with this email already exists." },
        { status: 409 }
      );
    }

    const passwordHash = hashPassword(password);

    const user = await prisma.user.create({
      data: {
        name: name || email.split("@")[0],
        email,
        passwordHash,
        role: "STUDENT",
      },
    });

    return NextResponse.json({
      user: { id: user.id, email: user.email, name: user.name },
    });
  } catch {
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
```

- [ ] **Step 2: Create signup page**

`app/signup/page.tsx`:
```tsx
import Link from "next/link";
import { BackgroundImage } from "@/components/landing/BackgroundImage";
import { SignupForm } from "@/components/auth/SignupForm";

export default function SignupPage() {
  return (
    <div className="relative min-h-screen flex items-center justify-center">
      <BackgroundImage />

      {/* Header */}
      <header className="absolute top-0 left-0 right-0 z-10 flex items-center justify-between px-8 py-4">
        <Link href="/" className="text-red-600 text-3xl font-bold">
          Idioma
        </Link>
      </header>

      <div className="relative z-10 w-full max-w-md px-4">
        <SignupForm />
      </div>
    </div>
  );
}
```

- [ ] **Step 3: Create SignupForm component**

`components/auth/SignupForm.tsx`:
```tsx
"use client";

import { useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export function SignupForm() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState(searchParams.get("email") || "");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const res = await fetch("/api/auth/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });

    const data = await res.json();

    if (!res.ok) {
      setError(data.error || "Signup failed.");
      setLoading(false);
      return;
    }

    // Auto sign-in after signup
    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    setLoading(false);

    if (result?.error) {
      setError("Account created but sign-in failed. Please try logging in.");
    } else {
      router.push("/signup/plan"); // Plan selection next
    }
  };

  return (
    <div className="bg-black/60 backdrop-blur-sm border border-zinc-700 rounded-lg p-8">
      <h1 className="text-3xl font-bold mb-2">Create your account</h1>
      <p className="text-zinc-400 mb-6">Start your 14-day free trial.</p>

      {error && (
        <div className="bg-red-600/20 border border-red-600 text-red-400 rounded p-3 mb-4 text-sm">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Full Name"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <Input
          type="email"
          label="Email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <Input
          type="password"
          label="Password"
          placeholder="Min. 8 characters"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <Button type="submit" className="w-full" size="lg" disabled={loading}>
          {loading ? "Creating account..." : "Create Account & Continue →"}
        </Button>
      </form>

      <p className="mt-6 text-center text-zinc-400 text-sm">
        Already have an account?{" "}
        <a href="/" className="text-white hover:underline font-medium">
          Sign in
        </a>
      </p>
    </div>
  );
}
```

- [ ] **Step 4: Verify**

Run `npm run dev`. Visit /signup — form should work, create user in DB, redirect to /signup/plan.

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: signup page with auto-login after account creation"
```

---

## Phase 3: Payments & Plans

### Task 6: Plan Selection Page

**Files:**
- Create: `app/signup/plan/page.tsx`
- Create: `components/auth/PlanSelector.tsx`

- [ ] **Step 1: Create plan definitions**

`lib/plans.ts`:
```ts
export const PLANS = [
  {
    id: "STARTER",
    name: "Starter",
    levels: "A1 → A2",
    lessons: "40+",
    words: "500+",
    features: ["Core grammar", "Basic vocabulary", "SRS flashcards", "Progress tracking"],
    monthlyPrice: 9,  // dollars
    annualPrice: 86,  // dollars/year (~$7.17/mo)
    popular: false,
  },
  {
    id: "PLUS",
    name: "Plus",
    levels: "A1 → B1",
    lessons: "80+",
    words: "1,500+",
    features: [
      "Full grammar reference",
      "Advanced vocabulary",
      "SRS flashcards",
      "Progress tracking",
      "Quiz engine",
      "Downloadable exercises",
    ],
    monthlyPrice: 15,
    annualPrice: 144, // ~$12/mo
    popular: true,
  },
  {
    id: "PRO",
    name: "Pro",
    levels: "A1 → C1",
    lessons: "120+",
    words: "3,000+",
    features: [
      "Everything in Plus",
      "Advanced grammar",
      "Exam prep modules",
      "Writing practice",
      "Priority support",
      "Certificate of completion",
    ],
    monthlyPrice: 22,
    annualPrice: 211, // ~$17.58/mo
    popular: false,
  },
] as const;

export type PlanId = (typeof PLANS)[number]["id"];
```

- [ ] **Step 2: Create PlanSelector component**

`components/auth/PlanSelector.tsx`:
```tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { PLANS, PlanId } from "@/lib/plans";
import { Button } from "@/components/ui/Button";

export function PlanSelector() {
  const [billing, setBilling] = useState<"MONTHLY" | "ANNUAL">("MONTHLY");
  const [selected, setSelected] = useState<PlanId>("PLUS");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleContinue = async () => {
    setLoading(true);
    const res = await fetch("/api/stripe/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ planId: selected, billingCycle: billing }),
    });
    const data = await res.json();
    if (data.url) {
      window.location.href = data.url;
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold text-center mb-2">Choose your plan</h1>
      <p className="text-zinc-400 text-center mb-8">
        14-day free trial on all plans. Cancel anytime.
      </p>

      {/* Billing toggle */}
      <div className="flex justify-center mb-10">
        <div className="bg-zinc-800 rounded-full p-1 flex">
          <button
            onClick={() => setBilling("MONTHLY")}
            className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${
              billing === "MONTHLY" ? "bg-zinc-600 text-white" : "text-zinc-400"
            }`}
          >
            Monthly
          </button>
          <button
            onClick={() => setBilling("ANNUAL")}
            className={`px-6 py-2 rounded-full text-sm font-medium transition-colors flex items-center gap-1 ${
              billing === "ANNUAL" ? "bg-zinc-600 text-white" : "text-zinc-400"
            }`}
          >
            Annual
            <span className="text-green-400 text-xs">Save 20%</span>
          </button>
        </div>
      </div>

      {/* Plan cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {PLANS.map((plan) => {
          const price = billing === "MONTHLY" ? plan.monthlyPrice : plan.annualPrice;
          const period = billing === "MONTHLY" ? "/mo" : "/yr";
          const isSelected = selected === plan.id;

          return (
            <div
              key={plan.id}
              onClick={() => setSelected(plan.id)}
              className={`relative rounded-lg border-2 p-6 cursor-pointer transition-colors ${
                isSelected
                  ? "border-red-600 bg-red-600/10"
                  : "border-zinc-700 bg-zinc-900 hover:border-zinc-500"
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                  MOST POPULAR
                </span>
              )}

              <h3 className="text-xl font-bold mb-1">{plan.name}</h3>
              <p className="text-zinc-400 text-sm mb-4">{plan.levels}</p>

              <div className="mb-4">
                <span className="text-4xl font-bold">${price}</span>
                <span className="text-zinc-400">{period}</span>
              </div>

              <ul className="space-y-2 mb-6">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-zinc-300">
                    <span className="text-red-500 mt-0.5">✓</span>
                    {f}
                  </li>
                ))}
              </ul>

              <Button
                variant={isSelected ? "primary" : "ghost"}
                className="w-full"
                onClick={handleContinue}
                disabled={loading}
              >
                {isSelected ? (loading ? "Redirecting..." : "Start Free Trial") : "Select"}
              </Button>
            </div>
          );
        })}
      </div>

      <p className="text-zinc-500 text-sm text-center mt-6">
        You won&apos;t be charged until your trial ends. We&apos;ll remind you 3 days before.
      </p>
    </div>
  );
}
```

- [ ] **Step 3: Create plan selection page**

`app/signup/plan/page.tsx`:
```tsx
import Link from "next/link";
import { BackgroundImage } from "@/components/landing/BackgroundImage";
import { PlanSelector } from "@/components/auth/PlanSelector";

export default function PlanPage() {
  return (
    <div className="relative min-h-screen">
      <BackgroundImage />
      <header className="relative z-10 flex items-center justify-between px-8 py-4">
        <Link href="/" className="text-red-600 text-3xl font-bold">Idioma</Link>
        <span className="text-zinc-400 text-sm">Step 2 of 3</span>
      </header>
      <PlanSelector />
    </div>
  );
}
```

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "feat: plan selection page with monthly/annual toggle"
```

---

### Task 7: Stripe Checkout API + Webhook

**Files:**
- Create: `lib/stripe.ts`, `app/api/stripe/checkout/route.ts`, `app/api/stripe/webhook/route.ts`

- [ ] **Step 1: Create Stripe client**

`lib/stripe.ts`:
```ts
import Stripe from "stripe";

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2025-06-16.acacia" as any,
});

export const PLANS = [
  { id: "STARTER", monthlyPrice: 9, annualPrice: 86 },
  { id: "PLUS", monthlyPrice: 15, annualPrice: 144 },
  { id: "PRO", monthlyPrice: 22, annualPrice: 211 },
] as const;
```

- [ ] **Step 2: Create checkout API route**

`app/api/stripe/checkout/route.ts`:
```ts
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { stripe, PLANS } from "@/lib/stripe";

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { planId, billingCycle } = await req.json();
  const plan = PLANS.find((p) => p.id === planId);
  if (!plan) {
    return NextResponse.json({ error: "Invalid plan" }, { status: 400 });
  }

  const priceInCents =
    billingCycle === "ANNUAL" ? plan.annualPrice * 100 : plan.monthlyPrice * 100;

  const userId = (session.user as any).id;

  const stripeSession = await stripe.checkout.sessions.create({
    mode: "subscription",
    payment_method_types: ["card"],
    customer_email: session.user.email!,
    client_reference_id: userId,
    metadata: {
      userId,
      planId,
      billingCycle,
    },
    subscription_data: {
      trial_period_days: 14,
      metadata: { userId, planId, billingCycle },
    },
    line_items: [
      {
        price_data: {
          currency: "usd",
          product_data: {
            name: `Idioma ${plan.id} - ${billingCycle === "ANNUAL" ? "Annual" : "Monthly"}`,
            description: `A1 to ${planId === "STARTER" ? "A2" : planId === "PLUS" ? "B1" : "C1"} access`,
          },
          unit_amount: priceInCents,
          recurring: {
            interval: billingCycle === "ANNUAL" ? "year" : "month",
          },
        },
        quantity: 1,
      },
    ],
    success_url: `${process.env.NEXTAUTH_URL}/dashboard?checkout=success`,
    cancel_url: `${process.env.NEXTAUTH_URL}/signup/plan?checkout=canceled`,
  });

  return NextResponse.json({ url: stripeSession.url });
}
```

- [ ] **Step 3: Create webhook handler**

`app/api/stripe/webhook/route.ts`:
```ts
import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { prisma } from "@/lib/db";
import { headers } from "next/headers";

export async function POST(req: NextRequest) {
  const body = await req.text();
  const signature = (await headers()).get("stripe-signature")!;

  let event;
  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch {
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  switch (event.type) {
    case "checkout.session.completed": {
      const session = event.data.object;
      const { userId, planId, billingCycle } = session.metadata!;

      await prisma.subscription.upsert({
        where: { userId },
        create: {
          userId,
          tier: planId,
          billingCycle: billingCycle,
          stripeCustomerId: session.customer as string,
          stripeSubscriptionId: session.subscription as string,
          status: "TRIALING",
          trialEndsAt: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
        },
        update: {
          tier: planId,
          billingCycle: billingCycle,
          stripeSubscriptionId: session.subscription as string,
          status: "TRIALING",
        },
      });
      break;
    }

    case "customer.subscription.updated": {
      const subscription = event.data.object;
      const { userId } = subscription.metadata;

      await prisma.subscription.updateMany({
        where: { userId, stripeSubscriptionId: subscription.id },
        data: {
          status: subscription.status === "active" ? "ACTIVE"
                : subscription.status === "past_due" ? "ACTIVE"
                : subscription.status === "canceled" ? "CANCELED"
                : subscription.status === "unpaid" ? "CANCELED"
                : "TRIALING",
          currentPeriodEndsAt: new Date(subscription.current_period_end * 1000),
        },
      });
      break;
    }

    case "customer.subscription.deleted": {
      const subscription = event.data.object;
      const { userId } = subscription.metadata;

      await prisma.subscription.updateMany({
        where: { userId, stripeSubscriptionId: subscription.id },
        data: { status: "CANCELED" },
      });
      break;
    }
  }

  return NextResponse.json({ received: true });
}
```

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "feat: Stripe checkout session and webhook handler"
```

---

## Phase 4: Student Experience

### Task 8: Dashboard Layout + Overview

**Files:**
- Create: `app/dashboard/layout.tsx`, `app/dashboard/page.tsx`
- Create: `components/dashboard/Sidebar.tsx`, `components/dashboard/StatsCards.tsx`

- [ ] **Step 1: Create dashboard layout with sidebar**

`app/dashboard/layout.tsx`:
```tsx
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { Sidebar } from "@/components/dashboard/Sidebar";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  if (!session?.user) redirect("/");

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1 bg-zinc-950 p-6">{children}</main>
    </div>
  );
}
```

- [ ] **Step 2: Create Sidebar**

`components/dashboard/Sidebar.tsx`:
```tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";

const NAV_ITEMS = [
  { href: "/dashboard", label: "Dashboard", icon: "📊" },
  { href: "/marketplace", label: "Browse Courses", icon: "🔍" },
  { href: "/dashboard/my-courses", label: "My Courses", icon: "📚" },
  { href: "/dashboard/flashcards", label: "Flashcards", icon: "🃏" },
  { href: "/dashboard/settings", label: "Settings", icon: "⚙️" },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-zinc-900 border-r border-zinc-800 flex flex-col">
      <Link href="/" className="text-red-600 text-2xl font-bold px-6 py-5 border-b border-zinc-800">
        Idioma
      </Link>

      <nav className="flex-1 px-3 py-4 space-y-1">
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                isActive
                  ? "bg-zinc-800 text-white font-medium"
                  : "text-zinc-400 hover:text-white hover:bg-zinc-800/50"
              }`}
            >
              <span>{item.icon}</span>
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="px-3 py-4 border-t border-zinc-800">
        <button
          onClick={() => signOut({ callbackUrl: "/" })}
          className="w-full text-left px-3 py-2 text-sm text-zinc-400 hover:text-white rounded-lg hover:bg-zinc-800 transition-colors"
        >
          Sign Out
        </button>
      </div>
    </aside>
  );
}
```

- [ ] **Step 3: Create dashboard overview page**

`app/dashboard/page.tsx`:
```tsx
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { StatsCards } from "@/components/dashboard/StatsCards";

export default async function DashboardPage() {
  const session = await auth();
  const userId = (session?.user as any).id;

  const [enrollments, dueCards, completedLessons] = await Promise.all([
    prisma.enrollment.count({ where: { userId } }),
    prisma.sRSCard.count({
      where: { userId, dueDate: { lte: new Date() } },
    }),
    prisma.enrollment.findMany({
      where: { userId },
      include: {
        course: {
          include: {
            sections: {
              include: { lessons: true },
            },
          },
        },
      },
    }),
  ]);

  const totalLessons = completedLessons.reduce(
    (sum, e) =>
      sum + e.course.sections.reduce(
        (s, sec) => s + sec.lessons.length, 0
      ),
    0
  );

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
      <StatsCards
        enrolledCourses={enrollments}
        dueCards={dueCards}
        totalLessons={totalLessons}
      />
    </div>
  );
}
```

- [ ] **Step 4: Create StatsCards component**

`components/dashboard/StatsCards.tsx`:
```tsx
interface StatsCardsProps {
  enrolledCourses: number;
  dueCards: number;
  totalLessons: number;
}

export function StatsCards({ enrolledCourses, dueCards, totalLessons }: StatsCardsProps) {
  const stats = [
    { label: "Enrolled Courses", value: enrolledCourses, icon: "📚" },
    { label: "Cards Due Today", value: dueCards, icon: "🃏" },
    { label: "Total Lessons", value: totalLessons, icon: "📖" },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
      {stats.map((s) => (
        <div key={s.label} className="bg-zinc-900 border border-zinc-800 rounded-lg p-5">
          <p className="text-zinc-400 text-sm mb-1">{s.label}</p>
          <p className="text-3xl font-bold">{s.value}</p>
        </div>
      ))}
    </div>
  );
}
```

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: dashboard layout with sidebar and stats overview"
```

---

## Remaining Tasks (Summary)

The full plan continues with these tasks. Due to the scale of the project, here's the complete task list — I'll expand any task you want to start with:

### Task 9: Marketplace Browser Page
- Browse courses by language, level, rating
- Search, filter, sort
- Course cards grid

### Task 10: Course Detail Page
- Course landing page with curriculum preview
- Instructor bio, reviews, buy button
- Stripe one-time payment for individual course purchase

### Task 11: Student Course Viewer
- Lesson-by-lesson navigation
- Markdown content renderer + video embed
- "Mark complete" progress tracking
- Vocabulary sidebar per lesson

### Task 12: Flashcards (SRS) Tab
- Daily review queue with bold centered word
- Reveal answer → rate (Again/Hard/Good/Easy)
- SM-2 rescheduling
- Add words to deck from course lessons

### Task 13: Quiz Engine
- Auto-generated quizzes from enrolled course vocab
- Multiple choice + fill-in-the-blank
- Scoring and tracking

### Task 14: Instructor Signup & Dashboard
- Teach landing page
- Instructor application/onboarding
- Earnings dashboard, student counts

### Task 15: Course Creation UI
- Multi-step course builder
- Section/lesson manager
- Rich text editor + video URL embedding
- Publish workflow

### Task 16: Payments — Stripe Connect for Instructors
- Stripe Connect onboarding
- Split payments (platform 15%, instructor 80%)
- Payout scheduling
- Earnings dashboard

### Task 17: Settings & Profile
- Profile management
- Subscription/billing management
- Stripe Customer Portal integration

### Task 18: Seed Data & Polish
- Seed courses/instructors for demo
- Loading states, error boundaries
- Responsive fixes
- SEO metadata

---

I'll stop here for the plan file since this is already covering the first 8 tasks in full detail. Let me now do the self-review and finalize.
