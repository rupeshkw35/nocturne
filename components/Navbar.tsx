"use client";

import { Suspense, useEffect, useRef, useState, type MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import rawContent from "@/data/content.json";
import type { HeaderVariant, SiteContent } from "@/data/type";

const content: SiteContent = rawContent;
const defaultHeaderData: HeaderVariant =
  content.Nocturne.sections.Header.variants.NocturneHeader1;

interface NavbarProps {
  data?: HeaderVariant;
}

interface NavbarShellProps {
  data: HeaderVariant;
  pathname: string | null;
  activeSectionId: string | null;
  isScrolled: boolean;
  isMobileMenuOpen: boolean;
  onLinkClick?: (event: MouseEvent<HTMLAnchorElement>, href: string) => void;
  onToggleMobileMenu?: () => void;
}

function extractSectionId(href: string): string | null {
  if (href.startsWith("#")) {
    return href.slice(1) || null;
  }
  if (href.startsWith("/#")) {
    return href.slice(2) || null;
  }
  return null;
}

function isLinkActive(
  href: string,
  pathname: string | null,
  activeSectionId: string | null,
  defaultActive?: boolean
) {
  const sectionId = extractSectionId(href);
  if (sectionId) {
    if (activeSectionId) {
      return activeSectionId === sectionId;
    }
    return Boolean(defaultActive);
  }
  if (!pathname) {
    return Boolean(defaultActive);
  }
  if (href === "/") {
    return pathname === "/";
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

function NavbarShell({
  data,
  pathname,
  activeSectionId,
  isScrolled,
  isMobileMenuOpen,
  onLinkClick,
  onToggleMobileMenu,
}: NavbarShellProps) {
  return (
    <header
      className={`animate-navbar-enter fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-out ${
        isScrolled
          ? "bg-[#160a04]/90 py-2.5 shadow-[0_10px_32px_rgba(0,0,0,0.48)] backdrop-blur-md"
          : "bg-gradient-to-b from-[#160a04]/70 via-[#160a04]/30 to-transparent py-3.5 md:py-4"
      } ${isMobileMenuOpen ? "max-lg:bg-[#160a04] max-lg:bg-none" : ""}`}
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-4 sm:px-10 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:px-14 xl:px-16">
        <Link
          href={data.logoHref}
          onClick={(event) => onLinkClick?.(event, data.logoHref)}
          className="inline-flex shrink-0 items-center justify-self-start transition-opacity duration-300 hover:opacity-90"
          aria-label={data.logoAlt}
        >
          <Image
            src={data.logo}
            alt={data.logoAlt}
            width={2106}
            height={747}
            priority
            sizes="(max-width: 767px) 136px, 153px"
            className={`w-auto object-contain mix-blend-screen transition-all duration-500 ease-out ${
              isScrolled ? "h-11 md:h-12" : "h-12 md:h-[54px]"
            }`}
          />
        </Link>

        <nav
          aria-label="Primary Navigation"
          className="hidden items-center justify-center gap-7 justify-self-center lg:flex xl:gap-11"
        >
          {data.links.map((link) => {
            const active = isLinkActive(
              link.href,
              pathname,
              activeSectionId,
              link.active
            );

            return (
              <Link
                key={link.name}
                href={link.href}
                onClick={(event) => onLinkClick?.(event, link.href)}
                aria-current={active ? "page" : undefined}
                className={`group relative py-1 font-serif text-[16px] leading-none tracking-[0.02em] transition-colors duration-300 xl:text-[17px] ${
                  active
                    ? "text-[#d4af63]"
                    : "text-[#f3ede4]/95 hover:text-[#d4af63]"
                }`}
              >
                <span>{link.name}</span>
                <span
                  aria-hidden="true"
                  className={`absolute -bottom-1 left-0 right-0 h-[1.5px] origin-center bg-[#d4af63] transition-transform duration-300 ease-out ${
                    active
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center justify-self-end gap-4">
          <Link
            href={data.buttonHref}
            onClick={(event) => onLinkClick?.(event, data.buttonHref)}
            className="hidden items-center justify-center rounded-sm border border-[#d4af63]/75 bg-[#d4af63]/10 px-6 py-2 font-serif text-[15px] leading-none tracking-[0.05em] text-[#f5efe6] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-[#d4af63] hover:bg-[#d4af63] hover:text-[#160a04] hover:shadow-[0_6px_20px_rgba(212,175,99,0.28)] active:translate-y-0 lg:inline-flex"
          >
            {data.button}
          </Link>

          <button
            type="button"
            onClick={onToggleMobileMenu}
            aria-expanded={isMobileMenuOpen}
            aria-label="Toggle navigation menu"
            className="inline-flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-sm border border-[#d4af63]/35 text-[#f3ede4] transition-colors duration-300 hover:border-[#d4af63] hover:text-[#d4af63] lg:hidden"
          >
            <span
              className={`h-[1.5px] w-5 bg-current transition-transform duration-300 ${
                isMobileMenuOpen ? "translate-y-[7.5px] rotate-45" : ""
              }`}
            />
            <span
              className={`h-[1.5px] w-5 bg-current transition-opacity duration-300 ${
                isMobileMenuOpen ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`h-[1.5px] w-5 bg-current transition-transform duration-300 ${
                isMobileMenuOpen ? "-translate-y-[7.5px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </div>

      <div
        className={`overscroll-contain transition-all duration-300 ease-out lg:hidden ${
          isMobileMenuOpen
            ? "visible max-h-[calc(100dvh-5rem)] overflow-y-auto opacity-100"
            : "invisible max-h-0 overflow-hidden opacity-0"
        }`}
      >
        <nav
          aria-label="Mobile Navigation"
          className="mx-4 mt-3 flex flex-col gap-1 border-t border-[#d4af63]/20 py-4 sm:mx-10"
        >
          {data.links.map((link) => {
            const active = isLinkActive(
              link.href,
              pathname,
              activeSectionId,
              link.active
            );

            return (
              <Link
                key={link.name}
                href={link.href}
                onClick={(event) => onLinkClick?.(event, link.href)}
                aria-current={active ? "page" : undefined}
                className={`py-2.5 font-serif text-[17px] tracking-[0.02em] transition-colors duration-300 ${
                  active
                    ? "text-[#d4af63]"
                    : "text-[#f3ede4]/90 hover:text-[#d4af63]"
                }`}
              >
                {link.name}
              </Link>
            );
          })}

          <Link
            href={data.buttonHref}
            onClick={(event) => onLinkClick?.(event, data.buttonHref)}
            className="mt-3 inline-flex items-center justify-center rounded-sm border border-[#d4af63]/75 bg-[#d4af63]/10 px-6 py-2.5 font-serif text-[15px] tracking-[0.05em] text-[#f5efe6] transition-all duration-300 ease-out hover:border-[#d4af63] hover:bg-[#d4af63] hover:text-[#160a04]"
          >
            {data.button}
          </Link>
        </nav>
      </div>
    </header>
  );
}

function NavbarContent({ data = defaultHeaderData }: NavbarProps) {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSectionId, setActiveSectionId] = useState<string | null>(() =>
    extractSectionId(
      data.links.find((link) => link.active)?.href ?? data.links[0]?.href ?? ""
    )
  );
  const lockScrollSpyUntilRef = useRef(0);

  const [menuPathname, setMenuPathname] = useState(pathname);
  if (menuPathname !== pathname) {
    setMenuPathname(pathname);
    setIsMobileMenuOpen(false);
  }

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const handleChange = () => {
      if (desktop.matches) setIsMobileMenuOpen(false);
    };
    desktop.addEventListener("change", handleChange);
    return () => desktop.removeEventListener("change", handleChange);
  }, []);

  useEffect(() => {
    const sectionIds = data.links
      .map((link) => extractSectionId(link.href))
      .filter((id): id is string => Boolean(id));

    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 24);

      if (Date.now() < lockScrollSpyUntilRef.current) {
        return;
      }

      if (pathname === "/" && sectionIds.length > 0) {
        const presentIds = sectionIds.filter((id) =>
          Boolean(document.getElementById(id))
        );
        if (presentIds.length === 0) {
          return;
        }

        const nearBottom =
          window.innerHeight + scrollY >=
          document.documentElement.scrollHeight - 24;

        if (nearBottom) {
          setActiveSectionId(presentIds[presentIds.length - 1]);
          return;
        }

        const marker = scrollY + 140;
        let current = presentIds[0];

        for (const id of presentIds) {
          const element = document.getElementById(id);
          if (element && element.offsetTop <= marker) {
            current = id;
          }
        }

        setActiveSectionId(current);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [data.links, pathname]);

  const handleLinkClick = (
    event: MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    setIsMobileMenuOpen(false);

    const targetId = extractSectionId(href);
    if (!targetId) {
      return;
    }

    const target = document.getElementById(targetId);
    if (!target) {
      return;
    }

    event.preventDefault();
    setActiveSectionId(targetId);

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    lockScrollSpyUntilRef.current =
      Date.now() + (prefersReducedMotion ? 50 : 850);

    const headerOffset = targetId === "home" ? 0 : 72;
    const targetTop = Math.max(
      0,
      target.getBoundingClientRect().top + window.scrollY - headerOffset
    );

    window.scrollTo({
      top: targetTop,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });

    window.history.replaceState(null, "", `#${targetId}`);
  };

  return (
    <NavbarShell
      data={data}
      pathname={pathname}
      activeSectionId={activeSectionId}
      isScrolled={isScrolled}
      isMobileMenuOpen={isMobileMenuOpen}
      onLinkClick={handleLinkClick}
      onToggleMobileMenu={() => setIsMobileMenuOpen((prev) => !prev)}
    />
  );
}

export default function Navbar({ data = defaultHeaderData }: NavbarProps) {
  return (
    <Suspense
      fallback={
        <NavbarShell
          data={data}
          pathname={null}
          activeSectionId={null}
          isScrolled={false}
          isMobileMenuOpen={false}
        />
      }
    >
      <NavbarContent data={data} />
    </Suspense>
  );
}
