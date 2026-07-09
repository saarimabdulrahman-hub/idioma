import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { randomBytes } from "crypto";
import { rateLimit } from "@/lib/rate-limit";

export async function POST(req: NextRequest) {
  const { email, locale } = await req.json();

  if (!email) {
    return NextResponse.json({ error: "Email is required" }, { status: 400 });
  }

  // Rate limit by IP (3 per minute)
  const ip = req.headers.get("x-forwarded-for") || "unknown";
  const ipRl = rateLimit(`forgot-password:${ip}`, 3, 60000);
  if (!ipRl.allowed) {
    return NextResponse.json(
      { error: "Too many requests. Please wait before trying again." },
      { status: 429 }
    );
  }

  // Rate limit by email (3 per 5 minutes) — prevents targeting a single account
  const emailRl = rateLimit(`forgot-password:email:${email.toLowerCase()}`, 3, 300000);
  if (!emailRl.allowed) {
    // Return generic success to prevent email enumeration
    return NextResponse.json({ success: true, message: "If the email exists, a reset link has been sent." });
  }

  const user = await prisma.user.findUnique({ where: { email } });

  // Always return success to prevent email enumeration
  if (!user) {
    return NextResponse.json({ success: true, message: "If the email exists, a reset link has been sent." });
  }

  // Invalidate old tokens
  await prisma.passwordResetToken.updateMany({
    where: { userId: user.id, used: false },
    data: { used: true },
  });

  const token = randomBytes(32).toString("hex");
  const expiresAt = new Date(Date.now() + 60 * 60 * 1000); // 1 hour

  await prisma.passwordResetToken.create({
    data: { userId: user.id, token, expiresAt },
  });

  // Use the locale from the frontend, sanitized and defaulted to "en"
  const safeLocale = locale && /^[a-z]{2}$/.test(locale) ? locale : "en";
  const resetUrl = `${process.env.NEXTAUTH_URL}/${safeLocale}/reset-password?token=${token}`;

  // Send email
  const { sendEmail, getPasswordResetEmail } = await import("@/lib/email");
  const { subject, html } = getPasswordResetEmail(resetUrl);
  const emailResult = await sendEmail({ to: email, subject, html });

  if (!emailResult.success) {
    console.error(`[EMAIL] Failed to send reset email to ${email}:`, emailResult.error);
  }

  return NextResponse.json({
    success: true,
    message: "If the email exists, a reset link has been sent.",
    ...(emailResult.dev ? { resetUrl } : {}),
  });
}
