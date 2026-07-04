# Idioma — Language Learning Marketplace

## Overview

Idioma is a multi-language learning marketplace. Instructors create and sell courses. Students browse, purchase, and learn. The platform takes a percentage of each sale.

## Tech Stack

- **Next.js 16**, TypeScript, Tailwind v4
- **NextAuth.js** — email/password auth
- **Prisma + PostgreSQL** — database (Supabase free tier)
- **Stripe Connect** — payments + instructor payouts
- **No LLM, no chatbot, no Google Translate** — deterministic, curated content

## User Flows

### Landing Page → Signup/Login (Netflix-style)

- Full-screen background image with dark overlay gradient
- Hero section: tagline + email input + "Get Started" CTA for new users
- Below hero: login form (email + password + "Sign In") for returning users
- Language selector (EN/DE/ES/etc.)

### Student Flow

1. Landing page → "Get Started" → signup form (name, email, password)
2. Plan selection: Starter (A1→A2) | Plus (A1→B1) | Pro (A1→C1) — monthly/annual toggle
3. Stripe Checkout (hosted, PCI-compliant)
4. Redirect to student dashboard
5. Browse marketplace → buy courses → learn → track progress

### Instructor Flow

1. Landing page → "Teach" → signup as instructor
2. Instructor dashboard: earnings, courses, students
3. Course creation: title, language, level, price, thumbnail, curriculum builder
4. Section/lesson editor with text + video embed support
5. Submit for review → published → earn per sale

## Database Schema

```
User
├── id, email, passwordHash, name, role (STUDENT/INSTRUCTOR), createdAt

Subscription (optional — if subscription tiers are kept)
├── id, userId, tier, billingCycle, stripeId, status, trialEndsAt

Course
├── id, instructorId, title, language, level, description, price, thumbnail, status

Section
├── id, courseId, title, order

Lesson
├── id, sectionId, title, contentType, content, videoUrl, order

LessonVocab
├── id, lessonId, german, english

LessonExercise
├── id, lessonId, prompt, answerKey

Enrollment
├── id, userId, courseId, purchasedAt, price

SRS Card
├── id, userId, enrollmentId, front, back, intervalDays, ease, reps, dueDate

InstructorPayout
├── id, instructorId, amount, status, paidAt
```

## Marketplace

- Browse by language, level, price, rating
- Course cards: thumbnail, title, instructor, stars, student count, price
- Course page: description, curriculum preview, what you'll learn, reviews, buy button

## Payment Flow

- Student buys course → Stripe processes → platform takes 15%, instructor gets 80%, Stripe takes ~5%
- Stripe Connect handles instructor KYC, bank accounts, and payouts
- Monthly payout schedule

## Future (not MVP)

- AI conversation practice
- Mobile app
- Leaderboards
- Course certificates
- Instructor review/approval system
