"use client";

import React, { useState } from "react";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Loader2,
  Mail,
  Phone,
  Send,
} from "lucide-react";
import { profileData } from "@/data/profile";
import { Reveal, SectionHeader } from "@/components/ui/MotionPrimitives";
import { cn } from "@/lib/utils";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FieldErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const initialFormState: FormState = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export function ContactSection() {
  const [form, setForm] = useState<FormState>(initialFormState);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [feedbackMessage, setFeedbackMessage] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);

  const validate = (): FieldErrors => {
    const nextErrors: FieldErrors = {};
    if (form.name.trim().length < 2) {
      nextErrors.name = "Please enter your name (at least 2 characters).";
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (form.subject.trim().length < 3) {
      nextErrors.subject = "Please enter a brief subject.";
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = "Please enter a message of at least 10 characters.";
    }
    return nextErrors;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.social.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Fallback ignored if clipboard permission is blocked
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FieldErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus("submitting");
    setFeedbackMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = (await response.json()) as {
        success?: boolean;
        message?: string;
        errors?: FieldErrors;
      };

      if (!response.ok || !data.success) {
        if (data.errors) {
          setErrors(data.errors);
        }
        setStatus("error");
        setFeedbackMessage(
          data.message || "Something went wrong. Please try again or email directly."
        );
        return;
      }

      setStatus("success");
      setFeedbackMessage(
        data.message ||
          "Thank you! Your message has been received and I will get back to you soon."
      );
      setForm(initialFormState);
      setErrors({});
    } catch {
      setStatus("error");
      setFeedbackMessage(
        "Network error while sending your message. Please try emailing directly."
      );
    }
  };

  return (
    <section id="contact" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="05"
          eyebrow="Contact"
          title={profileData.contact.heading}
          description={profileData.contact.subheading}
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Direct Channels */}
          <Reveal className="lg:col-span-5">
            <div className="glass-card flex h-full flex-col justify-between rounded-3xl p-6 sm:p-8">
              <div>
                <h3 className="font-display text-xl font-bold text-white">
                  Direct Channels
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {profileData.contact.responseTime}. Open to internships, full-stack
                  projects, and data &amp; AI collaborations.
                </p>

                <div className="mt-8 space-y-4">
                  {/* Email Card */}
                  <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-500/10 text-blue-400">
                          <Mail className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <p className="font-mono text-[11px] text-zinc-400 uppercase">
                            Email
                          </p>
                          <a
                            href={`mailto:${profileData.social.email}`}
                            className="block truncate text-sm font-medium text-white hover:text-blue-300"
                          >
                            {profileData.social.email}
                          </a>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        aria-label="Copy email address"
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 font-mono text-xs text-zinc-300 transition-colors hover:border-white/25 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                      >
                        {copiedEmail ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-400" />
                            <span className="text-emerald-300">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Phone Card */}
                  {profileData.social.phone ? (
                    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-500/30 bg-violet-500/10 text-violet-400">
                          <Phone className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div>
                          <p className="font-mono text-[11px] text-zinc-400 uppercase">
                            Phone
                          </p>
                          <a
                            href={`tel:${profileData.social.phone.replace(/\s+/g, "")}`}
                            className="text-sm font-medium text-white hover:text-violet-300"
                          >
                            {profileData.social.phone}
                          </a>
                        </div>
                      </div>
                    </div>
                  ) : null}
                </div>
              </div>

              {/* Social Links */}
              <div className="mt-8 border-t border-white/10 pt-6">
                <p className="mb-3 font-mono text-xs tracking-wider text-zinc-400 uppercase">
                  Social Profiles
                </p>
                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={profileData.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm font-medium text-zinc-200 transition-all hover:border-blue-400/40 hover:bg-blue-500/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                  >
                    <Linkedin className="h-4 w-4 text-blue-400" aria-hidden="true" />
                    <span>LinkedIn</span>
                  </a>
                  <a
                    href={profileData.social.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm font-medium text-zinc-200 transition-all hover:border-violet-400/40 hover:bg-violet-500/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                  >
                    <Github className="h-4 w-4 text-violet-400" aria-hidden="true" />
                    <span>GitHub</span>
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Contact Form */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-card rounded-3xl p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-sm font-medium text-zinc-200"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "error-name" : undefined}
                    className={cn(
                      "w-full rounded-xl border bg-white/[0.03] px-4 py-3 text-sm text-white placeholder-zinc-500 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500/60",
                      errors.name
                        ? "border-rose-500/70"
                        : "border-white/10 focus:border-blue-400/60"
                    )}
                  />
                  {errors.name ? (
                    <p id="error-name" className="mt-1.5 text-xs text-rose-400">
                      {errors.name}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-sm font-medium text-zinc-200"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "error-email" : undefined}
                    className={cn(
                      "w-full rounded-xl border bg-white/[0.03] px-4 py-3 text-sm text-white placeholder-zinc-500 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500/60",
                      errors.email
                        ? "border-rose-500/70"
                        : "border-white/10 focus:border-blue-400/60"
                    )}
                  />
                  {errors.email ? (
                    <p id="error-email" className="mt-1.5 text-xs text-rose-400">
                      {errors.email}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block text-sm font-medium text-zinc-200"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Internship opportunity / Project collaboration"
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? "error-subject" : undefined}
                  className={cn(
                    "w-full rounded-xl border bg-white/[0.03] px-4 py-3 text-sm text-white placeholder-zinc-500 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500/60",
                    errors.subject
                      ? "border-rose-500/70"
                      : "border-white/10 focus:border-blue-400/60"
                  )}
                />
                {errors.subject ? (
                  <p id="error-subject" className="mt-1.5 text-xs text-rose-400">
                    {errors.subject}
                  </p>
                ) : null}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-sm font-medium text-zinc-200"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project, role, or timeline..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "error-message" : undefined}
                  className={cn(
                    "w-full resize-y rounded-xl border bg-white/[0.03] px-4 py-3 text-sm text-white placeholder-zinc-500 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500/60",
                    errors.message
                      ? "border-rose-500/70"
                      : "border-white/10 focus:border-blue-400/60"
                  )}
                />
                {errors.message ? (
                  <p id="error-message" className="mt-1.5 text-xs text-rose-400">
                    {errors.message}
                  </p>
                ) : null}
              </div>

              {/* Status Banner */}
              <div aria-live="polite" className="mt-5">
                {status === "success" ? (
                  <div className="flex items-start gap-3 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-200">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                      aria-hidden="true"
                    />
                    <p>{feedbackMessage}</p>
                  </div>
                ) : null}

                {status === "error" ? (
                  <div className="flex items-start gap-3 rounded-2xl border border-rose-500/30 bg-rose-500/10 p-4 text-sm text-rose-200">
                    <AlertCircle
                      className="mt-0.5 h-4 w-4 shrink-0 text-rose-400"
                      aria-hidden="true"
                    />
                    <p>{feedbackMessage}</p>
                  </div>
                ) : null}
              </div>

              <div className="mt-6 flex items-center justify-end">
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-7 py-3.5 text-sm font-semibold text-white shadow-[0_12px_32px_-10px_rgba(59,130,246,0.55)] transition-all hover:-translate-y-0.5 hover:shadow-[0_16px_40px_-8px_rgba(139,92,246,0.6)] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                  {status === "submitting" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
