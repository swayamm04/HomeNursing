"use client";

import { Menu, Phone, ShieldCheck, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { SITE_DATA } from "@/data/siteData";

/**
 * Brand logo image for Meena Home Care Nursing Service.
 */
function BrandMark() {
  return (
    <Image
      src="/images/logo.png"
      alt="Meena Home Care Nursing Service logo"
      width={56}
      height={56}
      preload={true}
      className="h-11 w-11 shrink-0 object-contain sm:h-14 sm:w-14"
    />
  );
}

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-[#DCE5E1] bg-white/95 backdrop-blur-sm">
        {/* Top Info Strip */}
        <div className="hidden border-b border-[#E8EFEA] bg-[#1B4D3E] text-white md:block">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-2 text-xs tracking-wide">
            <div className="flex items-center gap-6">
              <span className="inline-flex items-center gap-1.5 text-white/90">
                <ShieldCheck className="h-3.5 w-3.5" />
                Reg. No.: {SITE_DATA.regNo}
              </span>
              <span className="text-white/80">
                Head Office: Channappa Layout, 1st Cross, Shivamogga
              </span>
            </div>
            <a
              href={`tel:+91${SITE_DATA.helpline}`}
              className="inline-flex items-center gap-1.5 font-medium text-white hover:underline"
            >
              <Phone className="h-3.5 w-3.5" />
              24×7 Service Helpline: {SITE_DATA.helpline}
            </a>
          </div>
        </div>

        {/* Main Navigation */}
        <div className="mx-auto flex max-w-6xl items-center justify-between px-3.5 py-2.5 sm:px-6 sm:py-3.5">
          <a
            href="#home"
            className="flex min-w-0 items-center gap-2.5 focus:outline-none sm:gap-3"
            onClick={() => setMobileOpen(false)}
          >
            <BrandMark />
            <div className="min-w-0 leading-tight">
              <span className="block truncate font-serif text-sm font-semibold text-[#1C2522] sm:text-lg">
                {SITE_DATA.name}
              </span>
              <span className="block truncate font-kannada text-[11px] font-medium text-[#1B4D3E] sm:text-xs">
                {SITE_DATA.kannadaName}
              </span>
            </div>
          </a>

          {/* Desktop Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-7 lg:flex"
          >
            {SITE_DATA.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#44524D] transition-colors hover:text-[#1B4D3E]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA & Mobile Menu Toggle */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <a
              href={`tel:+91${SITE_DATA.helpline}`}
              className="hidden items-center gap-2 rounded-lg bg-[#1B4D3E] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#153D31] sm:inline-flex"
            >
              <Phone className="h-4 w-4" />
              <span>{SITE_DATA.helpline}</span>
            </a>

            <button
              type="button"
              suppressHydrationWarning
              onClick={() => setMobileOpen(true)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#DCE5E1] text-[#1C2522] transition-colors hover:bg-[#F1F5F3] lg:hidden"
              aria-label="Open menu"
              aria-expanded={mobileOpen}
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Half-Page Right Slide-Over Drawer (Sibling of header to avoid backdrop-filter fixed containment) */}
      <div
        className={`fixed inset-0 z-50 lg:hidden ${
          mobileOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
        aria-hidden={!mobileOpen}
      >
        {/* Backdrop */}
        <div
          onClick={() => setMobileOpen(false)}
          className={`absolute inset-0 bg-black/40 transition-opacity duration-300 ${
            mobileOpen ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Half-Page Right Drawer */}
        <aside
          aria-label="Mobile Navigation Drawer"
          className={`absolute inset-y-0 right-0 flex w-1/2 min-w-[200px] max-w-[280px] flex-col justify-between border-l border-[#DCE5E1] bg-white p-4 shadow-xl transition-transform duration-300 ease-out ${
            mobileOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div>
            <div className="flex items-center justify-between border-b border-[#E8EFEA] pb-3">
              <span className="font-serif text-sm font-semibold text-[#1C2522]">
                Menu
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#DCE5E1] text-[#1C2522] transition-colors hover:bg-[#F1F5F3]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <nav aria-label="Mobile Navigation" className="mt-3 flex flex-col gap-1">
              {SITE_DATA.navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2 text-xs font-medium text-[#1C2522] transition-colors hover:bg-[#F1F5F3] hover:text-[#1B4D3E] sm:text-sm"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="border-t border-[#E8EFEA] pt-3">
            <p className="mb-2 text-[11px] leading-snug text-[#52605B]">
              Reg. No.: {SITE_DATA.regNo}
              <br />
              24×7 Care • Shivamogga
            </p>
            <a
              href={`tel:+91${SITE_DATA.helpline}`}
              className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#1B4D3E] px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-[#153D31]"
            >
              <Phone className="h-3.5 w-3.5" />
              <span>{SITE_DATA.helpline}</span>
            </a>
          </div>
        </aside>
      </div>
    </>
  );
}
