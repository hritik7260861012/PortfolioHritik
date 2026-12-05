import { NextResponse } from "next/server";
import { CONTACT_LIMITS, validateContact, type ContactValues } from "@/lib/contact";
import { checkRateLimit } from "@/lib/rate-limit";
import { siteConfig } from "@/data/site";

export const maxDuration = 20;

const EMAIL_SUBJECT_PREFIX = "[Portfolio]";

class NotConfiguredError extends Error {}

function json(body: unknown, init?: ResponseInit) {
  return NextResponse.json(body, {
    ...init,
    headers: {
      "Cache-Control": "no-store",
      ...(init?.headers ?? {}),
    },
  });
}

async function deliverMessage(values: ContactValues): Promise<void> {
  const to = process.env.CONTACT_TO_EMAIL || siteConfig.email;

  if (process.env.RESEND_API_KEY) {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from:
          process.env.CONTACT_FROM_EMAIL ||
          "Hritik Singh Portfolio <onboarding@resend.dev>",
        to: [to],
        reply_to: values.email,
        subject: `${EMAIL_SUBJECT_PREFIX} ${values.subject}`,
        text: [
          `Name: ${values.name}`,
          `Email: ${values.email}`,
          `Subject: ${values.subject}`,
          "",
          values.message,
        ].join("\n"),
      }),
    });

    if (!response.ok) {
      const detail = await response.text();
      throw new Error(`Resend delivery failed (${response.status}): ${detail.slice(0, 300)}`);
    }
    return;
  }

  if (process.env.CONTACT_WEBHOOK_URL) {
    const response = await fetch(process.env.CONTACT_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        source: "hritik-singh-portfolio",
        name: values.name,
        email: values.email,
        subject: values.subject,
        message: values.message,
        submittedAt: new Date().toISOString(),
      }),
    });

    if (!response.ok) {
      throw new Error(`Webhook delivery failed (${response.status})`);
    }
    return;
  }

  throw new NotConfiguredError("No contact delivery provider is configured.");
}

export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return json({ error: "invalid_request" }, { status: 415 });
  }

  const contentLength = Number(request.headers.get("content-length") ?? "0");
  if (contentLength > 32_000) {
    return json({ error: "invalid_request" }, { status: 413 });
  }

  let payload: Record<string, unknown>;
  try {
    payload = (await request.json()) as Record<string, unknown>;
  } catch {
    return json({ error: "invalid_request" }, { status: 400 });
  }

  // Honeypot field: real users never see or fill this.
  if (typeof payload.companyWebsite === "string" && payload.companyWebsite.trim()) {
    return json({ error: "invalid_request" }, { status: 400 });
  }

  const values: ContactValues = {
    name: typeof payload.name === "string" ? payload.name.trim() : "",
    email: typeof payload.email === "string" ? payload.email.trim() : "",
    subject: typeof payload.subject === "string" ? payload.subject.trim() : "",
    message: typeof payload.message === "string" ? payload.message.trim() : "",
  };

  if (
    values.name.length > CONTACT_LIMITS.nameMax ||
    values.subject.length > CONTACT_LIMITS.subjectMax ||
    values.message.length > CONTACT_LIMITS.messageMax
  ) {
    return json({ error: "invalid_request" }, { status: 400 });
  }

  const errors = validateContact(values);
  if (Object.keys(errors).length > 0) {
    return json({ error: "validation_failed", fields: errors }, { status: 400 });
  }

  const forwardedFor = request.headers.get("x-forwarded-for") ?? "";
  const ip = forwardedFor.split(",")[0]?.trim() || "unknown";
  const limit = checkRateLimit(`contact:${ip}`);
  if (!limit.ok) {
    return json(
      { error: "rate_limited", retryAfter: limit.retryAfter },
      { status: 429, headers: { "Retry-After": String(limit.retryAfter) } },
    );
  }

  try {
    await deliverMessage(values);
    return json({ ok: true });
  } catch (error) {
    if (error instanceof NotConfiguredError) {
      console.error("[contact] No delivery provider configured.");
      return json({ error: "not_configured" }, { status: 503 });
    }

    console.error("[contact] Delivery failed:", error);
    return json({ error: "send_failed" }, { status: 502 });
  }
}
