import { Resend } from "resend";

const resend = process.env.RESEND_API_KEY
  ? new Resend(process.env.RESEND_API_KEY)
  : null;

export async function sendEmail({
  to,
  subject,
  html,
}: {
  to: string;
  subject: string;
  html: string;
}) {
  if (!resend) {
    console.log("[EMAIL] Not configured. Would send:", subject, "to", to);
    return { success: true, dev: true };
  }

  try {
    const result = await resend.emails.send({
      from: "Idioma <noreply@idioma.dev>",
      to,
      subject,
      html,
    });
    return { success: true, id: result.data?.id };
  } catch (error: any) {
    console.error("[EMAIL] Failed:", error.message);
    return { success: false, error: error.message };
  }
}

export function getPasswordResetEmail(resetUrl: string) {
  const html = '<div style="font-family:Arial,sans-serif;max-width:480px;margin:0 auto;padding:32px 24px"><h1 style="color:#0d9488;font-size:24px;margin-bottom:24px">Idioma</h1><h2 style="color:#18181b;font-size:20px">Reset your password</h2><p style="color:#52525b;font-size:14px;line-height:1.6;margin-bottom:24px">You requested a password reset. Click below to set a new password. This link expires in 1 hour.</p><a href="' + resetUrl + '" style="display:inline-block;background:#0d9488;color:white;text-decoration:none;padding:12px 32px;border-radius:12px;font-weight:600;font-size:14px">Reset Password</a></div>';
  return { subject: "Reset your Idioma password", html };
}

export function getWelcomeEmail(name: string) {
  const html = '<div style="font-family:Arial,sans-serif;max-width:480px;margin:0 auto;padding:32px 24px"><h1 style="color:#0d9488;font-size:24px;margin-bottom:24px">Idioma</h1><h2 style="color:#18181b;font-size:20px">Welcome, ' + name + '!</h2><p style="color:#52525b;font-size:14px;line-height:1.6">Thanks for joining Idioma. Start exploring courses from expert instructors today.</p></div>';
  return { subject: "Welcome to Idioma!", html };
}
