"use client";

import { useCallback, useState } from "react";
import type { KeyboardEvent } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type PanInfo,
  type Variants,
} from "motion/react";
import rawContent from "@/data/content.json";
import type { SiteContent, TestimonialVariant } from "@/data/type";

const content: SiteContent = rawContent;
const defaultTestimonialData: TestimonialVariant =
  content.Nocturne.sections.Testimonial.variants.NocturneTestimonial1;

interface TestimonialProps {
  data?: TestimonialVariant;
}

const ease = [0.16, 1, 0.3, 1] as const;
const AUTOPLAY_MS = 7000;
const SWIPE_OFFSET = 80;
const SWIPE_VELOCITY = 500;

function ChevronIcon({ direction }: { direction: "left" | "right" }) {
  return (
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
      <path d={direction === "left" ? "m15 18-6-6 6-6" : "m9 18 6-6-6-6"} />
    </svg>
  );
}

function StarIcon({ filled }: { filled: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.5"
      className={`h-3.5 w-3.5 ${
        filled ? "text-[#a57d40]" : "text-[#a57d40]/35"
      }`}
    >
      <path d="M12 2.5 14.9 8.4l6.5.9-4.7 4.6 1.1 6.5L12 17.3l-5.8 3.1 1.1-6.5L2.6 9.3l6.5-.9L12 2.5Z" />
    </svg>
  );
}

