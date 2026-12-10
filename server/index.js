import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import { ContactMessage } from "./models/ContactMessage.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Fallback in-memory store when MONGO_URI is not configured for local preview
const memoryMessages = [];

app.get("/api/health", (_req, res) => {
  const dbState = mongoose.connection.readyState;
  res.json({
    status: "ok",
    database: dbState === 1 ? "connected" : "disconnected",
    timestamp: new Date().toISOString(),
  });
});

app.post("/api/contact", async (req, res) => {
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

  const payload = {
    name: name.trim(),
    email: email.trim().toLowerCase(),
    subject: typeof subject === "string" ? subject.trim() : "",
    message: message.trim(),
  };

  try {
    if (mongoose.connection.readyState === 1) {
      const saved = await ContactMessage.create(payload);
      return res.status(201).json({
        success: true,
        persisted: "mongodb",
        id: saved._id,
        message: "Thanks for reaching out! Your message has been saved.",
      });
    }

    const entry = {
      id: `local-${Date.now()}`,
      ...payload,
      createdAt: new Date().toISOString(),
    };
    memoryMessages.push(entry);

    return res.status(201).json({
      success: true,
      persisted: "memory",
      id: entry.id,
      message: "Message received! (Running in local preview without MongoDB.)",
    });
  } catch (err) {
    console.error("Failed to store contact message:", err);
    return res.status(500).json({
      success: false,
      error: "Something went wrong saving your message. Please try again.",
    });
  }
});

async function startServer() {
  const mongoUri = process.env.MONGO_URI;

  if (mongoUri) {
    try {
      await mongoose.connect(mongoUri);
      console.log("Connected to MongoDB");
    } catch (err) {
      console.warn("MongoDB connection failed (running without DB):", err.message);
    }
  } else {
    console.log("MONGO_URI not set — running Express API without database connection");
  }

  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
