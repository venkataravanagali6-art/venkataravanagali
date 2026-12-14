import { NextResponse } from "next/server";

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const subject = typeof body.subject === "string" ? body.subject.trim() : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";

    const errors: Record<string, string> = {};
    if (name.length < 2) {
      errors.name = "Please enter your name (at least 2 characters).";
    }
    if (!isValidEmail(email)) {
      errors.email = "Please enter a valid email address.";
    }
    if (subject.length < 3) {
      errors.subject = "Please enter a brief subject.";
    }
    if (message.length < 10) {
      errors.message = "Please enter a message of at least 10 characters.";
    }

    if (Object.keys(errors).length > 0) {
      return NextResponse.json(
        {
          success: false,
          message: "Please fix the highlighted fields.",
          errors,
        },
        { status: 400 }
      );
    }

    const resendApiKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_TO_EMAIL || "venkataravanagali6@gmail.com";
    const fromEmail =
      process.env.CONTACT_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";

    if (resendApiKey) {
      const emailResponse = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject: `[Portfolio] ${subject}`,
          text: `New portfolio message from ${name} (${email}):\n\n${message}`,
        }),
      });

      if (!emailResponse.ok) {
        return NextResponse.json(
          {
            success: false,
            message:
              "Email service could not deliver the message right now. Please reach out via direct email.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json(
        {
          success: true,
          message:
            "Message sent! Thank you for reaching out—I will respond as soon as possible.",
        },
        { status: 200 }
      );
    }

    // Validated preview mode when RESEND_API_KEY is not configured
    return NextResponse.json(
      {
        success: true,
        message:
          "Message validated and received! (Tip: add RESEND_API_KEY in Vercel environment variables to forward submissions straight to your inbox.)",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: "Invalid request payload. Please try again.",
      },
      { status: 400 }
    );
  }
}
