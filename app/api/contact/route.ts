import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

interface ContactPayload {
  name: string;
  email: string;
  message: string;
}

function createTransporter() {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT ?? 465),
    secure: Number(process.env.SMTP_PORT ?? 465) === 465,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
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

  if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS) {
    console.error("SMTP environment variables are not configured.");
    return NextResponse.json({ error: "Mail service is not configured." }, { status: 503 });
  }

  const transporter = createTransporter();

  try {
    // Notify Anas of new enquiry
    await transporter.sendMail({
      from: `"Portfolio Contact" <${process.env.SMTP_USER}>`,
      to: process.env.EMAIL_TO ?? "anasaltaf35@gmail.com",
      replyTo: email,
      subject: `New enquiry from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      html: `
        <div style="font-family:sans-serif;max-width:600px;margin:0 auto;">
          <h2 style="color:#111;">New contact from anasaltaf.dev</h2>
          <table style="width:100%;border-collapse:collapse;">
            <tr><td style="padding:8px 0;color:#555;font-weight:600;">Name</td><td style="padding:8px 0;">${name}</td></tr>
            <tr><td style="padding:8px 0;color:#555;font-weight:600;">Email</td><td style="padding:8px 0;"><a href="mailto:${email}">${email}</a></td></tr>
          </table>
          <div style="margin-top:16px;padding:16px;background:#f5f5f7;border-radius:8px;">
            <p style="margin:0;white-space:pre-wrap;">${message}</p>
          </div>
        </div>
      `,
    });

    // Auto-reply to sender
    await transporter.sendMail({
      from: `"Anas Altaf" <${process.env.SMTP_USER}>`,
      to: email,
      subject: "Got your message — I'll be in touch soon",
      text: `Hi ${name},\n\nThanks for reaching out. I've received your message and will get back to you shortly.\n\nBest,\nAnas Altaf\nhttps://anasaltaf.dev`,
      html: `
        <div style="font-family:sans-serif;max-width:600px;margin:0 auto;">
          <h2 style="color:#111;">Thanks for reaching out, ${name}!</h2>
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
    console.error("Nodemailer error:", err);
    return NextResponse.json({ error: "Failed to send email. Please try again." }, { status: 500 });
  }
}
