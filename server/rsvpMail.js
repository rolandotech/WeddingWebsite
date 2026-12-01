const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function buildMail(data = {}) {
  const name = String(data.name || "").trim();
  const email = String(data.email || "").trim();
  const phone = String(data.phone || "").trim();
  const message = String(data.message || "").trim();
  const type = data.type === "wish" ? "wish" : "rsvp";
  const attending =
    data.attending === "yes" ? "Yes, I will be there." : "No, I cannot make it.";

  if (!name) {
    return { ok: false, status: 422, error: "Please enter a name." };
  }
  if (type === "rsvp" && !EMAIL_RE.test(email)) {
    return { ok: false, status: 422, error: "Please enter a valid email." };
  }

  const when = new Date().toLocaleString("en-PH", { timeZone: "Asia/Manila" });
  const subject =
    type === "wish" ? `Wedding wish from ${name}` : `Wedding RSVP from ${name}`;
  const text =
    type === "wish"
      ? `A guest left a wedding wish.\n\nName: ${name}\nSent: ${when}\n\nMessage:\n${message}\n`
      : `A guest submitted an RSVP.\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone}\nAttending: ${attending}\nGuests: 1 (one person per invitation)\nSent: ${when}\n\nMessage:\n${message || "(none)"}\n`;

  return { ok: true, subject, text };
}

export async function sendHostingerMail(env, { subject, text }) {
  const token = env.HOSTINGER_MAIL_API_TOKEN;
  const mailboxId = env.HOSTINGER_MAILBOX_ID;
  const to = env.HOSTINGER_MAIL_TO;
  if (!token || !mailboxId || !to) {
    return { ok: false, status: 500, error: "Hostinger mail is not configured." };
  }

  const apiRes = await fetch(
    `https://api.mail.hostinger.com/api/v1/mailboxes/${encodeURIComponent(mailboxId)}/send`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        to: [to],
        displayName: env.HOSTINGER_MAIL_FROM_NAME || "Rolando and Danica Wedding",
        subject,
        text,
      }),
    }
  );

  if (!apiRes.ok) {
    return { ok: false, status: 500, error: "Could not send the email. Please try again later." };
  }

  return { ok: true, status: 200 };
}

export async function handleRsvpRequest(data, env) {
  const mail = buildMail(data);
  if (!mail.ok) {
    return { status: mail.status, body: { ok: false, error: mail.error } };
  }
  try {
    const sent = await sendHostingerMail(env, mail);
    if (!sent.ok) {
      return { status: sent.status, body: { ok: false, error: sent.error } };
    }
    return { status: 200, body: { ok: true } };
  } catch {
    return { status: 500, body: { ok: false, error: "Could not send the email." } };
  }
}
