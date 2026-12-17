import { NextResponse } from "next/server";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const name = typeof body?.name === "string" ? body.name.trim() : "";
  const email = typeof body?.email === "string" ? body.email.trim() : "";
  const subject = typeof body?.subject === "string" ? body.subject.trim() : "";
  const message = typeof body?.message === "string" ? body.message.trim() : "";

  const fieldErrors = {};
  if (name.length < 2) {
    fieldErrors.name = "Please enter your name (at least 2 characters).";
  }
  if (!EMAIL_REGEX.test(email)) {
    fieldErrors.email = "Please enter a valid email address.";
  }
  if (subject.length < 3) {
    fieldErrors.subject = "Please enter a brief project subject.";
  }
  if (message.length < 15) {
    fieldErrors.message =
      "Please share at least 15 characters about your project or inquiry.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please fix the highlighted fields.",
        fieldErrors,
      },
      { status: 400 }
    );
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL;
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";

  if (!resendApiKey || !toEmail) {
    return NextResponse.json(
      {
        ok: false,
        configured: false,
        error:
          "Email delivery service is not configured yet (set RESEND_API_KEY and CONTACT_TO_EMAIL). Please reach out via LinkedIn or GitHub in the meantime.",
      },
      { status: 503 }
    );
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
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
        text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}`,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      return NextResponse.json(
        {
          ok: false,
          error:
            errorData?.message ||
            "Unable to deliver message through the email provider.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      message: "Your inquiry has been sent successfully.",
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: "Network error while sending your message. Please try again.",
      },
      { status: 500 }
    );
  }
}
