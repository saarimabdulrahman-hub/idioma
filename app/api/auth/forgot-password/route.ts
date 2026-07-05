import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { randomBytes } from "crypto";

export async function POST(req: NextRequest) {
  const { email } = await req.json();

  if (!email) {
    return NextResponse.json({ error: "Email is required" }, { status: 400 });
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

  const resetUrl = `${process.env.NEXTAUTH_URL}/en/reset-password?token=${token}`;

  // Send email
  const { sendEmail, getPasswordResetEmail } = await import("@/lib/email");
  const { subject, html } = getPasswordResetEmail(resetUrl);
  const emailResult = await sendEmail({ to: email, subject, html });

  return NextResponse.json({
    success: true,
    message: "If the email exists, a reset link has been sent.",
    ...(emailResult.dev ? { resetUrl } : {}),
  });
}
