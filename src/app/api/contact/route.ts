import { validateContact, type ContactValues } from "@/lib/contact";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const MIN_FILL_MS = 3000;
const MAX_BODY_BYTES = 20_000;

/** Per-instance limiter. Add an edge or shared-store limit for high traffic. */
const attempts = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  for (const [key, times] of attempts) {
    if (now - times[times.length - 1] > WINDOW_MS) attempts.delete(key);
  }
  const recent = (attempts.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) return true;
  attempts.set(ip, [...recent, now]);
  return false;
}

const fail = (status: number, error: string, extra?: object) =>
  Response.json({ ok: false, error, ...extra }, { status });

function isSameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  const host =
    request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  try {
    return Boolean(origin && host && new URL(origin).host === host);
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  const webhook = process.env.CONTACT_WEBHOOK_URL;
  if (!webhook) return fail(503, "The contact form isn't available yet.");
  if (!isSameOrigin(request)) return fail(403, "This request was blocked.");

  let body: Record<string, unknown>;
  try {
    const text = await request.text();
    if (text.length > MAX_BODY_BYTES) return fail(413, "Message is too long.");
    const parsed: unknown = JSON.parse(text);
    if (typeof parsed !== "object" || parsed === null) throw new Error();
    body = parsed as Record<string, unknown>;
  } catch {
    return fail(400, "The form data couldn't be read.");
  }

  // Spam checks: a hidden field people never see, and a minimum fill time.
  if (body.website || !(Number(body.elapsedMs) >= MIN_FILL_MS)) {
    return fail(400, "This message looked automated. Wait a moment and retry.");
  }

  const asText = (value: unknown) => (typeof value === "string" ? value : "");
  const values: ContactValues = {
    name: asText(body.name),
    email: asText(body.email),
    category: asText(body.category),
    message: asText(body.message),
    consent: body.consent === true,
  };
  const errors = validateContact(values);
  if (Object.keys(errors).length > 0) {
    return fail(422, "Check the highlighted fields.", { errors });
  }

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  if (isRateLimited(ip)) {
    return fail(429, "Too many messages. Try again in a few minutes.");
  }

  try {
    const response = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: values.name.trim(),
        email: values.email.trim(),
        category: values.category,
        message: values.message.trim(),
        privacyPolicyAccepted: true,
        submittedAt: new Date().toISOString(),
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error(`Webhook returned ${response.status}`);
  } catch (error) {
    // Log the reason only, never the person's details.
    console.error(
      "Contact delivery failed:",
      error instanceof Error ? error.message : "unknown error",
    );
    return fail(502, "We couldn't confirm that your message was delivered.");
  }

  return Response.json({ ok: true });
}
