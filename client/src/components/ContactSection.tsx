import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Check,
  Copy,
  ExternalLink,
  Loader2,
  Mail,
  Phone,
  Send,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import {
  PREMIUM_EASE,
  VIEWPORT_ONCE,
  directEntranceVariants,
  sectionContainerVariants,
} from "@/lib/motion";

type SubmitState = "idle" | "loading" | "success" | "error";

const WEB3FORMS_KEY = (import.meta.env.VITE_WEB3FORMS_KEY ?? "").trim();

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const [feedback, setFeedback] = useState("");
  const [errorField, setErrorField] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<"email" | "phone" | null>(null);

  async function copyValue(key: "email" | "phone", value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // Clipboard unsupported
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFeedback("");
    setErrorField(null);

    if (name.trim().length < 2) {
      setSubmitState("error");
      setErrorField("name");
      setFeedback("Please enter your name (at least 2 characters).");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      setSubmitState("error");
      setErrorField("email");
      setFeedback("Please enter a valid email address.");
      return;
    }

    if (message.trim().length < 10) {
      setSubmitState("error");
      setErrorField("message");
      setFeedback("Please write a brief message (at least 10 characters).");
      return;
    }

    setSubmitState("loading");

    if (WEB3FORMS_KEY) {
      try {
        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            access_key: WEB3FORMS_KEY,
            name: name.trim(),
            email: email.trim(),
            subject: subject.trim() || `Portfolio inquiry from ${name.trim()}`,
            message: message.trim(),
          }),
        });
        const data = await response.json();
        if (!response.ok || !data.success) {
          throw new Error(data.message || "Delivery failed");
        }
        setSubmitState("success");
        setFeedback("Thanks for reaching out! Your message has been sent.");
        setName("");
        setEmail("");
        setSubject("");
        setMessage("");
        setTimeout(() => setSubmitState("idle"), 3600);
        return;
      } catch {
        setSubmitState("error");
        setFeedback("Could not send right now. Please email me directly.");
        return;
      }
    }

    // Zero-backend fallback: open a pre-filled email draft cleanly
    const mailSubject = encodeURIComponent(
      subject.trim() || `Portfolio inquiry from ${name.trim()}`
    );
    const mailBody = encodeURIComponent(
      `Hi Shanmukh,\n\n${message.trim()}\n\n— ${name.trim()} (${email.trim()})`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${mailSubject}&body=${mailBody}`;

    setSubmitState("success");
    setFeedback("Opening your email client with the draft ready.");
    setName("");
    setEmail("");
    setSubject("");
    setMessage("");
    setTimeout(() => setSubmitState("idle"), 3600);
  }

  return (
    <section
      id="contact"
      className="mx-auto max-w-5xl scroll-mt-24 px-6 py-20 sm:px-10 sm:py-24"
    >
      <motion.div
        variants={sectionContainerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
      >
        <motion.div
          variants={directEntranceVariants}
          className="border-b border-[var(--border)] pb-6"
        >
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
            06 · Contact
          </span>
          <h2 className="mt-2 font-serif text-3xl text-[var(--ink)] sm:text-4xl">
            Let&apos;s build something thoughtful
          </h2>
        </motion.div>

        <div className="mt-10 grid gap-8 lg:grid-cols-5">
          {/* Direct Channels */}
          <motion.div
            variants={directEntranceVariants}
            className="flex flex-col justify-between gap-6 lg:col-span-2"
          >
            <p className="text-sm leading-relaxed text-[var(--ink-muted)]">
              Open to full-stack internships, software engineering roles, and
              interesting collaborative builds. Reach out directly or drop a
              note using the form.
            </p>

            <div className="space-y-3">
              {/* Email Copy Card */}
              <div className="flex items-center justify-between gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] p-3.5">
                <div className="flex min-w-0 items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--ink-subtle)]">
                      Email
                    </div>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="block truncate text-xs font-medium text-[var(--ink)] hover:underline"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => copyValue("email", PROFILE.email)}
                  aria-label="Copy email"
                  className="cursor-pointer rounded-lg border border-[var(--border)] bg-[var(--surface)] p-1.5 text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)]"
                >
                  {copiedKey === "email" ? (
                    <Check className="h-3.5 w-3.5 text-[var(--accent)]" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              {/* Phone Copy Card */}
              <div className="flex items-center justify-between gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] p-3.5">
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--ink-subtle)]">
                      Phone
                    </div>
                    <a
                      href={`tel:${PROFILE.phone}`}
                      className="text-xs font-medium text-[var(--ink)] hover:underline"
                    >
                      {PROFILE.phone}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => copyValue("phone", PROFILE.phone)}
                  aria-label="Copy phone number"
                  className="cursor-pointer rounded-lg border border-[var(--border)] bg-[var(--surface)] p-1.5 text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)]"
                >
                  {copiedKey === "phone" ? (
                    <Check className="h-3.5 w-3.5 text-[var(--accent)]" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 font-mono text-xs text-[var(--ink)] transition-colors hover:border-[var(--accent)]/60"
              >
                GitHub
                <ExternalLink className="h-3 w-3 text-[var(--ink-subtle)]" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 font-mono text-xs text-[var(--ink)] transition-colors hover:border-[var(--accent)]/60"
              >
                LinkedIn
                <ExternalLink className="h-3 w-3 text-[var(--ink-subtle)]" />
              </a>
            </div>
          </motion.div>

          {/* Interactive State-Feedback Form */}
          <motion.form
            variants={directEntranceVariants}
            onSubmit={handleSubmit}
            animate={
              submitState === "error"
                ? { x: [0, -10, 10, -6, 6, 0] }
                : { x: 0 }
            }
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)] p-6 backdrop-blur-md lg:col-span-3"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[var(--ink-subtle)]"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className={`w-full rounded-xl border bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--ink)] placeholder:text-[var(--ink-subtle)] focus:outline-none ${
                    errorField === "name"
                      ? "border-[var(--danger)]"
                      : "border-[var(--border)] focus:border-[var(--accent)]"
                  }`}
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[var(--ink-subtle)]"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className={`w-full rounded-xl border bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--ink)] placeholder:text-[var(--ink-subtle)] focus:outline-none ${
                    errorField === "email"
                      ? "border-[var(--danger)]"
                      : "border-[var(--border)] focus:border-[var(--accent)]"
                  }`}
                />
              </div>
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-subject"
                className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[var(--ink-subtle)]"
              >
                Subject (optional)
              </label>
              <input
                id="contact-subject"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Role, project idea, or hello"
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--ink)] placeholder:text-[var(--ink-subtle)] focus:border-[var(--accent)] focus:outline-none"
              />
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-message"
                className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[var(--ink-subtle)]"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me a bit about what you're working on..."
                className={`w-full resize-none rounded-xl border bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--ink)] placeholder:text-[var(--ink-subtle)] focus:outline-none ${
                  errorField === "message"
                    ? "border-[var(--danger)]"
                    : "border-[var(--border)] focus:border-[var(--accent)]"
                }`}
              />
            </div>

            {/* Inline status feedback */}
            <AnimatePresence>
              {feedback && (
                <motion.p
                  initial={{ opacity: 0, height: 0, y: -4 }}
                  animate={{ opacity: 1, height: "auto", y: 0 }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2, ease: PREMIUM_EASE }}
                  className={`mt-3 overflow-hidden text-xs font-medium ${
                    submitState === "error"
                      ? "text-[var(--danger)]"
                      : "text-[var(--accent)]"
                  }`}
                >
                  {feedback}
                </motion.p>
              )}
            </AnimatePresence>

            {/* State-Feedback Submit Button */}
            <div className="mt-5 flex items-center justify-end">
              <motion.button
                type="submit"
                disabled={submitState === "loading"}
                whileHover={submitState === "idle" ? { scale: 1.02 } : undefined}
                whileTap={submitState === "idle" ? { scale: 0.98 } : undefined}
                transition={{ duration: 0.12, ease: PREMIUM_EASE }}
                className={`inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium text-[var(--accent-ink)] transition-colors disabled:cursor-wait sm:w-auto sm:min-w-[152px] ${
                  submitState === "error"
                    ? "bg-[var(--danger)]"
                    : "bg-[var(--accent)] hover:bg-[var(--accent-hover)]"
                }`}
              >
                <AnimatePresence mode="wait" initial={false}>
                  {submitState === "loading" ? (
                    <motion.span
                      key="loading"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="inline-flex items-center gap-2"
                    >
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending
                    </motion.span>
                  ) : submitState === "success" ? (
                    <motion.span
                      key="success"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2, ease: PREMIUM_EASE }}
                      className="inline-flex items-center gap-2"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className="h-4 w-4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2.5}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <motion.path
                          d="M5 13l4 4L19 7"
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 0.25, ease: "easeOut" }}
                        />
                      </svg>
                      Sent
                    </motion.span>
                  ) : (
                    <motion.span
                      key="idle"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="inline-flex items-center gap-2"
                    >
                      <Send className="h-3.5 w-3.5" />
                      Send Message
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
            </div>
          </motion.form>
        </div>
      </motion.div>
    </section>
  );
}
