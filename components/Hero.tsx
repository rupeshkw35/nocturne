"use client";

import { useEffect, useRef, type MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { Cormorant_Garamond, Jost } from "next/font/google";
import rawContent from "@/data/content.json";
import type { BannerVariant, SiteContent } from "@/data/type";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  display: "swap",
});

const accent = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
});

const content: SiteContent = rawContent;
const defaultBannerData: BannerVariant =
  content.Nocturne.sections.Banner.variants.NocturneBanner1;

interface HeroProps {
  data?: BannerVariant;
}

export default function Hero({ data = defaultBannerData }: HeroProps) {
  const bgRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) {
      return;
    }

    let frameId = 0;

    const updateScroll = () => {
      const offset = Math.min(window.scrollY, 500);
      if (bgRef.current) {
        const scale = 1 + offset * 0.00018;
        const translateY = offset * 0.14;
        bgRef.current.style.transform = `translate3d(0, ${translateY}px, 0) scale(${scale})`;
      }
      if (contentRef.current) {
        const contentY = offset * 0.08;
        const opacity = Math.max(0, 1 - offset / 420);
        contentRef.current.style.transform = `translate3d(0, ${contentY}px, 0)`;
        contentRef.current.style.opacity = String(opacity);
      }
      frameId = 0;
    };

    const handleScroll = () => {
      if (frameId === 0) {
        frameId = window.requestAnimationFrame(updateScroll);
      }
    };

    updateScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (frameId !== 0) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, []);

  const handleCtaClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!data.buttonHref.startsWith("#")) {
      return;
    }
    const target = document.getElementById(data.buttonHref.slice(1));
    if (!target) {
      return;
    }
    event.preventDefault();
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const top = Math.max(
      0,
      target.getBoundingClientRect().top + window.scrollY - 72
    );
    window.scrollTo({
      top,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
    window.history.replaceState(null, "", data.buttonHref);
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen w-full items-start justify-center overflow-hidden bg-[#120804]"
    >
      <div
        ref={bgRef}
        className="pointer-events-none absolute inset-0 will-change-transform"
      >
        <Image
          src={data.backgroundImage}
          alt={data.backgroundAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#160a04]/75 via-[#160a04]/30 to-[#120804]/65"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[56%] bg-[radial-gradient(ellipse_at_center,rgba(18,8,4,0.62)_0%,rgba(18,8,4,0)_72%)]"
      />

      <div
        ref={contentRef}
        className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center px-6 pt-28 pb-16 text-center will-change-transform sm:pt-32 md:pt-36 lg:pt-[14vh]"
      >
        <div
          className="animate-hero-fade-up flex items-center justify-center gap-3 sm:gap-6"
          style={{ animationDelay: "120ms" }}
        >
          <span
            aria-hidden="true"
            className="h-px w-6 shrink-0 bg-gradient-to-r from-transparent to-[#d6b36a]/65 sm:w-20 md:w-28"
          />
          <span
            className={`${accent.className} text-[10px] font-normal uppercase tracking-[0.34em] text-[#d6b36a] sm:text-[12px] sm:tracking-[0.46em]`}
          >
            {data.eyebrow}
          </span>
          <span
            aria-hidden="true"
            className="h-px w-6 shrink-0 bg-gradient-to-l from-transparent to-[#d6b36a]/65 sm:w-20 md:w-28"
          />
        </div>

        <h1
          className={`${display.className} animate-hero-fade-up mt-5 text-balance text-[38px] font-light leading-[1.08] text-[#f9f6f0] drop-shadow-[0_4px_20px_rgba(0,0,0,0.55)] sm:text-[54px] md:text-[64px] lg:text-[72px]`}
          style={{ animationDelay: "240ms" }}
        >
          <span className="block uppercase tracking-[0.08em]">
            {data.headingLine1}
          </span>
          <span className="block italic tracking-[0.01em] text-[#e6cc93]">
            {data.headingLine2}
          </span>
        </h1>

        <p
          className={`${display.className} animate-hero-fade-up mt-4 max-w-xl text-[18px] font-normal leading-[1.5] tracking-[0.025em] text-[#f3ede4]/90 drop-shadow-[0_2px_12px_rgba(0,0,0,0.55)] sm:text-[20px] md:text-[22px]`}
          style={{ animationDelay: "360ms" }}
        >
          {data.description}
        </p>

        <div
          className="animate-hero-fade-up mt-8"
          style={{ animationDelay: "480ms" }}
        >
          <Link
            href={data.buttonHref}
            onClick={handleCtaClick}
            className={`${accent.className} group inline-flex items-center justify-center gap-3 rounded-full bg-[#d3b062] px-8 py-3.5 text-[11px] font-medium uppercase tracking-[0.28em] text-[#1a0f08] shadow-[0_8px_24px_rgba(0,0,0,0.35)] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-[#e1c074] hover:shadow-[0_12px_30px_rgba(211,176,98,0.4)] active:translate-y-0`}
          >
            <span>{data.buttonText}</span>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-3.5 w-3.5 transition-transform duration-300 ease-out group-hover:translate-x-1"
            >
              <path d="m9 18 6-6-6-6" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
