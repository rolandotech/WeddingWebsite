import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv } from "vite";

function hostingerMailPlugin(env) {
  return {
    name: "hostinger-mail",
    configureServer(server) {
      server.middlewares.use("/mail-config.php", (_req, res) => {
        res.statusCode = 403;
        res.end("Forbidden");
      });
      server.middlewares.use("/send-form.php", (req, res, next) => {
        if (req.method === "OPTIONS") {
          res.statusCode = 204;
          res.end();
          return;
        }
        if (req.method !== "POST") {
          next();
          return;
        }

        const chunks = [];
        req.on("data", (chunk) => chunks.push(chunk));
        req.on("end", async () => {
          res.setHeader("Content-Type", "application/json; charset=utf-8");
          try {
            const data = JSON.parse(Buffer.concat(chunks).toString("utf8") || "{}");
            const name = String(data.name || "").trim();
            const email = String(data.email || "").trim();
            const phone = String(data.phone || "").trim();
            const message = String(data.message || "").trim();
            const type = data.type === "wish" ? "wish" : "rsvp";
            const attending =
              data.attending === "yes" ? "Yes, I will be there." : "No, I cannot make it.";

            if (!name) {
              res.statusCode = 422;
              res.end(JSON.stringify({ ok: false, error: "Please enter a name." }));
              return;
            }
            if (type === "rsvp" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
              res.statusCode = 422;
              res.end(JSON.stringify({ ok: false, error: "Please enter a valid email." }));
              return;
            }

            const token = env.HOSTINGER_MAIL_API_TOKEN;
            const mailboxId = env.HOSTINGER_MAILBOX_ID;
            const to = env.HOSTINGER_MAIL_TO;
            if (!token || !mailboxId || !to) {
              res.statusCode = 500;
              res.end(JSON.stringify({ ok: false, error: "Hostinger mail is not configured." }));
              return;
            }

            const when = new Date().toLocaleString("en-PH", { timeZone: "Asia/Manila" });
            const subject =
              type === "wish" ? `Wedding wish from ${name}` : `Wedding RSVP from ${name}`;
            const text =
              type === "wish"
                ? `A guest left a wedding wish.\n\nName: ${name}\nSent: ${when}\n\nMessage:\n${message}\n`
                : `A guest submitted an RSVP.\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone}\nAttending: ${attending}\nGuests: 1 (one person per invitation)\nSent: ${when}\n\nMessage:\n${message || "(none)"}\n`;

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
              res.statusCode = 500;
              res.end(
                JSON.stringify({
                  ok: false,
                  error: "Could not send the email. Please try again later.",
                })
              );
              return;
            }

            res.statusCode = 200;
            res.end(JSON.stringify({ ok: true }));
          } catch {
            res.statusCode = 500;
            res.end(JSON.stringify({ ok: false, error: "Could not send the email." }));
          }
        });
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  return {
    plugins: [react(), hostingerMailPlugin(env)],
    base: process.env.GITHUB_ACTIONS ? "/WeddingWebsite/" : "/",
  };
});
