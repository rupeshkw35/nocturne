"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useInView,
  useReducedMotion,
  type Variants,
} from "motion/react";
import rawContent from "@/data/content.json";
import type { GalleryVariant, SiteContent } from "@/data/type";

const content: SiteContent = rawContent;
const defaultGalleryData: GalleryVariant =
  content.Nocturne.sections.Gallery.variants.NocturneGallery1;

type GalleryItem = GalleryVariant["items"][number];

interface GalleryProps {
  data?: GalleryVariant;
}

interface GalleryCardProps {
  item: GalleryItem;
  variants: Variants;
  openLabel: string;
  onOpen: () => void;
}

interface LightboxProps {
  items: GalleryItem[];
  index: number;
  reduce: boolean;
  closeLabel: string;
  prevLabel: string;
  nextLabel: string;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

const ease = [0.16, 1, 0.3, 1] as const;

function GalleryCard({ item, variants, openLabel, onOpen }: GalleryCardProps) {
  return (
    <motion.button
      type="button"
      variants={variants}
      onClick={onOpen}
      aria-label={`${openLabel}: ${item.title}`}
      className="group block w-full text-left focus-visible:outline-none"
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-[6px] bg-[#1e1008] ring-1 ring-white/5 transition-shadow duration-300 group-focus-visible:ring-2 group-focus-visible:ring-[#d4af63]">
        <Image
          src={item.image}
          alt={item.imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover object-center transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
        />
      </div>

      <div className="mt-4 flex items-baseline justify-between gap-4">
        <h3 className="font-serif text-[20px] italic leading-tight text-[#f9f6f0] transition-colors duration-300 group-hover:text-[#d4af63]">
          {item.title}
        </h3>
        <span className="shrink-0 font-sans text-[10px] font-medium uppercase tracking-[0.22em] text-[#d4af63]/70">
          {item.category}
        </span>
      </div>

      <span className="relative mt-3 block h-px bg-white/10">
        <span className="absolute inset-0 origin-left scale-x-0 bg-[#d4af63] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100" />
      </span>
    </motion.button>
  );
}

function Lightbox({
  items,
  index,
  reduce,
  closeLabel,
  prevLabel,
  nextLabel,
  onClose,
  onPrev,
  onNext,
}: LightboxProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const item = items[index];

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus?.();
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key === "ArrowLeft") {
        onPrev();
        return;
      }
      if (event.key === "ArrowRight") {
        onNext();
        return;
      }
      if (event.key !== "Tab" || !dialogRef.current) {
        return;
      }

      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>("button:not([disabled])")
      );
      if (focusable.length === 0) {
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose, onPrev, onNext]);

