"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import rawContent from "@/data/content.json";
import type { AboutVariant, SiteContent } from "@/data/type";

const content: SiteContent = rawContent;
const defaultAboutData: AboutVariant =
  content.Nocturne.sections.About.variants.NocturneAbout1;

interface AboutProps {
  data?: AboutVariant;
}

export default function About({ data = defaultAboutData }: AboutProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = sectionRef.current;
    if (!element) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.18 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative scroll-mt-20 overflow-hidden bg-[#efe4d6] text-[#1e140c]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_8%_12%,rgba(164,126,84,0.16)_0%,transparent_38%),radial-gradient(circle_at_95%_88%,rgba(164,126,84,0.18)_0%,transparent_42%),linear-gradient(125deg,rgba(255,250,244,0.45)_0%,transparent_45%,rgba(168,128,86,0.12)_100%)]"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 py-20 sm:px-10 md:py-24 lg:px-14 lg:py-28 xl:px-16">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10 xl:gap-14">
          <div
            className={`lg:col-span-4 transition-all duration-700 ease-out ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-6 opacity-0"
            }`}
          >
            <div className="flex items-center gap-3.5">
              <span
                aria-hidden="true"
                className="h-px w-8 bg-[#a57d40]"
              />
              <span className="font-sans text-[11px] font-medium uppercase tracking-[0.26em] text-[#4b3828]">
                {data.eyebrow}
              </span>
            </div>

            <h2 className="mt-5 font-serif text-[38px] font-normal leading-[1.06] tracking-[-0.01em] text-[#1e140c] sm:text-[44px] lg:text-[46px] xl:text-[50px]">
              <span className="block">{data.headingLine1}</span>
              <span className="block italic">{data.headingLine2}</span>
            </h2>

            <p className="mt-6 max-w-[330px] font-serif text-[16px] leading-[1.62] text-[#4a392c] sm:text-[17px]">
              {data.description}
            </p>

            <Link
              href={data.ctaHref}
              className="group mt-9 flex max-w-[330px] items-center gap-4"
            >
              <span className="shrink-0 font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-[#3a2a1d] transition-colors duration-300 group-hover:text-[#8d662a]">
                {data.ctaText}
              </span>
              <span
                aria-hidden="true"
                className="h-px flex-1 bg-[#b89558]/70 transition-colors duration-300 group-hover:bg-[#8d662a]"
              />
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#a57d40] text-[#3a2a1d] transition-all duration-300 ease-out group-hover:scale-105 group-hover:bg-[#a57d40] group-hover:text-[#f8f3ec]">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-0.5"
                >
                  <path d="M5 12h14" />
                  <path d="m13 6 6 6-6 6" />
                </svg>
              </span>
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-2.5 lg:col-span-8">
            {data.images.map((item, index) => (
              <div
                key={item.src}
                style={{ transitionDelay: `${index * 130}ms` }}
                className={`group relative aspect-[3/4.6] w-full overflow-hidden bg-[#23150d] transition-all duration-700 ease-out ${
                  isVisible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-8 opacity-0"
                }`}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 22vw"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.045]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#120804]/25 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-20"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
