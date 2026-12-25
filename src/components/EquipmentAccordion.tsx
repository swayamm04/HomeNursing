"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { SITE_DATA } from "@/data/siteData";

export function EquipmentAccordion() {
  const [openNumber, setOpenNumber] = useState<string | null>(null);

  return (
    <div className="mt-3 space-y-2 lg:mt-5 lg:space-y-3">
      {SITE_DATA.equipment.map((item) => {
        const isOpen = openNumber === item.number;

        return (
          <div
            key={item.number}
            className="overflow-hidden rounded-xl border border-[#DCE5E1] bg-[#F7F8F6] transition-colors hover:border-[#1B4D3E]/40"
          >
            {/* Mobile Interactive Row */}
            <button
              type="button"
              suppressHydrationWarning
              onClick={() => setOpenNumber(isOpen ? null : item.number)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-2.5 px-3 py-2.5 text-left lg:hidden"
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#1B4D3E] text-[10px] font-semibold text-white">
                  {item.number}
                </span>
                <h3 className="font-serif text-sm font-semibold text-[#1C2522]">
                  {item.title}
                </h3>
              </div>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-[#1B4D3E] transition-transform duration-300 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* Desktop Static Row + Slide-Down Content */}
            <div className="hidden items-start gap-3.5 p-4 lg:flex">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#1B4D3E] text-xs font-semibold text-white">
                {item.number}
              </span>
              <div>
                <h3 className="font-serif text-base font-semibold text-[#1C2522]">
                  {item.title}
                </h3>
                <p className="mt-0.5 text-sm leading-snug text-[#4F5D58]">
                  {item.description}
                </p>
              </div>
            </div>

            {/* Mobile Smooth Slide-Down Description */}
            <div
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out lg:hidden ${
                isOpen
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="border-t border-[#E4ECE8] px-3 py-2.5 text-xs leading-relaxed text-[#4F5D58]">
                  {item.description}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
