"use client";

import { useState, type FormEvent } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

const projectTypes = [
  "New Product / MVP",
  "Existing Product — New Features",
  "Redesign / Rebuild",
  "API / Backend System",
  "Technical Consulting",
  "Other",
];

const budgetRanges = [
  "Under $5k",
  "$5k - $15k",
  "$15k - $50k",
  "$50k+",
  "Not sure yet",
];

const timelines = [
  "ASAP",
  "1-2 months",
  "3-6 months",
  "6+ months",
  "Flexible",
];

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // No backend — show success state
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-[#EAEAEA]/10 bg-[#111111] px-8 py-20 text-center">
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-[#EAEAEA]/20 bg-[#1A1A1A] text-2xl text-white">
          &#10003;
        </div>
        <h3 className="mb-2 text-xl font-bold text-white">
          Message sent successfully.
        </h3>
        <p className="max-w-sm text-sm leading-relaxed text-[#7A7A7A]">
          Thank you for reaching out. We will review your project details and
          get back to you within 24 hours.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-6 text-sm font-medium text-[#CFCFCF] underline underline-offset-4 transition-colors duration-200 hover:text-white"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-xl border border-[#EAEAEA]/10 bg-[#111111] p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Input
          label="Name"
          name="name"
          placeholder="Your full name"
          required
        />
        <Input
          label="Email"
          name="email"
          type="email"
          placeholder="you@company.com"
          required
        />
      </div>

      <Input
        label="Company"
        name="company"
        placeholder="Company name (optional)"
      />

      <div className="grid gap-5 sm:grid-cols-3">
        {/* Project Type */}
        <div>
          <label
            htmlFor="projectType"
            className="mb-2 block text-sm font-medium text-[#CFCFCF]"
          >
            Project Type
          </label>
          <select
            id="projectType"
            name="projectType"
            required
            className="w-full rounded-lg border border-[#EAEAEA]/15 bg-[#1A1A1A] px-4 py-2.5 text-sm text-white outline-none transition-colors duration-200 focus:border-white/40"
          >
            <option value="" disabled>
              Select type
            </option>
            {projectTypes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        {/* Budget Range */}
        <div>
          <label
            htmlFor="budget"
            className="mb-2 block text-sm font-medium text-[#CFCFCF]"
          >
            Budget Range{" "}
            <span className="text-[#7A7A7A]">(optional)</span>
          </label>
          <select
            id="budget"
            name="budget"
            className="w-full rounded-lg border border-[#EAEAEA]/15 bg-[#1A1A1A] px-4 py-2.5 text-sm text-white outline-none transition-colors duration-200 focus:border-white/40"
          >
            <option value="">Select range</option>
            {budgetRanges.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </div>

        {/* Timeline */}
        <div>
          <label
            htmlFor="timeline"
            className="mb-2 block text-sm font-medium text-[#CFCFCF]"
          >
            Timeline{" "}
            <span className="text-[#7A7A7A]">(optional)</span>
          </label>
          <select
            id="timeline"
            name="timeline"
            className="w-full rounded-lg border border-[#EAEAEA]/15 bg-[#1A1A1A] px-4 py-2.5 text-sm text-white outline-none transition-colors duration-200 focus:border-white/40"
          >
            <option value="">Select timeline</option>
            {timelines.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
      </div>

      <Textarea
        label="Project Details"
        name="message"
        placeholder="Tell us about your project — goals, current state, technical requirements, anything that helps us understand the scope."
        rows={6}
        required
      />

      <Button type="submit" variant="primary" size="lg" className="w-full">
        Send Message
      </Button>
    </form>
  );
}
