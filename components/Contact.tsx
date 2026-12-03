"use client";

import { useState, type FormEvent } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from "motion/react";
import rawContent from "@/data/content.json";
import type {
  ContactDetailItem,
  ContactVariant,
  SiteContent,
} from "@/data/type";

const content: SiteContent = rawContent;
const defaultContactData: ContactVariant =
  content.Nocturne.sections.Contact.variants.NocturneContact1;

interface ContactProps {
  data?: ContactVariant;
}

const ease = [0.16, 1, 0.3, 1] as const;

function DetailIcon({ icon }: { icon: ContactDetailItem["icon"] }) {
  if (icon === "mail") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4"
      >
        <rect width="20" height="16" x="2" y="4" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    );
  }

  if (icon === "phone") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4"
      >
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92Z" />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
    >
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

export default function Contact({ data = defaultContactData }: ContactProps) {
  const reduce = useReducedMotion() ?? false;
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState(data.form.subjectOptions[0] ?? "");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) {
      return;
    }
    setIsSubmitting(true);
    window.setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 450);
  };

  const handleReset = () => {
    setName("");
    setEmail("");
    setSubject(data.form.subjectOptions[0] ?? "");
    setMessage("");
    setIsSubmitted(false);
  };

  const stagger: Variants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.09, delayChildren: 0.05 },
    },
  };

  const rise: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease },
    },
  };

  const lineGrow: Variants = {
    hidden: { scaleX: reduce ? 1 : 0, opacity: 0 },
    visible: {
      scaleX: 1,
      opacity: 1,
      transition: { duration: 0.8, ease },
    },
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative scroll-mt-20 overflow-hidden bg-[#efe4d6] text-[#1e140c]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_10%_14%,rgba(164,126,84,0.16)_0%,transparent_40%),radial-gradient(circle_at_90%_86%,rgba(164,126,84,0.16)_0%,transparent_44%),linear-gradient(125deg,rgba(255,250,244,0.45)_0%,transparent_48%,rgba(168,128,86,0.12)_100%)]"
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-6 py-20 sm:px-10 md:py-24 lg:px-12 lg:py-28">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            className="lg:col-span-5"
          >
            <motion.div
              variants={rise}
              className="flex items-center gap-3.5"
            >
              <motion.span
                variants={lineGrow}
                style={{ originX: 0 }}
                aria-hidden="true"
                className="h-px w-8 bg-[#a57d40]"
              />
              <span className="font-sans text-[11px] font-medium uppercase tracking-[0.26em] text-[#4b3828]">
                {data.eyebrow}
              </span>
            </motion.div>

            <motion.h2
              id="contact-heading"
              variants={rise}
              className="mt-4 font-serif text-[36px] font-normal leading-[1.08] tracking-[-0.01em] text-[#1e140c] sm:text-[42px] md:text-[48px]"
            >
              <span>{data.headingPrefix} </span>
              <span className="block italic text-[#8d662a]">
                {data.headingEmphasis}
              </span>
            </motion.h2>

            <motion.p
              variants={rise}
              className="mt-4 max-w-md font-serif text-[16px] leading-[1.65] text-[#4a392c] sm:text-[17px]"
            >
              {data.subtitle}
            </motion.p>

            <motion.div
              variants={rise}
              className="mt-8 divide-y divide-[#a57d40]/20 border-y border-[#a57d40]/20"
            >
              {data.details.map((detail) => {
                const isExternal = detail.href.startsWith("http");

                return (
                  <a
                    key={detail.id}
                    href={detail.href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    className="group flex items-start gap-4 py-4.5 transition-colors duration-300"
                  >
                    <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#a57d40]/50 text-[#7a5825] transition-all duration-300 group-hover:border-[#a57d40] group-hover:bg-[#a57d40] group-hover:text-[#f8f3ec]">
                      <DetailIcon icon={detail.icon} />
                    </span>
                    <div>
                      <span className="block font-sans text-[10px] font-medium uppercase tracking-[0.22em] text-[#7a6042]">
                        {detail.label}
                      </span>
                      <span className="mt-0.5 block font-serif text-[19px] leading-snug text-[#1e140c] transition-colors duration-300 group-hover:text-[#8d662a]">
                        {detail.value}
                      </span>
                      <span className="mt-0.5 block font-serif text-[13.5px] italic text-[#5c4838]">
                        {detail.subtext}
                      </span>
                    </div>
                  </a>
                );
              })}
            </motion.div>

            <motion.div variants={rise} className="mt-6">
              <span className="block font-sans text-[10px] font-medium uppercase tracking-[0.22em] text-[#7a6042]">
                {data.hoursLabel}
              </span>
              <p className="mt-1 font-serif text-[15.5px] text-[#3a2a1d]">
                {data.hoursValue}
              </p>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: reduce ? 0 : 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease }}
            className="lg:col-span-7"
          >
            <div className="rounded-[16px] border border-[#a57d40]/25 bg-[#e9dac6]/75 p-7 shadow-[0_24px_60px_-24px_rgba(30,20,12,0.14)] sm:p-10">
              <AnimatePresence mode="wait">
                {isSubmitted ? (
                  <motion.div
                    key="contact-success"
                    initial={{ opacity: 0, y: reduce ? 0 : 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: reduce ? 0 : -12 }}
                    transition={{ duration: 0.45, ease }}
                    className="flex min-h-[380px] flex-col items-center justify-center text-center"
                  >
                    <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[#a57d40] bg-[#a57d40]/15 text-[#8d662a]">
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-6 w-6"
                      >
                        <path d="M20 6 9 17l-5-5" />
                      </svg>
                    </span>

                    <h3 className="mt-6 font-serif text-[28px] italic text-[#1e140c]">
                      {data.form.successTitle}
                    </h3>
                    <p className="mt-3 max-w-md font-serif text-[16px] leading-relaxed text-[#4a392c]">
                      {data.form.successMessage}
                    </p>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="mt-8 inline-flex items-center justify-center rounded-full border border-[#a57d40]/75 px-6 py-2.5 font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-[#2a1d13] transition-all duration-300 hover:border-[#a57d40] hover:bg-[#a57d40] hover:text-[#f8f3ec]"
                    >
                      {data.form.resetText}
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="contact-form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0, y: reduce ? 0 : 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: reduce ? 0 : -12 }}
                    transition={{ duration: 0.45, ease }}
                    className="space-y-5"
                  >
                    <div className="flex items-center justify-between border-b border-[#a57d40]/20 pb-4">
                      <h3 className="font-serif text-[26px] italic text-[#1e140c]">
                        {data.form.title}
                      </h3>
                      <span
                        aria-hidden="true"
                        className="h-px w-10 bg-[#a57d40]/60"
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block font-sans text-[10.5px] font-medium uppercase tracking-[0.22em] text-[#4b3828]"
                        >
                          {data.form.nameLabel}
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          required
                          value={name}
                          onChange={(event) => setName(event.target.value)}
                          placeholder={data.form.namePlaceholder}
                          className="mt-2 w-full rounded-[10px] border border-[#a57d40]/30 bg-[#f6eee3]/85 px-4 py-3 font-serif text-[16px] text-[#1e140c] placeholder:text-[#7a6042]/60 transition-colors duration-200 focus:border-[#a57d40] focus:outline-none focus:ring-1 focus:ring-[#a57d40]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block font-sans text-[10.5px] font-medium uppercase tracking-[0.22em] text-[#4b3828]"
                        >
                          {data.form.emailLabel}
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          required
                          value={email}
                          onChange={(event) => setEmail(event.target.value)}
                          placeholder={data.form.emailPlaceholder}
                          className="mt-2 w-full rounded-[10px] border border-[#a57d40]/30 bg-[#f6eee3]/85 px-4 py-3 font-serif text-[16px] text-[#1e140c] placeholder:text-[#7a6042]/60 transition-colors duration-200 focus:border-[#a57d40] focus:outline-none focus:ring-1 focus:ring-[#a57d40]"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-subject"
                        className="block font-sans text-[10.5px] font-medium uppercase tracking-[0.22em] text-[#4b3828]"
                      >
                        {data.form.subjectLabel}
                      </label>
                      <select
                        id="contact-subject"
                        name="subject"
                        value={subject}
                        onChange={(event) => setSubject(event.target.value)}
                        className="mt-2 w-full rounded-[10px] border border-[#a57d40]/30 bg-[#f6eee3]/85 px-4 py-3 font-serif text-[16px] text-[#1e140c] transition-colors duration-200 focus:border-[#a57d40] focus:outline-none focus:ring-1 focus:ring-[#a57d40]"
                      >
                        {data.form.subjectOptions.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block font-sans text-[10.5px] font-medium uppercase tracking-[0.22em] text-[#4b3828]"
                      >
                        {data.form.messageLabel}
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={4}
                        required
                        value={message}
                        onChange={(event) => setMessage(event.target.value)}
                        placeholder={data.form.messagePlaceholder}
                        className="mt-2 w-full resize-none rounded-[10px] border border-[#a57d40]/30 bg-[#f6eee3]/85 px-4 py-3 font-serif text-[16px] leading-relaxed text-[#1e140c] placeholder:text-[#7a6042]/60 transition-colors duration-200 focus:border-[#a57d40] focus:outline-none focus:ring-1 focus:ring-[#a57d40]"
                      />
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="group relative inline-flex w-full items-center justify-center gap-3 overflow-hidden rounded-full border border-[#a57d40] bg-[#1e140c] px-7 py-3.5 font-sans text-[11.5px] font-medium uppercase tracking-[0.22em] text-[#f5efe6] transition-colors duration-500 hover:text-[#140a05] disabled:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a57d40]"
                      >
                        <span
                          aria-hidden="true"
                          className="absolute inset-0 origin-left scale-x-0 bg-[#d4af63] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                        />
                        <span className="relative">
                          {isSubmitting
                            ? data.form.submittingText
                            : data.form.submitText}
                        </span>
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.75"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="relative h-3.5 w-3.5 transition-transform duration-300 ease-out group-hover:translate-x-1"
                        >
                          <path d="M5 12h14" />
                          <path d="m13 6 6 6-6 6" />
                        </svg>
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