  const closeOnBackdrop = (event: React.MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) {
      onClose();
    }
  };

  const iconButton =
    "inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-[#f5efe6] transition-colors duration-300 hover:border-[#d4af63] hover:text-[#d4af63] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af63]";

  return (
    <motion.div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3, ease }}
      onClick={closeOnBackdrop}
      className="fixed inset-0 z-50 bg-[#0b0502]/95 backdrop-blur-sm"
    >
      <div
        onClick={closeOnBackdrop}
        className="mx-auto flex h-full max-w-5xl flex-col gap-5 p-4 sm:p-8"
      >
        <div className="flex items-center justify-between">
          <span className="font-sans text-[11px] font-medium uppercase tracking-[0.24em] tabular-nums text-[#f3ede4]/60">
            {String(index + 1).padStart(2, "0")} /{" "}
            {String(items.length).padStart(2, "0")}
          </span>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label={closeLabel}
            className={iconButton}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
        </div>

        <div className="relative min-h-0 flex-1">
          <AnimatePresence initial={false} mode="popLayout">
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: reduce ? 1 : 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease }}
              className="absolute inset-0"
            >
              <Image
                src={item.image}
                alt={item.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 1000px"
                className="object-contain object-center"
              />
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex items-end justify-between gap-6">
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: reduce ? 0 : 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease }}
            className="min-w-0"
          >
            <span className="font-sans text-[10px] font-medium uppercase tracking-[0.24em] text-[#d4af63]">
              {item.category}
            </span>
            <h3 className="mt-1 font-serif text-[22px] italic text-[#f9f6f0]">
              {item.title}
            </h3>
            <p className="mt-1 max-w-xl font-serif text-[15px] leading-relaxed text-[#f3ede4]/75">
              {item.caption}
            </p>
          </motion.div>

          <div className="flex shrink-0 items-center gap-2.5">
            <button
              type="button"
              onClick={onPrev}
              aria-label={prevLabel}
              className={iconButton}
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4"
              >
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>
            <button
              type="button"
              onClick={onNext}
              aria-label={nextLabel}
              className={iconButton}
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4"
              >
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Gallery({ data = defaultGalleryData }: GalleryProps) {
  const reduce = useReducedMotion() ?? false;
  const gridContainerRef = useRef<HTMLDivElement>(null);
  const isGridInView = useInView(gridContainerRef, { once: true, amount: 0.05 });
  const [selectedCategory, setSelectedCategory] = useState(
    data.allCategoryLabel
  );
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const filteredItems =
    selectedCategory === data.allCategoryLabel
      ? data.items
      : data.items.filter((item) => item.category === selectedCategory);
  const total = filteredItems.length;

  const openIndex =
    activeIndex !== null && filteredItems[activeIndex] ? activeIndex : null;

  const handleClose = useCallback(() => {
    setActiveIndex(null);
  }, []);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null || total === 0) {
        return prev;
      }
      return (prev - 1 + total) % total;
    });
  }, [total]);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null || total === 0) {
        return prev;
      }
      return (prev + 1) % total;
    });
  }, [total]);

  const handleCategorySelect = (category: string) => {
    setSelectedCategory(category);
    setActiveIndex(null);
  };

  const rise: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease },
    },
  };

  const headerStagger: Variants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.09, delayChildren: 0.05 },
    },
  };

  const gridStagger: Variants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.07, delayChildren: 0.05 },
    },
    exit: {
      opacity: 0,
      transition: { duration: 0.2 },
    },
  };

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="scroll-mt-20 bg-[#140a05] text-[#f5efe6]"
    >
      <div className="mx-auto max-w-[1280px] px-6 py-18 sm:px-10 lg:px-12">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <motion.div
            variants={headerStagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
            className="max-w-xl"
          >
            <motion.div
              variants={rise}
              className="flex items-center gap-3 font-sans text-[11px] font-medium uppercase tracking-[0.26em] text-[#d4af63]"
            >
              <span aria-hidden="true" className="h-px w-6 bg-[#d4af63]/60" />
              <span>{data.eyebrow}</span>
            </motion.div>

            <motion.h2
              id="gallery-heading"
              variants={rise}
              className="mt-4 font-serif text-[34px] font-normal leading-[1.1] tracking-[-0.01em] text-[#f9f6f0] sm:text-[42px] md:text-[46px]"
            >
              <span>{data.headingPrefix} </span>
              <span className="italic text-[#d4af63]">
                {data.headingEmphasis}
              </span>
            </motion.h2>

            <motion.p
              variants={rise}
              className="mt-3 font-serif text-[16px] italic leading-relaxed text-[#f3ede4]/70 sm:text-[17px]"
            >
              {data.subtitle}
            </motion.p>
          </motion.div>

          <LayoutGroup id="gallery-filter">
            <motion.div
              initial={{ opacity: 0, y: reduce ? 0 : 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.8 }}
              transition={{ duration: 0.7, ease, delay: 0.2 }}
              className="flex flex-wrap gap-x-7 border-b border-white/10"
            >
              {data.categories.map((category) => {
                const active = selectedCategory === category;

                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => handleCategorySelect(category)}
                    aria-pressed={active}
                    className={`relative pb-3 font-sans text-[11px] font-medium uppercase tracking-[0.22em] transition-colors duration-300 focus-visible:outline-none focus-visible:text-[#d4af63] ${
                      active
                        ? "text-[#d4af63]"
                        : "text-[#f3ede4]/60 hover:text-[#f3ede4]"
                    }`}
                  >
                    {category}
                    {active && (
                      <motion.span
                        layoutId="gallery-underline"
                        transition={
                          reduce
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 420, damping: 36 }
                        }
                        className="absolute inset-x-0 -bottom-px h-px bg-[#d4af63]"
                      />
                    )}
                  </button>
                );
              })}
            </motion.div>
          </LayoutGroup>
        </div>

        <div ref={gridContainerRef}>
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCategory}
              variants={gridStagger}
              initial="hidden"
              animate={isGridInView ? "visible" : "hidden"}
              exit="exit"
              className="mt-12 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3"
            >
              {filteredItems.map((item, index) => (
                <GalleryCard
                  key={item.id}
                  item={item}
                  variants={rise}
                  openLabel={data.openLightboxLabel}
                  onOpen={() => setActiveIndex(index)}
                />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 0.7, ease }}
          className="mt-14 flex justify-center"
        >
          <Link
            href={data.ctaHref}
            className="group inline-flex items-center gap-3 font-sans text-[11.5px] font-medium uppercase tracking-[0.22em] text-[#f5efe6] transition-colors duration-300 hover:text-[#d4af63] focus-visible:outline-none focus-visible:text-[#d4af63]"
          >
            <span className="relative pb-1.5">
              {data.ctaText}
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 h-px w-full bg-white/20"
              />
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-[#d4af63] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100"
              />
            </span>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-3.5 w-3.5 transition-transform duration-300 ease-out group-hover:translate-x-1"
            >
              <path d="M5 12h14" />
              <path d="m13 6 6 6-6 6" />
            </svg>
          </Link>
        </motion.div>
      </div>

      <AnimatePresence>
        {openIndex !== null && (
          <Lightbox
            key="gallery-lightbox"
            items={filteredItems}
            index={openIndex}
            reduce={reduce}
            closeLabel={data.closeLightboxLabel}
            prevLabel={data.prevLightboxLabel}
            nextLabel={data.nextLightboxLabel}
            onClose={handleClose}
            onPrev={handlePrev}
            onNext={handleNext}
          />
        )}
      </AnimatePresence>
    </section>
  );
}