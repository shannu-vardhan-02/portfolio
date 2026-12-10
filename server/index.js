import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// In-memory store for local preview (connect an email service like Resend for production delivery)
const messages = [];

app.get("/api/health", (_req, res) => {
  res.json({
    status: "ok",
    timestamp: new Date().toISOString(),
  });
});

app.post("/api/contact", (req, res) => {
  const { name, email, subject = "", message } = req.body ?? {};

  if (!name || typeof name !== "string" || name.trim().length < 2) {
    return res.status(400).json({
      success: false,
      field: "name",
      error: "Please enter your name (at least 2 characters).",
    });
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || typeof email !== "string" || !emailPattern.test(email.trim())) {
    return res.status(400).json({
      success: false,
      field: "email",
      error: "Please enter a valid email address.",
    });
  }

  if (!message || typeof message !== "string" || message.trim().length < 10) {
    return res.status(400).json({
      success: false,
      field: "message",
      error: "Please write a brief message (at least 10 characters).",
    });
  }

  const entry = {
    id: `msg-${Date.now()}`,
    name: name.trim(),
    email: email.trim().toLowerCase(),
    subject: typeof subject === "string" ? subject.trim() : "",
    message: message.trim(),
    createdAt: new Date().toISOString(),
  };

  messages.push(entry);

  return res.status(201).json({
    success: true,
    id: entry.id,
    message: "Thanks for reaching out! Your message has been received.",
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