export default function Testimonial({
  data = defaultTestimonialData,
}: TestimonialProps) {
  const reduce = useReducedMotion() ?? false;
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);
  const [autoplayOn, setAutoplayOn] = useState(true);

  const total = data.items.length;
  const safeIndex = total > 0 ? activeIndex % total : 0;
  const activeItem = data.items[safeIndex];
  const canAutoplay = autoplayOn && !reduce && total > 1;
  const autoplay = canAutoplay && !paused;

  const step = useCallback(
    (dir: 1 | -1) => {
      if (total === 0) {
        return;
      }
      setDirection(dir);
      setActiveIndex((prev) => (prev + dir + total) % total);
    },
    [total]
  );

  const handlePrev = () => {
    setAutoplayOn(false);
    step(-1);
  };

  const handleNext = () => {
    setAutoplayOn(false);
    step(1);
  };

  const handleAutoNext = () => {
    step(1);
  };

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -SWIPE_OFFSET || info.velocity.x < -SWIPE_VELOCITY) {
      handleNext();
    } else if (
      info.offset.x > SWIPE_OFFSET ||
      info.velocity.x > SWIPE_VELOCITY
    ) {
      handlePrev();
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      handlePrev();
    } else if (event.key === "ArrowRight") {
      handleNext();
    }
  };

  if (!activeItem) {
    return null;
  }

  const headerStagger: Variants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.1, delayChildren: 0.05 },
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

  const imageFade: Variants = {
    enter: {
      opacity: 0,
      clipPath: reduce ? "inset(0% 0% 0% 0%)" : "inset(0% 0% 100% 0%)",
    },
    center: {
      opacity: 1,
      clipPath: "inset(0% 0% 0% 0%)",
      transition: { duration: 0.8, ease },
    },
    exit: {
      opacity: 0,
      transition: { duration: 0.35, ease },
    },
  };

  const contentSlide: Variants = {
    enter: (dir: number) => ({
      opacity: 0,
      x: reduce ? 0 : dir * 28,
    }),
    center: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.5,
        ease,
        staggerChildren: 0.08,
        delayChildren: 0.05,
      },
    },
    exit: (dir: number) => ({
      opacity: 0,
      x: reduce ? 0 : dir * -28,
      transition: { duration: 0.28, ease },
    }),
  };

  const itemRise: Variants = {
    enter: { opacity: 0, y: reduce ? 0 : 10 },
    center: { opacity: 1, y: 0, transition: { duration: 0.5, ease } },
    exit: { opacity: 1 },
  };

  const starRow: Variants = {
    enter: {},
    center: { transition: { staggerChildren: 0.07, delayChildren: 0.15 } },
    exit: {},
  };

  const star: Variants = {
    enter: { opacity: 0, scale: reduce ? 1 : 0.4 },
    center: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.45, ease },
    },
    exit: { opacity: 1 },
  };

  const quoteWords: Variants = {
    enter: {},
    center: { transition: { staggerChildren: 0.018, delayChildren: 0.1 } },
    exit: {},
  };

  const word: Variants = {
    enter: { opacity: 0, y: reduce ? 0 : 8 },
    center: { opacity: 1, y: 0, transition: { duration: 0.5, ease } },
    exit: { opacity: 1 },
  };

  const words = activeItem.quote.split(" ").filter(Boolean);

  return (
    <section
      id="testimonial"
      aria-labelledby="testimonial-heading"
      className="relative scroll-mt-20 overflow-hidden bg-[#f5ece0] text-[#1e140c]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_10%_14%,rgba(164,126,84,0.14)_0%,transparent_38%),radial-gradient(circle_at_90%_84%,rgba(164,126,84,0.16)_0%,transparent_42%),linear-gradient(120deg,rgba(255,250,244,0.45)_0%,transparent_50%,rgba(168,128,86,0.1)_100%)]"
      />
      <motion.div
        aria-hidden="true"
        animate={reduce ? undefined : { x: [0, 40, 0], y: [0, -28, 0] }}
        transition={{ duration: 20, ease: "easeInOut", repeat: Infinity }}
        className="pointer-events-none absolute -right-20 top-10 h-[300px] w-[300px] rounded-full bg-[#b89558]/15 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-6 py-18 sm:px-10 lg:px-12">
        <motion.div
          variants={headerStagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          className="mx-auto flex max-w-2xl flex-col items-center text-center"
        >
          <motion.div
            variants={rise}
            className="flex w-full max-w-lg items-center justify-center gap-4 sm:gap-6"
          >
            <motion.span
              variants={lineGrow}
              style={{ originX: 1 }}
              aria-hidden="true"
              className="h-px flex-1 bg-gradient-to-r from-transparent to-[#b89558]/65"
            />
            <span className="shrink-0 font-sans text-[11px] font-medium uppercase tracking-[0.26em] text-[#4b3828]">
              {data.eyebrow}
            </span>
            <motion.span
              variants={lineGrow}
              style={{ originX: 0 }}
              aria-hidden="true"
              className="h-px flex-1 bg-gradient-to-l from-transparent to-[#b89558]/65"
            />
          </motion.div>

          <motion.h2
            id="testimonial-heading"
            variants={rise}
            className="mt-4 font-serif text-[36px] font-normal leading-[1.1] tracking-[-0.01em] text-[#1e140c] sm:text-[42px] md:text-[48px]"
          >
            <span>{data.headingPrefix} </span>
            <span className="italic text-[#8d662a]">{data.headingEmphasis}</span>
          </motion.h2>

          <motion.p
            variants={rise}
            className="mt-3 max-w-xl font-serif text-[16px] italic leading-relaxed text-[#4a392c] sm:text-[17px]"
          >
            {data.subtitle}
          </motion.p>

          <motion.span
            variants={lineGrow}
            aria-hidden="true"
            className="mt-5 h-px w-8 bg-[#b89558]/70"
          />
        </motion.div>

        <div
          role="region"
          aria-roledescription="carousel"
          aria-labelledby="testimonial-heading"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
          onKeyDown={handleKeyDown}
          className="mt-12"
        >
          <motion.div
            initial={{ opacity: 0, y: reduce ? 0 : 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease }}
          >
            <motion.div
              drag={reduce ? false : "x"}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.12}
              dragSnapToOrigin
              onDragEnd={handleDragEnd}
              className="overflow-hidden rounded-[20px] border border-[#a57d40]/25 bg-[#efe3d0]/85 shadow-[0_24px_60px_-24px_rgba(30,20,12,0.16)]"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="relative min-h-[280px] overflow-hidden bg-[#180c06] sm:min-h-[340px] lg:col-span-5 lg:min-h-[440px]">
                  <AnimatePresence mode="popLayout">
                    <motion.div
                      key={activeItem.id}
                      variants={imageFade}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      className="absolute inset-0"
                    >
                      <motion.div
                        initial={{ scale: 1 }}
                        animate={reduce ? undefined : { scale: 1.07 }}
                        transition={{ duration: 10, ease: "linear" }}
                        className="absolute inset-0"
                      >
                        <Image
                          src={activeItem.image}
                          alt={activeItem.imageAlt}
                          fill
                          draggable={false}
                          sizes="(max-width: 1024px) 100vw, 45vw"
                          className="select-none object-cover object-center"
                        />
                      </motion.div>
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#120804]/45 via-transparent to-transparent"
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="relative flex flex-col justify-between p-7 sm:p-10 lg:col-span-7 lg:p-12">
                  {canAutoplay && (
                    <motion.span
                      key={`${safeIndex}-${autoplay}`}
                      aria-hidden="true"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: autoplay ? 1 : 0 }}
                      transition={
                        autoplay
                          ? { duration: AUTOPLAY_MS / 1000, ease: "linear" }
                          : { duration: 0.3, ease }
                      }
                      onAnimationComplete={autoplay ? handleAutoNext : undefined}
                      className="absolute inset-x-0 top-0 z-10 h-[2px] origin-left bg-[#a57d40]"
                    />
                  )}

                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-6 top-2 select-none font-serif text-[180px] leading-none text-[#a57d40]/10"
                  >
                    &rdquo;
                  </span>

                  <div
                    aria-live={autoplay ? "off" : "polite"}
                    className="relative min-h-[300px]"
                  >
                    <AnimatePresence mode="wait" custom={direction}>
                      <motion.div
                        key={activeItem.id}
                        custom={direction}
                        variants={contentSlide}
                        initial="enter"
                        animate="center"
                        exit="exit"
                      >
                        <motion.div
                          variants={itemRise}
                          className="flex items-center justify-between gap-4"
                        >
                          <span
                            aria-hidden="true"
                            className="select-none font-serif text-[46px] leading-none text-[#a57d40]/70"
                          >
                            &ldquo;
                          </span>

                          <motion.div
                            variants={starRow}
                            aria-label={`${data.ratingLabelPrefix} ${activeItem.rating}`}
                            className="flex items-center gap-1"
                          >
                            {Array.from({ length: 5 }).map((_, starIndex) => (
                              <motion.span key={starIndex} variants={star}>
                                <StarIcon filled={starIndex < activeItem.rating} />
                              </motion.span>
                            ))}
                          </motion.div>
                        </motion.div>

                        <motion.blockquote
                          variants={quoteWords}
                          className="mt-2 font-serif text-[22px] italic leading-[1.45] text-[#1e140c] sm:text-[25px] lg:text-[27px]"
                        >
                          {words.map((item, wordIndex) => (
                            <span key={`${item}-${wordIndex}`}>
                              <motion.span
                                variants={word}
                                className="inline-block"
                              >
                                {item}
                              </motion.span>{" "}
                            </span>
                          ))}
                        </motion.blockquote>

                        <motion.div
                          variants={itemRise}
                          className="mt-7 flex items-center gap-4"
                        >
                          <span
                            aria-hidden="true"
                            className="h-px w-10 bg-[#a57d40]"
                          />
                          <div>
                            <p className="font-serif text-[19px] font-medium leading-tight text-[#1e140c]">
                              {activeItem.name}
                            </p>
                            <p className="mt-0.5 font-sans text-[10.5px] font-medium uppercase tracking-[0.2em] text-[#7a6042]">
                              {activeItem.role}
                            </p>
                          </div>
                        </motion.div>
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  <div className="relative mt-9 flex items-center justify-between border-t border-[#a57d40]/20 pt-6">
                    <span className="font-sans text-[11px] font-medium tabular-nums tracking-[0.22em] text-[#7a6042]">
                      {String(safeIndex + 1).padStart(2, "0")} /{" "}
                      {String(total).padStart(2, "0")}
                    </span>

                    <div className="flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={handlePrev}
                        aria-label={data.prevLabel}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#a57d40]/60 text-[#3a2a1d] transition-all duration-300 hover:border-[#a57d40] hover:bg-[#a57d40] hover:text-[#f8f3ec] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a57d40]"
                      >
                        <ChevronIcon direction="left" />
                      </button>
                      <button
                        type="button"
                        onClick={handleNext}
                        aria-label={data.nextLabel}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#a57d40]/60 text-[#3a2a1d] transition-all duration-300 hover:border-[#a57d40] hover:bg-[#a57d40] hover:text-[#f8f3ec] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a57d40]"
                      >
                        <ChevronIcon direction="right" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}