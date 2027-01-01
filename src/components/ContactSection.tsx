"use client";

import { useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { EditorialReveal } from "./MotionProvider";
import { SectionHeader } from "./SectionHeader";

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const FORM_ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT?.trim() ?? "";

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitState, setSubmitState] = useState<
    "idle" | "submitting" | "success" | "mailto" | "error"
  >("idle");
  const [submitError, setSubmitError] = useState("");

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = SITE_CONFIG.email;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (name.trim().length < 2) {
      next.name = "Please enter your name.";
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (message.trim().length < 10) {
      next.message = "Please write a short message (at least 10 characters).";
    }
    return next;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    setSubmitError("");

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    if (!FORM_ENDPOINT) {
      const subject = encodeURIComponent(
        `Portfolio inquiry from ${name.trim()}`
      );
      const body = encodeURIComponent(
        `Hi Zoha,\n\n${message.trim()}\n\n— ${name.trim()} (${email.trim()})`
      );
      window.location.href = `mailto:${SITE_CONFIG.email}?subject=${subject}&body=${body}`;
      setSubmitState("mailto");
      setName("");
      setEmail("");
      setMessage("");
      return;
    }

    setSubmitState("submitting");
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
        }),
      });

      if (!res.ok) {
        throw new Error(`Submission failed (${res.status})`);
      }

      setSubmitState("success");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setSubmitState("error");
      setSubmitError(
        `Could not send right now. Please email ${SITE_CONFIG.email} directly.`
      );
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1080px] px-6 sm:px-8">
        <div id="contact-heading">
          <SectionHeader
            number="04"
            eyebrow="Let's connect"
            title="Have an opportunity or project?"
            accentTitle="Let's talk."
          />
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Direct Details */}
          <EditorialReveal className="lg:col-span-5">
            <p className="text-[15.5px] leading-[1.7] text-text-secondary">
              Open to Software Engineer, Backend, and AI/ML opportunities,
              collaborations, and thoughtful engineering conversations.
            </p>

            {/* Email with One-Click Copy */}
            <div className="mt-7 space-y-3">
              <div className="flex items-center justify-between gap-2 rounded-xl border border-border bg-surface p-3 sm:p-3.5">
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="flex min-w-0 items-center gap-2.5 text-[13px] font-medium text-text-primary transition-colors hover:text-accent sm:gap-3 sm:text-sm"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-pill-bg text-accent sm:h-9 sm:w-9">
                    <Mail className="h-4 w-4" strokeWidth={1.75} />
                  </span>
                  <span className="truncate">{SITE_CONFIG.email}</span>
                </a>

                <button
                  id="copy-email-btn"
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  title="Copy email address"
                  className="inline-flex h-8 shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-border bg-surface-elevated px-2.5 font-mono text-[11px] font-medium text-text-secondary transition-colors hover:border-accent hover:text-text-primary sm:px-3"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-accent" strokeWidth={2} />
                      <span className="hidden text-accent sm:inline">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" strokeWidth={1.75} />
                      <span className="hidden sm:inline">Copy</span>
                    </>
                  )}
                </button>
              </div>

              <a
                href={SITE_CONFIG.phoneHref}
                className="flex items-center gap-3 rounded-xl border border-border bg-surface p-3.5 text-sm font-medium text-text-primary transition-colors hover:border-border-strong hover:text-accent"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-pill-bg text-accent">
                  <Phone className="h-4 w-4" strokeWidth={1.75} />
                </span>
                <span>{SITE_CONFIG.phone}</span>
              </a>

              <div className="flex items-center gap-3 rounded-xl border border-border bg-surface p-3.5 text-sm text-text-secondary">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-pill-bg text-accent">
                  <MapPin className="h-4 w-4" strokeWidth={1.75} />
                </span>
                <span>{SITE_CONFIG.location}</span>
              </div>
            </div>

            {/* Social Pills */}
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={SITE_CONFIG.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface px-4 py-2 text-[13px] font-medium text-text-primary transition-colors hover:border-accent hover:bg-pill-bg hover:text-pill-text"
              >
                <LinkedInIcon className="h-3.5 w-3.5" />
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-70" strokeWidth={1.75} />
              </a>

              <a
                href={SITE_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface px-4 py-2 text-[13px] font-medium text-text-primary transition-colors hover:border-accent hover:bg-pill-bg hover:text-pill-text"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-70" strokeWidth={1.75} />
              </a>
            </div>
          </EditorialReveal>

          {/* Right Column: Contact Form */}
          <EditorialReveal delay={0.08} className="lg:col-span-7">
            <form
              id="contact-form"
              onSubmit={handleSubmit}
              noValidate
              className="rounded-xl border border-border bg-surface p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-mono text-[11.5px] font-medium text-text-secondary"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                    }}
                    placeholder="Your name"
                    className={`w-full rounded-lg border bg-bg px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-secondary/60 transition-colors focus:border-accent focus:outline-none ${
                      errors.name ? "border-accent" : "border-border"
                    }`}
                  />
                  {errors.name ? (
                    <p className="mt-1.5 text-xs text-accent">{errors.name}</p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block font-mono text-[11.5px] font-medium text-text-secondary"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                    }}
                    placeholder="you@company.com"
                    className={`w-full rounded-lg border bg-bg px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-secondary/60 transition-colors focus:border-accent focus:outline-none ${
                      errors.email ? "border-accent" : "border-border"
                    }`}
                  />
                  {errors.email ? (
                    <p className="mt-1.5 text-xs text-accent">{errors.email}</p>
                  ) : null}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-mono text-[11.5px] font-medium text-text-secondary"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message) setErrors((p) => ({ ...p, message: undefined }));
                  }}
                  placeholder="Tell me about the role, project, or idea you'd like to discuss…"
                  className={`w-full resize-y rounded-lg border bg-bg px-3.5 py-2.5 text-sm leading-relaxed text-text-primary placeholder:text-text-secondary/60 transition-colors focus:border-accent focus:outline-none ${
                    errors.message ? "border-accent" : "border-border"
                  }`}
                />
                {errors.message ? (
                  <p className="mt-1.5 text-xs text-accent">{errors.message}</p>
                ) : null}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <button
                  id="contact-submit-btn"
                  type="submit"
                  disabled={submitState === "submitting"}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-accent px-6 py-2.5 text-[14px] font-semibold text-white transition-colors duration-200 hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-70 dark:text-[#130D10]"
                >
                  <span>
                    {submitState === "submitting" ? "Sending…" : "Send message"}
                  </span>
                  <Send className="h-3.5 w-3.5" strokeWidth={2} />
                </button>

                {!FORM_ENDPOINT ? (
                  <span className="font-mono text-[11px] text-text-secondary">
                    Opens email draft via mailto:
                  </span>
                ) : null}
              </div>

              {submitState === "success" ? (
                <div
                  role="status"
                  className="mt-5 flex items-center gap-2.5 rounded-lg border border-border bg-pill-bg px-4 py-3 text-sm text-pill-text"
                >
                  <Check className="h-4 w-4 shrink-0" strokeWidth={2} />
                  <span>
                    Message sent! Thanks for reaching out — I&apos;ll get back to
                    you soon.
                  </span>
                </div>
              ) : null}

              {submitState === "mailto" ? (
                <div
                  role="status"
                  className="mt-5 flex items-center gap-2.5 rounded-lg border border-border bg-pill-bg px-4 py-3 text-sm text-pill-text"
                >
                  <Check className="h-4 w-4 shrink-0" strokeWidth={2} />
                  <span>
                    Your email draft is ready — thank you for reaching out!
                  </span>
                </div>
              ) : null}

              {submitState === "error" && submitError ? (
                <div
                  role="alert"
                  className="mt-5 rounded-lg border border-accent/40 bg-surface-elevated px-4 py-3 text-sm text-accent"
                >
                  {submitError}
                </div>
              ) : null}
            </form>
          </EditorialReveal>
        </div>
      </div>

      {/* Subtle Copy Toast */}
      <div
        aria-live="polite"
        className={`pointer-events-none fixed bottom-6 left-1/2 z-50 -translate-x-1/2 transition-all duration-200 ${
          copied ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
        }`}
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 font-mono text-xs text-text-primary shadow-[var(--shadow-card-hover)]">
          <Check className="h-3.5 w-3.5 text-accent" strokeWidth={2} />
          <span>Email copied: {SITE_CONFIG.email}</span>
        </div>
      </div>
    </section>
  );
}
