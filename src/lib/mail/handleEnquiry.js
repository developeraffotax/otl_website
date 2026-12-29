// Shared POST handler for the enquiry forms. Each src/app/api/*/route.js picks a form.
import { NextResponse } from "next/server";
import { renderEnquiryEmail } from "@/emails/EnquiryEmail";
import { HONEYPOT_FIELD } from "@/lib/formOptions";
import { FORMS, validateSubmission } from "./forms";
import { MailConfigError, sendMail } from "./gmail";

const MAX_BODY_CHARS = 20_000;

// A small per-address limit so one visitor or script cannot flood the inbox.
// It is held in memory, so it applies per server instance.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const recentSubmissions = new Map();

function isRateLimited(key) {
  const now = Date.now();
  const recent = (recentSubmissions.get(key) || []).filter((time) => now - time < WINDOW_MS);
  const limited = recent.length >= MAX_PER_WINDOW;
  if (!limited) recent.push(now);
  recentSubmissions.set(key, recent);

  if (recentSubmissions.size > 2000) {
    for (const [storedKey, times] of recentSubmissions) {
      if (times.every((time) => now - time >= WINDOW_MS)) recentSubmissions.delete(storedKey);
    }
  }
  return limited;
}

function clientAddress(request) {
  const forwarded = request.headers.get("x-forwarded-for");
  return forwarded?.split(",")[0].trim() || request.headers.get("x-real-ip") || "unknown";
}

// The page the form was sent from, for example "/Services/vat-services".
function sourcePage(request) {
  try {
    const { pathname } = new URL(request.headers.get("referer") || "");
    return pathname.slice(0, 200);
  } catch {
    return null;
  }
}

const reply = (message, status, extra) => NextResponse.json({ message, ...extra }, { status });

export async function handleEnquiry(request, formKey) {
  const form = FORMS[formKey];

  let body;
  try {
    const text = await request.text();
    if (text.length > MAX_BODY_CHARS) return reply("That message is too long to send.", 413);
    body = JSON.parse(text);
  } catch {
    return reply("We couldn't read that request. Please try again.", 400);
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return reply("We couldn't read that request. Please try again.", 400);
  }

  // Bots fill the hidden field. Answer as if it worked so they learn nothing.
  if (typeof body[HONEYPOT_FIELD] === "string" && body[HONEYPOT_FIELD].trim() !== "") {
    return reply("Thanks, we've received your message.", 200);
  }

  const { values, errors } = validateSubmission(form, body);
  if (Object.keys(errors).length > 0) {
    return reply("Please check the highlighted fields and try again.", 400, { errors });
  }

  if (isRateLimited(clientAddress(request))) {
    return reply("You've sent several requests in a short time. Please try again in a few minutes.", 429);
  }

  try {
    const { html, text } = await renderEnquiryEmail({
      formName: form.formName,
      heading: form.heading,
      summary: form.summary(values),
      // The message gets its own block in the email, below the details table.
      fields: form.fields
        .filter((field) => field.type !== "multiline")
        .map((field) => ({ label: field.label, value: values[field.name] })),
      message: values.message,
      replyEmail: values.email,
      replyName: form.replyName(values),
      page: sourcePage(request),
      submittedAt: new Date(),
    });

    await sendMail({
      subject: form.subject(values),
      html,
      text,
      replyTo: { name: form.replyName(values), address: values.email },
    });
  } catch (error) {
    const kind = error instanceof MailConfigError ? "Mail is not configured" : "Sending failed";
    console.error(`[enquiry:${formKey}] ${kind}: ${error.message}`);
    return reply("We couldn't send your message just now. Please try again in a moment.", 502);
  }

  return reply(form.success(values), 200);
}
