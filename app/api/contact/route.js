import { NextResponse } from "next/server";
import { Resend } from "resend";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const rateLimits = new Map();

function limited(ip) {
  const now = Date.now();
  const item = rateLimits.get(ip);
  if (!item || now - item.start > 10 * 60 * 1000) {
    rateLimits.set(ip, { start: now, count: 1 });
    return false;
  }
  item.count += 1;
  return item.count > 5;
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}

function formatFromAddress(emailFrom) {
  return emailFrom.includes("<") && emailFrom.includes(">")
    ? emailFrom
    : `Harshal Gunjal Portfolio <${emailFrom}>`;
}

export async function POST(request) {
  const forwarded = request.headers.get("x-forwarded-for");
  const ip = forwarded?.split(",")[0]?.trim() || "unknown";
  if (limited(ip)) {
    return NextResponse.json(
      { success: false, message: "Too many requests. Please try again later." },
      { status: 429 }
    );
  }

  let payload;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ success: false, message: "Invalid request payload." }, { status: 400 });
  }

  try {
    if (!payload || typeof payload !== "object") {
      return NextResponse.json({ success: false, message: "Please complete all fields." }, { status: 400 });
    }
    if (payload.website) return NextResponse.json({ success: true });

    const { name, email, subject, message } = payload;
    if (![name, email, subject, message].every((value) => typeof value === "string")) {
      return NextResponse.json({ success: false, message: "Please complete all fields." }, { status: 400 });
    }

    const values = {
      name: name.trim(),
      email: email.trim(),
      subject: subject.trim(),
      message: message.trim(),
    };
    if (
      !values.name ||
      !values.email ||
      !values.subject ||
      !values.message ||
      values.name.length > 100 ||
      values.email.length > 254 ||
      values.subject.length > 150 ||
      values.message.length > 3000 ||
      !emailPattern.test(values.email)
    ) {
      return NextResponse.json(
        { success: false, message: "Check the required fields and make sure your email address is valid." },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY?.trim();
    const emailFrom = process.env.EMAIL_FROM?.trim();
    const clientEmail = process.env.CLIENT_EMAIL?.trim();
    if (!apiKey || !emailFrom || !clientEmail) {
      return NextResponse.json(
        { success: false, message: "Contact email is not configured yet. Please use the email link instead." },
        { status: 503 }
      );
    }

    const resend = new Resend(apiKey);
    const safe = Object.fromEntries(Object.entries(values).map(([key, value]) => [key, escapeHtml(value)]));

    const { error } = await resend.emails.send({
      from: formatFromAddress(emailFrom),
      to: [clientEmail],
      replyTo: values.email,
      subject: `Portfolio Contact: ${values.subject}`,
      text: `Name: ${values.name}\nEmail: ${values.email}\nSubject: ${values.subject}\n\n${values.message}`,
      html: `<div style="font-family:Arial,sans-serif;color:#182638;line-height:1.6"><h2>New portfolio message</h2><p><strong>Name:</strong> ${safe.name}</p><p><strong>Email:</strong> ${safe.email}</p><p><strong>Subject:</strong> ${safe.subject}</p><p><strong>Message:</strong></p><p>${safe.message.replace(/\n/g, "<br>")}</p></div>`,
    });

    if (error) {
      console.error("Contact email failed:", error.name || "ResendError", error.message || "Unknown error");
      const status = error.statusCode === 429 ? 429 : 500;
      return NextResponse.json(
        {
          success: false,
          message:
            status === 429
              ? "Too many requests. Please try again later."
              : "Unable to send your message right now. Please try again later.",
        },
        { status }
      );
    }

    return NextResponse.json({ success: true, message: "Message sent successfully." });
  } catch (error) {
    console.error("Contact email failed:", error instanceof Error ? error.message : "Unknown error");
    return NextResponse.json(
      { success: false, message: "Unable to send your message right now. Please try again later." },
      { status: 500 }
    );
  }
}
