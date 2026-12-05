"use client";

import type { MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "motion/react";
import rawContent from "@/data/content.json";
import type { FooterVariant, SiteContent } from "@/data/type";

const content: SiteContent = rawContent;
const defaultFooterData: FooterVariant =
  content.Nocturne.sections.Footer.variants.NocturneFooter1;

interface FooterProps {
  data?: FooterVariant;
}

const ease = [0.16, 1, 0.3, 1] as const;
const LESTOW_URL = "https://lestow.com";

function SocialIcon({ icon }: { icon: string }) {
  if (icon === "instagram") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-[18px] w-[18px]"
      >
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37Z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    );
  }

  if (icon === "facebook") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-[18px] w-[18px]"
      >
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    );
  }

  if (icon === "youtube") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-[18px] w-[18px]"
      >
        <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
        <path d="m10 15 5-3-5-3v6Z" />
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
      className="h-[18px] w-[18px]"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M8 20l4-9" />
      <path d="M10.7 14c.4 1.2 1.4 2 2.8 2 2.4 0 4-2.1 4-4.7C17.5 8.5 15.2 6.5 12 6.5c-3.5 0-5.5 2.4-5.5 5 0 1.3.6 2.5 1.5 3" />
    </svg>
  );
}

export default function Footer({ data = defaultFooterData }: FooterProps) {
  const reduce = useReducedMotion() ?? false;

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: reduce ? "auto" : "smooth",
    });
  };

  const handleHashLinkClick = (
    event: MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    const targetId = href.startsWith("#")
      ? href.slice(1)
      : href.startsWith("/#")
      ? href.slice(2)
      : null;

    if (!targetId) {
      return;
    }

    const target = document.getElementById(targetId);
    if (!target) {
      return;
    }

    event.preventDefault();
    const headerOffset = targetId === "home" ? 0 : 72;
    const targetTop = Math.max(
      0,
      target.getBoundingClientRect().top + window.scrollY - headerOffset
    );
    window.scrollTo({
      top: targetTop,
      behavior: reduce ? "auto" : "smooth",
    });
    window.history.replaceState(null, "", `#${targetId}`);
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

  const brandRise: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease,
        staggerChildren: 0.07,
        delayChildren: 0.35,
      },
    },
  };

  const iconRise: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 12, scale: reduce ? 1 : 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.6, ease },
    },
  };

  const lineDraw: Variants = {
    hidden: { scaleX: reduce ? 1 : 0 },
    visible: { scaleX: 1, transition: { duration: 0.9, ease } },
  };

  const linkUnderline =
    "absolute -bottom-0.5 left-0 right-0 h-px origin-left scale-x-0 bg-[#d4af63] transition-transform duration-300 motion-reduce:transition-none [@media(hover:hover)]:group-hover:scale-x-100 group-focus-visible:scale-x-100";

  return (
    <footer className="relative overflow-hidden border-t border-[#d4af63]/20 bg-[#0f0703] text-[#f5efe6]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(212,175,99,0.09)_0%,transparent_42%),radial-gradient(circle_at_80%_90%,rgba(164,114,62,0.1)_0%,transparent_45%)]"
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-6 pt-16 pb-10 sm:px-10 md:pt-20 lg:px-12">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 gap-12 border-b border-[#d4af63]/15 pb-14 lg:grid-cols-12 lg:gap-10"
        >
          <motion.div variants={brandRise} className="lg:col-span-5">
            <Link
              href={data.logoHref}
              onClick={(event) => handleHashLinkClick(event, data.logoHref)}
              className="inline-flex items-center transition-opacity duration-300 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d4af63]"
              aria-label={data.logoAlt}
            >
              <Image
                src={data.logo}
                alt={data.logoAlt}
                width={2106}
                height={747}
                className="h-14 w-auto object-contain mix-blend-screen"
              />
            </Link>

            <p className="mt-4 font-serif text-[20px] italic text-[#d4af63]">
              {data.tagline}
            </p>
            <p className="mt-3 max-w-md font-serif text-[15.5px] leading-[1.68] text-[#f3ede4]/75">
              {data.description}
            </p>

            <div className="mt-8 flex items-center gap-4">
              <motion.span
                variants={lineDraw}
                aria-hidden="true"
                className="h-px w-10 origin-left bg-[#d4af63]/50"
              />
              <ul className="flex items-center gap-3">
                {data.social.map((item) => (
                  <motion.li key={item.name} variants={iconRise}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={item.name}
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#d4af63]/30 text-[#f3ede4]/80 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none active:scale-95 active:border-[#d4af63] active:bg-[#d4af63] active:text-[#140a05] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4af63] [@media(hover:hover)]:hover:-translate-y-0.5 [@media(hover:hover)]:hover:border-[#d4af63] [@media(hover:hover)]:hover:bg-[#d4af63] [@media(hover:hover)]:hover:text-[#140a05]"
                    >
                      <SocialIcon icon={item.icon} />
                    </a>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:col-span-7 lg:gap-8 lg:pl-8">
            {data.columns.map((column, index) => (
              <motion.div
                key={column.title}
                variants={rise}
                className={index === 2 ? "col-span-2 sm:col-span-1" : ""}
              >
                <h3 className="font-sans text-[11px] font-medium uppercase tracking-[0.24em] text-[#d4af63]">
                  {column.title}
                </h3>
                <ul className="mt-5 space-y-3">
                  {column.links.map((item) => {
                    const isExternal = item.href.startsWith("http");
                    const isDirectAction =
                      item.href.startsWith("mailto:") ||
                      item.href.startsWith("tel:");

                    return (
                      <li key={item.name}>
                        {isExternal || isDirectAction ? (
                          <a
                            href={item.href}
                            target={isExternal ? "_blank" : undefined}
                            rel={isExternal ? "noopener noreferrer" : undefined}
                            className="group inline-flex items-center font-serif text-[16px] text-[#f3ede4]/80 transition-colors duration-300 focus-visible:text-[#d4af63] focus-visible:outline-none [@media(hover:hover)]:hover:text-[#d4af63]"
                          >
                            <span className="relative">
                              {item.name}
                              <span aria-hidden="true" className={linkUnderline} />
                            </span>
                          </a>
                        ) : (
                          <Link
                            href={item.href}
                            onClick={(event) =>
                              handleHashLinkClick(event, item.href)
                            }
                            className="group inline-flex items-center font-serif text-[16px] text-[#f3ede4]/80 transition-colors duration-300 focus-visible:text-[#d4af63] focus-visible:outline-none [@media(hover:hover)]:hover:text-[#d4af63]"
                          >
                            <span className="relative">
                              {item.name}
                              <span aria-hidden="true" className={linkUnderline} />
                            </span>
                          </Link>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <div className="flex flex-col items-center justify-between gap-4 pt-8 sm:flex-row">
          <p className="text-center font-serif text-[14.5px] text-[#f3ede4]/65 sm:text-left">
            {data.bottomBar.copyright}
            <span aria-hidden="true" className="mx-2 text-[#d4af63]/50">
              &middot;
            </span>
            <span className="whitespace-nowrap">
              Powered by{" "}
              <a
                href={LESTOW_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-block text-[#d4af63] transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4af63] [@media(hover:hover)]:hover:text-[#f5efe6]"
              >
                Lestow
                <span aria-hidden="true" className={linkUnderline} />
              </a>
            </span>
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="group inline-flex min-h-[44px] items-center gap-2 font-sans text-[10.5px] font-medium uppercase tracking-[0.2em] text-[#d4af63] transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4af63] [@media(hover:hover)]:hover:text-[#f5efe6]"
          >
            <span>{data.bottomBar.backToTopLabel}</span>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-3.5 w-3.5 transition-transform duration-300 motion-reduce:transition-none [@media(hover:hover)]:group-hover:-translate-y-0.5"
            >
              <path d="m18 15-6-6-6 6" />
            </svg>
          </button>
        </div>
      </div>
    </footer>
  );
}