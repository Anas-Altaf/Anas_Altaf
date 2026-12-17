import { NextRequest, NextResponse } from "next/server";

interface ContactPayload {
  name: string;
  email: string;
  message: string;
}

const escapeHtml = (v: string) =>
  v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// Resend's HTTP API works on Cloudflare Workers (nodemailer's raw SMTP sockets do not).
async function sendMail(payload: {
  from: string;
  to: string;
  reply_to?: string;
  subject: string;
  text: string;
  html: string;
}) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
}

export async function POST(req: NextRequest) {
  let body: ContactPayload;

  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const { name, email, message } = body;

  if (!name?.trim() || !email?.trim() || !message?.trim()) {
    return NextResponse.json({ error: "All fields are required." }, { status: 422 });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Invalid email address." }, { status: 422 });
  }

  if (!process.env.RESEND_API_KEY) {
    console.error("RESEND_API_KEY is not configured.");
    return NextResponse.json({ error: "Mail service is not configured." }, { status: 503 });
  }

  const from = process.env.EMAIL_FROM ?? "onboarding@resend.dev";
  const safeName = escapeHtml(name.trim());
  const safeEmail = escapeHtml(email.trim());
  const safeMessage = escapeHtml(message.trim());

  try {
    // Notify Anas of new enquiry
    await sendMail({
      from: `Portfolio Contact <${from}>`,
      to: process.env.EMAIL_TO ?? "anasaltaf35@gmail.com",
      reply_to: email,
      subject: `New enquiry from ${name.trim()}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      html: `
        <div style="font-family:sans-serif;max-width:600px;margin:0 auto;">
          <h2 style="color:#111;">New contact from anasaltaf.dev</h2>
          <table style="width:100%;border-collapse:collapse;">
            <tr><td style="padding:8px 0;color:#555;font-weight:600;">Name</td><td style="padding:8px 0;">${safeName}</td></tr>
            <tr><td style="padding:8px 0;color:#555;font-weight:600;">Email</td><td style="padding:8px 0;"><a href="mailto:${safeEmail}">${safeEmail}</a></td></tr>
          </table>
          <div style="margin-top:16px;padding:16px;background:#f5f5f7;border-radius:8px;">
            <p style="margin:0;white-space:pre-wrap;">${safeMessage}</p>
          </div>
        </div>
      `,
    });

    // Auto-reply to sender
    await sendMail({
      from: `Anas Altaf <${from}>`,
      to: email,
      subject: "Got your message — I'll be in touch soon",
      text: `Hi ${name},\n\nThanks for reaching out. I've received your message and will get back to you shortly.\n\nBest,\nAnas Altaf\nhttps://anasaltaf.dev`,
      html: `
        <div style="font-family:sans-serif;max-width:600px;margin:0 auto;">
          <h2 style="color:#111;">Thanks for reaching out, ${safeName}!</h2>
          <p style="color:#444;">I've received your message and will get back to you shortly.</p>
          <p style="color:#444;">In the meantime, feel free to connect with me:</p>
          <ul style="color:#444;">
            <li><a href="https://linkedin.com/in/anasaltaf">LinkedIn</a></li>
            <li><a href="https://github.com/Anas-Altaf">GitHub</a></li>
          </ul>
          <p style="color:#888;font-size:12px;margin-top:32px;">Anas Altaf · anasaltaf.dev</p>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Contact email error:", err);
    return NextResponse.json({ error: "Failed to send email. Please try again." }, { status: 500 });
  }
}
