import { normaliseMobile, parseEnquiry, validateEnquiry } from "@/lib/enquiry";

/**
 * Receives the admission form.
 *
 * Set ENQUIRY_WEBHOOK_URL to forward each enquiry as JSON to your own backend,
 * a Google Apps Script (see docs/google-sheet-setup.md), or an email service. Without it, nothing is sent and
 * the form tells the parent so (or offers WhatsApp, if a number is set).
 */
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  // Hidden field that people never see. Only bots fill it in.
  if ((body as { website?: unknown } | null)?.website)
    return Response.json({ error: "Invalid request." }, { status: 400 });

  const enquiry = parseEnquiry(body);
  const errors = validateEnquiry(enquiry);
  if (Object.keys(errors).length > 0)
    return Response.json({ errors }, { status: 422 });

  const webhook = process.env.ENQUIRY_WEBHOOK_URL;
  if (!webhook) return Response.json({ delivered: false });

  try {
    const response = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        receivedAt: new Date().toISOString(),
        ...enquiry,
        mobile: normaliseMobile(enquiry.mobile),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) throw new Error(`Webhook replied ${response.status}`);
    // Google Apps Script answers 200 even on failure; its reply says which.
    const reply = await response.json().catch(() => null);
    if (reply && reply.ok === false) throw new Error("Webhook refused it");
  } catch (error) {
    // Log the reason only. Never log the family's details.
    console.error("Enquiry was not delivered:", error);
    return Response.json({ error: "Not delivered." }, { status: 502 });
  }
  return Response.json({ delivered: true });
}
