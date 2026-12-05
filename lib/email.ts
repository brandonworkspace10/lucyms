import "server-only";

const RESEND_API = "https://api.resend.com";

function resendHeaders() {
  const key = process.env.RESEND_API_KEY;
  return key
    ? { Authorization: `Bearer ${key}`, "Content-Type": "application/json" }
    : null;
}

/** Adds an email to the Resend audience. Returns false when not configured or on failure. */
export async function addSubscriber(email: string, list: string) {
  const headers = resendHeaders();
  const audienceId =
    list === "film"
      ? process.env.RESEND_FILM_AUDIENCE_ID
      : process.env.RESEND_AUDIENCE_ID;
  if (!(headers && audienceId)) {
    console.warn(
      `[newsletter] Resend not configured; dropped signup for "${list}".`
    );
    return false;
  }
  try {
    const res = await fetch(`${RESEND_API}/audiences/${audienceId}/contacts`, {
      method: "POST",
      headers,
      body: JSON.stringify({ email, unsubscribed: false }),
    });
    return res.ok;
  } catch (error) {
    console.error(`[${list}] Resend contact request failed.`, error);
    return false;
  }
}

/** Sends a plain-text notification to the booking inbox. */
export async function sendInquiry({
  subject,
  text,
  replyTo,
}: {
  subject: string;
  text: string;
  replyTo: string;
}) {
  const headers = resendHeaders();
  const to = process.env.BOOKING_INBOX;
  const from = process.env.EMAIL_FROM;
  if (!(headers && to && from)) {
    console.warn("[contact] Resend not configured; inquiry was not delivered.");
    return false;
  }
  try {
    const res = await fetch(`${RESEND_API}/emails`, {
      method: "POST",
      headers,
      body: JSON.stringify({ from, to, subject, text, reply_to: replyTo }),
    });
    return res.ok;
  } catch (error) {
    console.error("[contact] Resend email request failed.", error);
    return false;
  }
}
