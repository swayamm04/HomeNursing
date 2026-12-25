"use client";

import { Phone } from "lucide-react";
import { getWhatsAppUrl, SITE_DATA } from "@/data/siteData";

/**
 * Floating quick-contact buttons:
 * - Mobile (< md): Phone call button + WhatsApp button
 * - Desktop (>= md): WhatsApp button only
 */
export function FloatingActions() {
  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-2.5 sm:right-5 sm:bottom-5 sm:gap-3">
      {/* Phone Logo — Visible on Mobile Only */}
      <a
        href={`tel:+91${SITE_DATA.helpline}`}
        aria-label={`Call ${SITE_DATA.helpline}`}
        title={`Call ${SITE_DATA.helpline}`}
        className="flex h-11 w-11 items-center justify-center rounded-full border border-[#153D31]/20 bg-[#1B4D3E] text-white shadow-md transition-transform duration-200 hover:scale-105 hover:bg-[#153D31] md:hidden"
      >
        <Phone className="h-5 w-5" />
      </a>

      {/* WhatsApp Logo — Visible on Mobile & Desktop */}
      <a
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp"
        className="flex h-11 w-11 items-center justify-center rounded-full border border-[#167A3D]/20 bg-[#1F9D55] text-white shadow-md transition-transform duration-200 hover:scale-105 hover:bg-[#188045] sm:h-13 sm:w-13"
      >
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className="h-5 w-5 sm:h-6 sm:w-6"
          aria-hidden="true"
        >
          <path d="M12.03 2a9.95 9.95 0 0 0-8.46 15.22L2.4 21.6l4.52-1.15A9.96 9.96 0 1 0 12.03 2Zm5.8 14.08c-.25.7-1.43 1.33-1.99 1.41-.51.08-1.15.11-1.86-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.29-5.06-4.49-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.59-.37.79-.37h.57c.18 0 .43-.07.67.51.25.6.84 2.07.91 2.22.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.31.4-.45.53-.15.15-.3.31-.13.61.18.3.78 1.29 1.68 2.09 1.15 1.03 2.13 1.35 2.43 1.5.3.15.48.13.65-.07.18-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.74.82 2.04.97.3.15.5.22.57.35.08.13.08.73-.17 1.43Z" />
        </svg>
      </a>
    </div>
  );
}
