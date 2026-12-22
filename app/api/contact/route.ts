import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";


// Basic rate-limit store (in-memory, resets on cold start)
const requestCounts = new Map<string, { count: number; resetAt: number }>();

function getRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = requestCounts.get(ip);
  if (!entry || entry.resetAt < now) {
    requestCounts.set(ip, { count: 1, resetAt: now + 60_000 });
    return true;
  }
  if (entry.count >= 5) return false;
  entry.count++;
  return true;
}

export async function POST(req: NextRequest) {
  try {
    // Rate limiting
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
    if (!getRateLimit(ip)) {
      return NextResponse.json(
        { error: "Too many requests. Please try again later." },
        { status: 429 }
      );
    }

    // No mail provider configured: say so plainly instead of failing on send.
    const apiKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.RESEND_TO_EMAIL;
    if (!apiKey || !toEmail) {
      return NextResponse.json(
        { error: "email_unavailable", email: "ahmedalwekil467@gmail.com" },
        { status: 503 }
      );
    }

    const body = await req.json();
    const { name, email, message } = body;

    // Server-side validation
    if (
      !name || typeof name !== "string" || name.trim().length < 2 ||
      !email || typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      !message || typeof message !== "string" || message.trim().length < 10 ||
      message.trim().length > 2000
    ) {
      return NextResponse.json({ error: "Invalid input." }, { status: 400 });
    }

    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: "Ahmed Ali Portfolio <onboarding@resend.dev>",
      to: [toEmail],
      replyTo: email.trim(),
      subject: `New Contact: ${name.trim()}`,
      html: `
        <div style="font-family: Inter, system-ui, sans-serif; max-width: 600px; margin: 0 auto; background: #0e1117; color: #e2e8f0; padding: 32px; border-radius: 12px; border: 1px solid #1e2533;">
          <h2 style="margin: 0 0 24px; font-size: 20px; color: #38bdf8;">New Message from Portfolio</h2>
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 10px 0; color: #64748b; font-size: 13px; width: 80px;">Name</td>
              <td style="padding: 10px 0; font-size: 14px; font-weight: 600;">${name.trim()}</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; color: #64748b; font-size: 13px;">Email</td>
              <td style="padding: 10px 0; font-size: 14px;"><a href="mailto:${email.trim()}" style="color: #38bdf8;">${email.trim()}</a></td>
            </tr>
          </table>
          <hr style="border: none; border-top: 1px solid #1e2533; margin: 20px 0;" />
          <p style="color: #64748b; font-size: 12px; margin-bottom: 10px;">Message:</p>
          <div style="background: #121720; border: 1px solid #1e2533; border-radius: 8px; padding: 16px; font-size: 14px; line-height: 1.7; white-space: pre-wrap;">${message.trim().replace(/</g, "&lt;").replace(/>/g, "&gt;")}</div>
          <p style="margin-top: 24px; color: #334155; font-size: 11px;">Sent from Ahmed Ali Portfolio — ahmedali.dev</p>
        </div>
      `,
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json({ error: "Failed to send email." }, { status: 500 });
    }

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (err) {
    console.error("Contact API error:", err);
    return NextResponse.json({ error: "Internal server error." }, { status: 500 });
  }
}
