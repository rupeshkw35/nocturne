"use client";

import { useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from "motion/react";
import rawContent from "@/data/content.json";
import type { FAQVariant, SiteContent } from "@/data/type";

const content: SiteContent = rawContent;
const defaultFAQData: FAQVariant =
  content.Nocturne.sections.FAQ.variants.NocturneFAQ1;

interface FAQProps {
  data?: FAQVariant;
}

const ease = [0.16, 1, 0.3, 1] as const;

export default function FAQ({ data = defaultFAQData }: FAQProps) {
  const reduce = useReducedMotion() ?? false;
  const [openId, setOpenId] = useState<string | null>(
    data.items[0]?.id ?? null
  );

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  const stagger: Variants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.08, delayChildren: 0.05 },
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
      id="faq"
      aria-labelledby="faq-heading"
      className="relative scroll-mt-20 overflow-hidden bg-[#140a05] text-[#f5efe6]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_12%_18%,rgba(212,175,99,0.1)_0%,transparent_42%),radial-gradient(circle_at_88%_82%,rgba(164,114,62,0.12)_0%,transparent_44%)]"
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-6 py-20 sm:px-10 md:py-24 lg:px-12 lg:py-28">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            className="lg:col-span-5"
          >
            <div className="lg:sticky lg:top-28">
              <motion.div
                variants={rise}
                className="flex items-center gap-3.5"
              >
                <motion.span
                  variants={lineGrow}
                  style={{ originX: 0 }}
                  aria-hidden="true"
                  className="h-px w-8 bg-[#d4af63]"
                />
                <span className="font-sans text-[11px] font-medium uppercase tracking-[0.26em] text-[#d4af63]">
                  {data.eyebrow}
                </span>
              </motion.div>

              <motion.h2
                id="faq-heading"
                variants={rise}
                className="mt-4 font-serif text-[36px] font-normal leading-[1.1] tracking-[-0.01em] text-[#f9f6f0] sm:text-[42px] md:text-[46px]"
              >
                <span>{data.headingPrefix} </span>
                <span className="block italic text-[#d4af63]">
                  {data.headingEmphasis}
                </span>
              </motion.h2>

              <motion.p
                variants={rise}
                className="mt-4 max-w-md font-serif text-[16px] leading-[1.65] text-[#f3ede4]/80 sm:text-[17px]"
              >
                {data.subtitle}
              </motion.p>

              <motion.div
                variants={rise}
                className="mt-8 rounded-[14px] border border-[#d4af63]/20 bg-[#1c0f08]/85 p-6 shadow-[0_20px_50px_-24px_rgba(0,0,0,0.65)] sm:p-7"
              >
                <span className="block font-sans text-[10px] font-medium uppercase tracking-[0.24em] text-[#d4af63]">
                  {data.helpEyebrow}
                </span>
                <h3 className="mt-2 font-serif text-[22px] italic leading-snug text-[#f9f6f0]">
                  {data.helpTitle}
                </h3>
                <p className="mt-2 font-serif text-[15px] leading-relaxed text-[#f3ede4]/75">
                  {data.helpDescription}
                </p>

                <Link
                  href={data.ctaHref}
                  className="group relative mt-6 inline-flex items-center gap-3 overflow-hidden rounded-full border border-[#d4af63]/70 bg-[#d4af63]/10 px-6 py-2.5 font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-[#f5efe6] transition-colors duration-500 hover:text-[#140a05] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af63]"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 origin-left scale-x-0 bg-[#d4af63] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                  />
                  <span className="relative">{data.ctaText}</span>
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
                </Link>
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="space-y-3.5 lg:col-span-7"
          >
            {data.items.map((item, index) => {
              const isOpen = openId === item.id;
              const panelId = `faq-panel-${item.id}`;
              const buttonId = `faq-button-${item.id}`;

              return (
                <motion.div
                  key={item.id}
                  variants={rise}
                  className={`overflow-hidden rounded-[12px] border transition-colors duration-300 ${
                    isOpen
                      ? "border-[#d4af63]/50 bg-[#1e1008]"
                      : "border-[#d4af63]/15 bg-[#190d06]/70 hover:border-[#d4af63]/35"
                  }`}
                >
                  <button
                    id={buttonId}
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#d4af63]"
                  >
                    <div className="flex items-baseline gap-4">
                      <span
                        aria-hidden="true"
                        className={`font-sans text-[11px] font-medium tabular-nums tracking-[0.18em] transition-colors duration-300 ${
                          isOpen ? "text-[#d4af63]" : "text-[#d4af63]/50"
                        }`}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span
                        className={`font-serif text-[19px] leading-snug transition-colors duration-300 sm:text-[21px] ${
                          isOpen ? "text-[#f9f6f0]" : "text-[#f3ede4]/90"
                        }`}
                      >
                        {item.question}
                      </span>
                    </div>

                    <span
                      aria-hidden="true"
                      className={`relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                        isOpen
                          ? "border-[#d4af63] bg-[#d4af63] text-[#140a05]"
                          : "border-[#d4af63]/35 text-[#d4af63]"
                      }`}
                    >
                      <span className="h-[1.5px] w-3 bg-current" />
                      <span
                        className={`absolute h-3 w-[1.5px] bg-current transition-transform duration-300 ${
                          isOpen ? "scale-y-0" : "scale-y-100"
                        }`}
                      />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          duration: reduce ? 0 : 0.38,
                          ease,
                        }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-[#d4af63]/15 px-6 pt-4 pb-6 pl-14 sm:pl-[62px]">
                          <p className="font-serif text-[16px] leading-[1.68] text-[#f3ede4]/80">
                            {item.answer}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
