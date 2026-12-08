import "dotenv/config";
import express from "express";
import rateLimit from "express-rate-limit";
import helmet from "helmet";
import nodemailer from "nodemailer";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { existsSync } from "node:fs";

const app = express();
const currentDirectory = path.dirname(fileURLToPath(import.meta.url));
const distDirectory = path.resolve(currentDirectory, "../dist");
const allowedSubjects = new Set(["Collaboration", "Feedback", "Project Enquiry", "Opportunity", "Other"]);
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const clientOrigin = process.env.CLIENT_ORIGIN || "http://localhost:5173";

app.disable("x-powered-by");
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      ...helmet.contentSecurityPolicy.getDefaultDirectives(),
      "style-src": ["'self'", "https://fonts.googleapis.com"],
      "font-src": ["'self'", "https://fonts.gstatic.com"],
      "img-src": ["'self'", "data:", "https://avatars.githubusercontent.com"],
      "connect-src": ["'self'", "https://api.github.com"],
    },
  },
}));

app.use((request, response, next) => {
  const origin = request.get("origin");
  if (origin && origin !== clientOrigin) {
    return response.status(403).json({ error: "This website origin is not allowed." });
  }
  if (origin) {
    response.set("Access-Control-Allow-Origin", origin);
    response.set("Vary", "Origin");
    response.set("Access-Control-Allow-Methods", "POST, OPTIONS");
    response.set("Access-Control-Allow-Headers", "Content-Type");
  }
  if (request.method === "OPTIONS") return response.sendStatus(204);
  return next();
});

app.use(express.json({ limit: "16kb", strict: true }));

const contactRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: true,
  legacyHeaders: false,
  handler: (_request, response) => {
    response.status(429).json({ error: "Too many messages were sent. Please try again in 15 minutes." });
  },
});

function sanitizeSingleLine(value) {
  const withoutControls = Array.from(value, (character) => {
    const code = character.charCodeAt(0);
    return code <= 31 || code === 127 ? " " : character;
  }).join("");
  return withoutControls.replace(/\s+/g, " ").trim();
}

function validateSubmission(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return { error: "Please submit a valid contact form." };
  }

  const { name, email, subject, message } = body;
  if ([name, email, subject, message].some((value) => typeof value !== "string")) {
    return { error: "Please complete all contact form fields." };
  }

  const cleanName = sanitizeSingleLine(name);
  const cleanEmail = email.trim();
  const cleanSubject = subject.trim();
  const cleanMessage = Array.from(message.replace(/\r\n?/g, "\n"), (character) => {
    const code = character.charCodeAt(0);
    return code <= 8 || code === 11 || code === 12 || (code >= 14 && code <= 31) || code === 127
      ? ""
      : character;
  }).join("").trim();

  if (cleanName.length < 2 || cleanName.length > 100) {
    return { error: "Name must be between 2 and 100 characters." };
  }
  if (cleanEmail.length > 254 || !emailPattern.test(cleanEmail) || /[\r\n]/.test(cleanEmail)) {
    return { error: "Please provide a valid email address." };
  }
  if (!allowedSubjects.has(cleanSubject)) {
    return { error: "Please choose a valid enquiry type." };
  }
  if (cleanMessage.length < 10 || cleanMessage.length > 5000) {
    return { error: "Message must be between 10 and 5,000 characters." };
  }

  return {
    value: {
      name: cleanName,
      email: cleanEmail,
      subject: cleanSubject,
      message: cleanMessage,
    },
  };
}

app.post("/api/contact", contactRateLimit, async (request, response) => {
  const validation = validateSubmission(request.body);
  if (validation.error) return response.status(400).json({ error: validation.error });

  const requiredConfiguration = ["SMTP_HOST", "SMTP_PORT", "SMTP_USER", "SMTP_PASS", "MAIL_FROM", "MAIL_TO"];
  const missingConfiguration = requiredConfiguration.filter((key) => !process.env[key]);
  if (missingConfiguration.length > 0) {
    return response.status(503).json({ error: "The email service is not configured yet. Please try again later." });
  }

  const smtpPort = Number(process.env.SMTP_PORT);
  if (!Number.isInteger(smtpPort) || smtpPort < 1 || smtpPort > 65535) {
    return response.status(503).json({ error: "The email service is temporarily unavailable." });
  }
  const smtpSecure = process.env.SMTP_SECURE?.toLowerCase() === "true";
  const { name, email, subject, message } = validation.value;
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: smtpPort,
    secure: smtpSecure,
    requireTLS: !smtpSecure,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  try {
    const delivery = await transporter.sendMail({
      from: process.env.MAIL_FROM,
      to: process.env.MAIL_TO,
      replyTo: email,
      subject: `[Portfolio] ${subject}`,
      text: `New portfolio contact message\n\nName: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}`,
    });
    const recipientAccepted = delivery.accepted?.some(
      (recipient) => String(recipient).toLowerCase() === process.env.MAIL_TO.toLowerCase(),
    );
    if (!recipientAccepted) {
      console.error("Contact email delivery was not accepted by the SMTP server.");
      return response.status(502).json({ error: "The email could not be delivered. Please try again later." });
    }
    return response.status(200).json({ success: true });
  } catch (error) {
    console.error("Contact email delivery failed.", { code: error.code || "unknown" });
    return response.status(502).json({ error: "The email could not be delivered. Please try again later." });
  }
});

if (existsSync(distDirectory)) app.use(express.static(distDirectory));

app.use((request, response, next) => {
  if (request.path.startsWith("/api/") || request.method !== "GET" || !existsSync(distDirectory)) {
    return next();
  }
  return response.sendFile("index.html", { root: distDirectory });
});

app.use((request, response) => {
  if (request.path.startsWith("/api/")) {
    return response.status(404).json({ error: "API endpoint not found." });
  }
  return response.status(404).send("Not found");
});

app.use((error, _request, response, next) => {
  if (response.headersSent) return next(error);
  if (error.type === "entity.too.large") {
    return response.status(413).json({ error: "The submitted form is too large." });
  }
  if (error instanceof SyntaxError && error.status === 400 && "body" in error) {
    return response.status(400).json({ error: "Please submit valid JSON." });
  }
  console.error("Request processing failed.", { name: error.name, message: error.message });
  return response.status(500).json({ error: "The request could not be processed. Please try again later." });
});

const configuredPort = Number(process.env.PORT || 5000);
if (!Number.isInteger(configuredPort) || configuredPort < 1 || configuredPort > 65535) {
  throw new Error("PORT must be a valid TCP port.");
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  app.listen(configuredPort, () => {
    console.log(`Portfolio server listening on port ${configuredPort}`);
  });
}

export default app;
