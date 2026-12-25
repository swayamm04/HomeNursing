"use client";

import { Baby, Check, ChevronDown, HeartPulse, Sparkles } from "lucide-react";
import { useState } from "react";
import { SITE_DATA } from "@/data/siteData";

const SERVICE_ICONS = {
  "home-nursing": HeartPulse,
  "baby-care": Baby,
  "sponge-bed-bath": Sparkles,
} as const;

export function ServicesAccordion() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <div className="mt-3.5 grid gap-2 sm:mt-7 md:grid-cols-3 md:gap-5">
      {SITE_DATA.services.map((service, index) => {
        const IconComponent =
          SERVICE_ICONS[service.id as keyof typeof SERVICE_ICONS];
        const isOpen = openId === service.id;

        return (
          <article
            key={service.id}
            className="flex flex-col overflow-hidden rounded-xl border border-[#DCE5E1] border-l-4 border-l-[#1B4D3E] bg-white transition-colors hover:border-[#1B4D3E]/50 md:border-l md:border-t-2 md:border-t-[#1B4D3E] sm:rounded-2xl"
          >
            {/* Mobile Interactive Header Button */}
            <button
              type="button"
              suppressHydrationWarning
              onClick={() => setOpenId(isOpen ? null : service.id)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-2.5 px-3.5 py-2.5 text-left md:hidden"
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EAF1EE] text-[#1B4D3E]">
                  <IconComponent className="h-4 w-4" />
                </div>
                <h3 className="font-serif text-sm font-semibold leading-snug text-[#1C2522]">
                  {service.title}
                </h3>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <span className="font-serif text-xs font-semibold text-[#1B4D3E]/60">
                  0{index + 1}
                </span>
                <ChevronDown
                  className={`h-4 w-4 text-[#1B4D3E] transition-transform duration-300 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </div>
            </button>

            {/* Desktop Static Header */}
            <div className="hidden items-center justify-between gap-2.5 bg-[#EAF1EE]/55 px-5 py-3.5 md:flex">
              <div className="flex min-w-0 items-center gap-2.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-[#1B4D3E] shadow-xs">
                  <IconComponent className="h-5 w-5" />
                </div>
                <h3 className="font-serif text-base font-semibold leading-snug text-[#1C2522]">
                  {service.title}
                </h3>
              </div>
              <span className="shrink-0 font-serif text-xs font-semibold text-[#1B4D3E]/60">
                0{index + 1}
              </span>
            </div>

            {/* Smooth Slide-Down Content (Accordion on Mobile, Always Open on Desktop) */}
            <div
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out md:flex-1 md:grid-rows-[1fr] md:opacity-100 ${
                isOpen
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <div className="flex h-full flex-col justify-between border-t border-[#EDF2EF] px-3.5 py-3 md:border-t-0 md:p-5">
                  <p className="text-xs leading-relaxed text-[#4F5D58] md:text-sm">
                    {service.description}
                  </p>
                  <ul className="mt-2.5 space-y-1 border-t border-[#EDF2EF] pt-2.5 text-xs text-[#35423E] md:mt-4 md:space-y-1.5 md:pt-3 md:text-sm">
                    {service.highlights.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <Check className="h-3.5 w-3.5 shrink-0 text-[#1B4D3E] md:h-4 md:w-4" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
