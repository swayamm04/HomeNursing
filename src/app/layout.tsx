import "@fontsource/lora/500.css";
import "@fontsource/lora/600.css";
import "@fontsource/lora/700.css";
import "@fontsource/noto-sans-kannada/500.css";
import "@fontsource/noto-sans-kannada/600.css";
import "@fontsource/noto-sans-kannada/700.css";
import "@fontsource/plus-jakarta-sans/400.css";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title:
    "Meena Home Care Nursing Service (R) | 24×7 Home Nursing & Medical Equipment in Shivamogga",
  description:
    "Registered 24×7 Home Care Nursing Service, Baby Care, Elder Sponge & Bed Bath Care, and Medical Equipment Rentals (ICU Cot Bed, Wheelchair, Oxygen Concentrator, Bi-PAP & C-PAP) in Shivamogga. Reg. No.: DRS/SOR/287/.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen bg-[#F7F8F6] font-sans text-[#1C2522] antialiased selection:bg-[#1B4D3E]/15 selection:text-[#1B4D3E]">
        {children}
      </body>
    </html>
  );
}
