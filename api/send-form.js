import { handleRsvpRequest } from "../server/rsvpMail.js";

export default async function handler(req, res) {
  if (req.method === "OPTIONS") {
    res.status(204).end();
    return;
  }

  if (req.method !== "POST") {
    res.status(405).json({ ok: false, error: "Method not allowed" });
    return;
  }

  const result = await handleRsvpRequest(req.body || {}, process.env);
  res.status(result.status).json(result.body);
}
