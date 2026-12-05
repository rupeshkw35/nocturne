"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { Cormorant_Garamond, Jost } from "next/font/google";
import rawContent from "@/data/content.json";
import type { ProductItem, ProductsVariant, SiteContent } from "@/data/type";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400"],
  style: ["normal", "italic"],
  display: "swap",
});

const accent = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
});
                            
const content: SiteContent = rawContent;
const defaultProductsData: ProductsVariant =
  content.Nocturne.sections.Products.variants.NocturneProducts1;

interface ProductsProps {
  data?: ProductsVariant;
}

export default function Products({ data = defaultProductsData }: ProductsProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(
    null
  );
  const perPage = Math.max(1, data.perPage);
  const totalPages = Math.max(1, Math.ceil(data.items.length / perPage));
  const safePage = currentPage % totalPages;
  const visibleItems = data.items.slice(
    safePage * perPage,
    safePage * perPage + perPage
  );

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
      { threshold: 0.14 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!selectedProduct) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedProduct(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProduct]);

  const handlePrev = () => {
    setCurrentPage((prev) => (prev - 1 + totalPages) % totalPages);
  };

  const handleNext = () => {
    setCurrentPage((prev) => (prev + 1) % totalPages);
  };

  const scrollToHref = (
    event: MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (!href.startsWith("#")) {
      return;
    }
    const target = document.getElementById(href.slice(1));
    if (!target) {
      return;
    }
    event.preventDefault();
    setSelectedProduct(null);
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
    window.history.replaceState(null, "", href);
  };

  const reveal = `transition-all duration-700 ease-out ${
    isVisible ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
  }`;
  const pad = (value: number) => String(value).padStart(2, "0");

  return (
    <section
      id="collection"
      ref={sectionRef}
      className={`${accent.className} scroll-mt-20 overflow-hidden border-t border-[#d8c7b0]/70 bg-[#f0e5d7] text-[#151412]`}
    >
      <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-10 md:py-28 lg:px-14">
        <header
          className={`flex flex-col gap-5 md:flex-row md:items-end md:justify-between ${reveal}`}
        >
          <div>
            <p className="text-[11px] uppercase tracking-[0.34em] text-[#5f574d]">
              {data.eyebrow}
            </p>
            <h2
              className={`${display.className} mt-4 text-[40px] font-light leading-[1.05] sm:text-[52px] lg:text-[60px]`}
            >
              {data.headingPrefix}{" "}
              <span className="italic">{data.headingEmphasis}</span>
            </h2>
          </div>
          <p className="max-w-xs text-[14px] font-light leading-[1.8] text-[#50483f] md:pb-2 md:text-right">
            {data.subtitle}
          </p>
        </header>

        <div
          key={safePage}
          className={`animate-products-fade -mx-5 mt-12 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:-mx-10 sm:scroll-px-10 sm:px-10 md:mx-0 md:mt-16 md:grid md:gap-x-6 md:gap-y-14 md:overflow-visible md:px-0 md:pb-0 ${
            perPage >= 4 ? "md:grid-cols-2 lg:grid-cols-4" : "md:grid-cols-3"
          }`}
        >
          {visibleItems.map((product, index) => (
            <article
              key={product.id}
              style={{ transitionDelay: `${index * 90}ms` }}
              className={`group w-[76%] shrink-0 snap-start sm:w-[46%] md:w-auto ${reveal}`}
            >
              <button
                type="button"
                onClick={() => setSelectedProduct(product)}
                aria-label={product.title}
                className="relative block aspect-[4/5] w-full overflow-hidden bg-[#1a0f08] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a57d40]"
              >
                <Image
                  src={product.image}
                  alt={product.imageAlt}
                  fill
                  sizes="(max-width: 639px) 76vw, (max-width: 767px) 46vw, 33vw"
                  className="object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-[1.04]"
                />
              </button>

              <div className="mt-5">
                <div className="flex items-baseline justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedProduct(product)}
                    className={`${display.className} text-left text-[22px] leading-tight transition-opacity duration-300 hover:opacity-60`}
                  >
                    {product.title}
                  </button>
                  <span
                    className={`${display.className} shrink-0 text-[19px] text-[#3f372d]`}
                  >
                    {product.price}
                  </span>
                </div>
                <p className="mt-1.5 text-[10px] uppercase tracking-[0.24em] text-[#5f574d]">
                  {product.category}
                </p>
              </div>
            </article>
          ))}
        </div>

        {totalPages > 1 && (
          <div className="mt-10 flex items-center justify-between gap-5 md:mt-14">
            <span className="text-[11px] tracking-[0.2em] text-[#5f574d]">
              {pad(safePage + 1)} / {pad(totalPages)}
            </span>

            <div className="flex flex-1 items-center">
              {Array.from({ length: totalPages }).map((_, pageIndex) => (
                <button
                  key={pageIndex}
                  type="button"
                  onClick={() => setCurrentPage(pageIndex)}
                  aria-label={`${data.pageLabelPrefix} ${pageIndex + 1}`}
                  aria-current={pageIndex === safePage ? "true" : undefined}
                  className="flex-1 py-3"
                >
                  <span
                    className={`block h-px transition-colors duration-300 ${
                      pageIndex === safePage ? "bg-[#151412]" : "bg-[#cbb9a1]"
                    }`}
                  />
                </button>
              ))}
            </div>

            <div className="flex gap-1">
              {[
                {
                  label: data.prevLabel,
                  onClick: handlePrev,
                  path: "m15 18-6-6 6-6",
                },
                {
                  label: data.nextLabel,
                  onClick: handleNext,
                  path: "m9 18 6-6-6-6",
                },
              ].map((arrow) => (
                <button
                  key={arrow.path}
                  type="button"
                  onClick={arrow.onClick}
                  aria-label={arrow.label}
                  className="inline-flex h-10 w-10 items-center justify-center transition-opacity duration-300 hover:opacity-50"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.25"
                    className="h-5 w-5"
                  >
                    <path d={arrow.path} />
                  </svg>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {selectedProduct && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedProduct.title}
          onClick={() => setSelectedProduct(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0e0704]/85 p-4 backdrop-blur-sm sm:p-8"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="animate-products-fade relative grid w-full max-w-3xl grid-cols-1 overflow-hidden bg-[#f0e5d7] text-[#151412] shadow-2xl sm:grid-cols-12"
          >
            <button
              type="button"
              onClick={() => setSelectedProduct(null)}
              aria-label={data.closeModalLabel}
              className="absolute top-4 right-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#151412]/20 bg-[#f0e5d7]/90 text-[#151412] transition-colors duration-300 hover:bg-[#151412] hover:text-[#f0e5d7]"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="h-4 w-4"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            </button>

            <div className="relative aspect-[4/5] w-full bg-[#1a0f08] sm:col-span-5">
              <Image
                src={selectedProduct.image}
                alt={selectedProduct.imageAlt}
                fill
                sizes="(max-width: 640px) 100vw, 320px"
                className="object-cover object-center"
              />
            </div>

            <div className="flex flex-col justify-between p-7 sm:col-span-7 sm:p-9">
              <div>
                <p className="text-[10px] uppercase tracking-[0.26em] text-[#5f574d]">
                  {selectedProduct.category} · {selectedProduct.volume}
                </p>
                <h3
                  className={`${display.className} mt-2 text-[32px] font-light leading-tight`}
                >
                  {selectedProduct.title}
                </h3>
                <p className={`${display.className} mt-2 text-[22px] text-[#3f372d]`}>
                  {selectedProduct.price}
                </p>

                <p className="mt-5 text-[14px] font-light leading-[1.8] text-[#50483f]">
                  {selectedProduct.description}
                </p>

                <div className="mt-6 border-t border-[#d3c3ad] pt-4">
                  <p className="text-[10px] uppercase tracking-[0.24em] text-[#5f574d]">
                    {data.notesLabel}
                  </p>
                  <p className={`${display.className} mt-1.5 text-[18px] italic text-[#151412]`}>
                    {selectedProduct.notes}
                  </p>
                </div>
              </div>

              <div className="mt-8">
                <Link
                  href={selectedProduct.href}
                  onClick={(event) => scrollToHref(event, selectedProduct.href)}
                  className="inline-flex w-full items-center justify-center border border-[#151412] bg-[#151412] px-6 py-3.5 text-[11px] uppercase tracking-[0.26em] text-[#f0e5d7] transition-colors duration-300 hover:bg-transparent hover:text-[#151412]"
                >
                  {data.inquireLabel}
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
     </section>
  );
}
