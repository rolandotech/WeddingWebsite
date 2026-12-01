import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv } from "vite";
import { handleRsvpRequest } from "./server/rsvpMail.js";

function postJson(handler) {
  return (req, res) => {
    if (req.method === "OPTIONS") {
      res.statusCode = 204;
      res.end();
      return;
    }
    if (req.method !== "POST") {
      res.statusCode = 405;
      res.setHeader("Content-Type", "application/json; charset=utf-8");
      res.end(JSON.stringify({ ok: false, error: "Method not allowed" }));
      return;
    }

    const chunks = [];
    req.on("data", (chunk) => chunks.push(chunk));
    req.on("end", async () => {
      res.setHeader("Content-Type", "application/json; charset=utf-8");
      try {
        const data = JSON.parse(Buffer.concat(chunks).toString("utf8") || "{}");
        const result = await handler(data);
        res.statusCode = result.status;
        res.end(JSON.stringify(result.body));
      } catch {
        res.statusCode = 500;
        res.end(JSON.stringify({ ok: false, error: "Could not send the email." }));
      }
    });
  };
}

function hostingerMailPlugin(env) {
  return {
    name: "hostinger-mail",
    configureServer(server) {
      const send = (data) => handleRsvpRequest(data, env);
      server.middlewares.use("/mail-config.php", (_req, res) => {
        res.statusCode = 403;
        res.end("Forbidden");
      });
      server.middlewares.use("/api/send-form", postJson(send));
      server.middlewares.use("/send-form.php", postJson(send));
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
