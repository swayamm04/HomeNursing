import {
  ArrowRight,
  Clock,
  HeartHandshake,
  MapPin,
  Phone,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import Image from "next/image";
import heroHandsImg from "../../public/images/hero-hands.jpg";
import nurseImg from "../../public/images/nurse.png";
import { EquipmentAccordion } from "@/components/EquipmentAccordion";
import { FloatingActions } from "@/components/FloatingActions";
import { Navbar } from "@/components/Navbar";
import { Reveal } from "@/components/Reveal";
import { ServicesAccordion } from "@/components/ServicesAccordion";
import { getWhatsAppUrl, SITE_DATA } from "@/data/siteData";

const TRUST_PILLARS = [
  {
    icon: Stethoscope,
    title: "M.Sc Nursing Led",
    description: "Guided by qualified nursing supervision.",
  },
  {
    icon: Clock,
    title: "24×7 Support",
    description: "Day & night care on 7899532029.",
  },
  {
    icon: ShieldCheck,
    title: "Registered Service",
    description: "Reg. No.: DRS/SOR/287/.",
  },
  {
    icon: HeartHandshake,
    title: "Care + Equipment",
    description: "Staff and medical rentals in one place.",
  },
];

export default function Home() {
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    "Metro Hospital, Channappa Layout, 1st Cross, Shivamogga"
  )}`;

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip">
      <Navbar />

      <main className="min-w-0 flex-1">
        {/* 1. HERO SECTION */}
        <section
          id="home"
          className="relative flex min-h-[230px] items-center overflow-hidden border-b border-[#DCE5E1] bg-[#14201C] py-5 sm:min-h-[540px] sm:py-18 lg:min-h-[600px] lg:py-24"
        >
          {/* Full-Bleed Black & White Background Image */}
          <Image
            src={heroHandsImg}
            alt="Caregiver gently holding an elderly patient's hand"
            fill
            preload={true}
            sizes="100vw"
            className="object-cover object-right-bottom grayscale"
          />

          {/* Calm Scrim & Corner Shadow Vignette for Text Legibility */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0E1915]/88 via-[#0E1915]/55 to-[#0E1915]/15"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 100% 100%, rgba(10, 19, 16, 0.98) 0%, rgba(10, 19, 16, 0.85) 8%, rgba(10, 19, 16, 0.35) 18%, transparent 28%), radial-gradient(ellipse at 60% 45%, transparent 48%, rgba(10, 19, 16, 0.72) 100%)",
            }}
          />

          <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6">
            <div className="max-w-[74%] sm:max-w-xl">
              <Reveal>
                <div className="inline-flex items-center gap-1 rounded-full border border-white/25 bg-white/10 px-2 py-0.5 text-[10px] font-medium text-white backdrop-blur-xs sm:gap-1.5 sm:px-3 sm:py-1 sm:text-xs">
                  <ShieldCheck className="h-2.5 w-2.5 sm:h-3.5 sm:w-3.5" />
                  <span>Reg. No.: {SITE_DATA.regNo}</span>
                </div>

                <h1 className="mt-2 font-serif text-[19px] font-semibold leading-tight tracking-tight text-white sm:mt-4 sm:text-4xl sm:leading-tight lg:text-[2.75rem]">
                  24×7 Home Care Nursing in Shivamogga
                </h1>

                <p className="mt-1.5 text-[11px] leading-snug text-white/85 sm:mt-3 sm:text-lg sm:leading-relaxed">
                  Nursing care, baby &amp; elder care, and medical equipment on
                  rent at your doorstep.
                </p>

                <div className="mt-3 flex flex-wrap items-center gap-2 sm:mt-7 sm:gap-3">
                  <a
                    href={`tel:+91${SITE_DATA.helpline}`}
                    className="inline-flex items-center justify-center gap-1.5 rounded-md bg-white px-3 py-1.5 text-[11px] font-semibold text-[#153D31] transition-colors hover:bg-[#EAF1EE] sm:gap-2 sm:rounded-lg sm:px-6 sm:py-3.5 sm:text-sm"
                  >
                    <Phone className="h-3 w-3 sm:h-4 sm:w-4" />
                    <span>Call {SITE_DATA.helpline}</span>
                  </a>

                  <a
                    href="#services"
                    className="inline-flex items-center justify-center gap-1.5 rounded-md border border-white/45 bg-transparent px-3 py-1.5 text-[11px] font-medium text-white transition-colors hover:border-white hover:bg-white/10 sm:gap-2 sm:rounded-lg sm:px-6 sm:py-3.5 sm:text-sm"
                  >
                    <span>Our Services</span>
                    <ArrowRight className="h-3 w-3 sm:h-4 sm:w-4" />
                  </a>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* 2. ABOUT US SECTION */}
        <section id="about" className="bg-white py-6 sm:py-12 lg:py-16">
          <div className="mx-auto grid max-w-6xl grid-cols-12 items-center gap-x-3 gap-y-3 px-4 sm:gap-x-8 sm:gap-y-5 sm:px-6 lg:gap-x-12 lg:gap-y-5">
            <div className="col-span-5 lg:row-span-2">
              <Reveal>
                <div className="mx-auto flex max-w-[145px] items-center justify-center sm:max-w-sm lg:max-w-none">
                  <Image
                    src={nurseImg}
                    alt="Nurse caring for an elderly patient in bed"
                    sizes="(max-width: 640px) 40vw, (max-width: 1024px) 42vw, 42vw"
                    className="h-auto w-full object-contain"
                  />
                </div>
              </Reveal>
            </div>

            <div className="col-span-7">
              <Reveal delayMs={80}>
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#1B4D3E] sm:text-xs">
                  About Us
                </p>
                <h2 className="mt-1 font-serif text-base font-semibold leading-snug text-[#1C2522] sm:mt-1.5 sm:text-3xl">
                  Trusted Nursing &amp; Elder Care at Home
                </h2>
                <p className="mt-1 text-[11px] leading-snug text-[#4F5D58] sm:mt-3 sm:text-base sm:leading-relaxed">
                  <strong>{SITE_DATA.name}</strong> (Reg. No.:{" "}
                  <span className="font-medium text-[#1C2522]">
                    {SITE_DATA.regNo}
                  </span>
                  ) delivers reliable home nursing, baby care, elder hygiene
                  support, and medical equipment rentals across Shivamogga.
                </p>
              </Reveal>
            </div>

            {/* Care Leadership Cards */}
            <div className="col-span-12 lg:col-span-7">
              <Reveal delayMs={120}>
                <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#52605B] sm:mb-2 sm:text-xs">
                  Care Leadership &amp; Direct Contacts
                </p>
                <div className="grid grid-cols-2 gap-2 sm:gap-3.5">
                  {SITE_DATA.leaders.map((leader) => (
                    <div
                      key={leader.phone}
                      className="flex flex-col justify-between rounded-xl border border-[#DCE5E1] bg-[#F7F8F6] p-2.5 transition-colors hover:border-[#1B4D3E]/40 sm:p-3.5"
                    >
                      <div>
                        <h3 className="font-serif text-sm font-semibold leading-tight text-[#1C2522] sm:text-base">
                          {leader.name}
                        </h3>
                        <p className="mt-0.5 text-[10px] leading-tight font-medium text-[#52605B] sm:text-xs">
                          {leader.role}
                          {leader.credential ? ` • ${leader.credential}` : ""}
                        </p>
                      </div>
                      <a
                        href={`tel:+91${leader.phone}`}
                        className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-[#1B4D3E] hover:underline sm:mt-2 sm:gap-1.5 sm:text-sm"
                      >
                        <Phone className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                        {leader.phone}
                      </a>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* 3. SERVICES SECTION */}
        <section
          id="services"
          className="border-y border-[#E2EAE6] bg-[#F7F8F6] py-6 sm:py-12 lg:py-16"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Reveal>
              <div className="mx-auto max-w-2xl text-center">
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#1B4D3E] sm:text-xs">
                  Our Services
                </p>
                <h2 className="mt-0.5 font-serif text-lg font-semibold text-[#1C2522] sm:mt-1.5 sm:text-3xl">
                  Home Nursing, Baby &amp; Elder Care
                </h2>
                <p className="mt-0.5 hidden text-xs text-[#4F5D58] sm:mt-1.5 md:block md:text-base">
                  Reliable daily medical and personal care tailored to your family.
                </p>
              </div>
            </Reveal>

            <Reveal delayMs={60}>
              <ServicesAccordion />
            </Reveal>
          </div>
        </section>

        {/* 4. MEDICAL EQUIPMENT FOR RENT SECTION */}
        <section id="equipment" className="bg-white py-6 sm:py-12 lg:py-16">
          <div className="mx-auto grid max-w-6xl grid-cols-12 items-center gap-x-4 gap-y-3 px-4 sm:gap-y-5 sm:px-6 lg:gap-x-12 lg:gap-y-4">
            {/* 1. Heading (First on Mobile & Top-Left on Desktop) */}
            <div className="col-span-12 min-w-0 lg:col-span-7 lg:col-start-1 lg:row-start-1 lg:self-end">
              <Reveal>
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#1B4D3E] sm:text-xs">
                  Medical Equipments for Rent
                </p>
                <h2 className="mt-0.5 font-serif text-lg font-semibold text-[#1C2522] sm:mt-1.5 sm:text-3xl">
                  Medical Equipment Delivered Home
                </h2>
              </Reveal>
            </div>

            {/* 2. Visual Photo Banner (Second on Mobile, Right Column on Desktop) */}
            <div className="col-span-12 min-w-0 lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1">
              <Reveal delayMs={80}>
                <div className="relative overflow-hidden rounded-xl border border-[#DCE5E1] bg-[#14201C] sm:rounded-2xl">
                  <div className="relative aspect-[16/9] w-full sm:aspect-[4/3]">
                    <Image
                      src="/images/equipment-care.jpg"
                      alt="Clean home recovery setup with ICU cot bed, oxygen concentrator, and wheelchair"
                      fill
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#0E1915]/80 via-[#0E1915]/15 to-transparent"
                    />
                    <div className="absolute right-3 bottom-2.5 left-3 flex items-center justify-between text-white sm:right-4 sm:bottom-3.5 sm:left-4">
                      <span className="text-[11px] font-medium sm:text-xs">
                        Sanitized Home Setup • Shivamogga
                      </span>
                      <span className="rounded-md bg-white/20 px-2 py-0.5 text-[10px] font-semibold backdrop-blur-xs">
                        On Rent
                      </span>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* 3. Accordion Items & CTAs */}
            <div className="col-span-12 min-w-0 lg:col-span-7 lg:col-start-1 lg:row-start-2 lg:self-start">
              <Reveal>
                <EquipmentAccordion />

                <div className="mt-3.5 flex flex-wrap items-center gap-3 sm:mt-5 sm:gap-4">
                  <a
                    href={getWhatsAppUrl(
                      "Hello Meena Home Care Nursing Service, I would like to check availability and rental charges for medical equipment."
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#1B4D3E] px-3.5 py-2 text-[11px] font-medium text-white transition-colors hover:bg-[#153D31] sm:gap-2 sm:px-5 sm:py-2.5 sm:text-sm"
                  >
                    <span>Check Equipment Availability</span>
                    <ArrowRight className="h-3 w-3 sm:h-4 sm:w-4" />
                  </a>
                  <a
                    href={`tel:+91${SITE_DATA.helpline}`}
                    className="text-[11px] font-semibold text-[#1B4D3E] hover:underline sm:text-sm"
                  >
                    Or Call {SITE_DATA.helpline}
                  </a>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* 5. WHY CHOOSE US STRIP */}
        <section className="bg-[#1B4D3E] py-6 text-white sm:py-10 lg:py-12">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Reveal>
              <div className="grid grid-cols-2 gap-2.5 sm:gap-5 lg:grid-cols-4">
                {TRUST_PILLARS.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <div
                      key={pillar.title}
                      className="rounded-xl border border-white/15 bg-white/10 p-3 sm:p-4"
                    >
                      <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/15 text-white sm:h-9 sm:w-9">
                        <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                      </div>
                      <h3 className="mt-2 font-serif text-xs font-semibold text-white sm:mt-3 sm:text-base">
                        {pillar.title}
                      </h3>
                      <p className="mt-0.5 text-[11px] leading-snug text-white/80 sm:mt-1 sm:text-sm">
                        {pillar.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </Reveal>
          </div>
        </section>

        {/* 6. CONTACT & HEAD OFFICE SECTION */}
        <section id="contact" className="bg-[#F7F8F6] py-6 sm:py-12 lg:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Reveal>
              <div className="mx-auto max-w-2xl text-center">
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#1B4D3E] sm:text-xs">
                  Contact Us
                </p>
                <h2 className="mt-0.5 font-serif text-lg font-semibold text-[#1C2522] sm:mt-1.5 sm:text-3xl">
                  Reach Our Care Team Anytime
                </h2>
                <p className="mt-0.5 text-[11px] text-[#4F5D58] sm:mt-1.5 sm:text-base">
                  Call our 24×7 helpline or visit our Shivamogga head office.
                </p>
              </div>

              <div className="mt-4 grid items-stretch gap-3 sm:mt-7 sm:gap-5 lg:grid-cols-12">
                {/* 24/7 Helpline Featured Card */}
                <div className="flex min-w-0 flex-col justify-between rounded-xl bg-[#1B4D3E] p-4 text-white sm:rounded-2xl sm:p-7 lg:col-span-5">
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-2.5 py-0.5 text-[10px] font-medium tracking-wide text-white sm:px-3 sm:py-1 sm:text-xs">
                      <Clock className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                      24×7 Service Helpline
                    </span>
                    <h3 className="mt-2.5 font-serif text-lg font-semibold leading-snug sm:mt-3.5 sm:text-2xl">
                      Immediate Home Nursing &amp; Equipment Support
                    </h3>
                    <p className="mt-1 text-xs text-white/80 sm:mt-1.5 sm:text-sm">
                      Speak directly with our Shivamogga care desk day or night.
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-2.5 border-t border-white/15 pt-3.5 sm:mt-6 sm:gap-3 sm:pt-5">
                    <a
                      href={`tel:+91${SITE_DATA.helpline}`}
                      className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-xs font-semibold text-[#153D31] transition-colors hover:bg-[#EAF1EE] sm:px-5 sm:py-2.5 sm:text-sm"
                    >
                      <Phone className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                      <span>Call {SITE_DATA.helpline}</span>
                    </a>
                    <a
                      href={getWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/35 px-4 py-2 text-xs font-medium text-white transition-colors hover:border-white hover:bg-white/10 sm:px-5 sm:py-2.5 sm:text-sm"
                    >
                      <span>WhatsApp Us</span>
                      <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                    </a>
                  </div>
                </div>

                {/* Head Office Address & Live Map Card */}
                <div className="flex min-w-0 flex-col justify-between rounded-xl border border-[#DCE5E1] bg-white p-4 sm:rounded-2xl sm:p-6 lg:col-span-7">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EAF1EE] text-[#1B4D3E] sm:h-10 sm:w-10">
                          <MapPin className="h-4 w-4 sm:h-5 sm:w-5" />
                        </div>
                        <div>
                          <p className="text-[10px] font-semibold uppercase tracking-wider text-[#1B4D3E] sm:text-xs">
                            Head Office • Shivamogga
                          </p>
                          <p className="text-xs font-medium text-[#1C2522] sm:text-sm">
                            {SITE_DATA.address}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-3 overflow-hidden rounded-lg border border-[#DCE5E1] bg-[#F7F8F6] sm:mt-4 sm:rounded-xl">
                      <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d336.8903437197767!2d75.57375502888239!3d13.94060981801317!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bbba900016b0775%3A0x23f784977b729eb6!2sChannappa%20Layout%20First%20cross!5e1!3m2!1sen!2sin!4v1798183017185!5m2!1sen!2sin"
                        title="Meena Home Care Nursing Service Head Office Map"
                        className="h-40 w-full border-0 sm:h-52"
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="strict-origin-when-cross-origin"
                      />
                    </div>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#EDF2EF] pt-2.5 sm:mt-4 sm:pt-3.5">
                    <span className="text-[11px] font-medium text-[#52605B] sm:text-xs">
                      Reg. No.: {SITE_DATA.regNo}
                    </span>
                    <a
                      href={mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#1B4D3E] hover:underline sm:text-sm"
                    >
                      <span>Open in Google Maps</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-[#153D31] text-white">
        <div className="mx-auto grid max-w-6xl gap-5 px-4 py-6 sm:gap-8 sm:px-6 sm:py-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5 sm:gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white p-1 sm:h-11 sm:w-11">
                <Image
                  src="/images/logo.png"
                  alt="Meena Home Care Nursing Service logo"
                  width={40}
                  height={40}
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <h3 className="font-serif text-base font-semibold leading-tight sm:text-lg">
                  {SITE_DATA.name}
                </h3>
                <p className="mt-0.5 font-kannada text-xs text-white/85 sm:text-sm">
                  {SITE_DATA.kannadaName}
                </p>
              </div>
            </div>
            <p className="mt-2.5 text-xs text-white/75 sm:mt-3">
              Reg. No.: {SITE_DATA.regNo}
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-white/80 sm:mt-2 sm:text-sm">
              Compassionate 24×7 home nursing, baby care, elderly bed-bath care,
              and medical equipment rentals in Shivamogga.
            </p>
          </div>

          <div>
            <h4 className="text-[11px] font-semibold uppercase tracking-wider text-white/70 sm:text-xs">
              Quick Navigation
            </h4>
            <ul className="mt-2.5 grid grid-cols-2 gap-1.5 text-xs sm:mt-3 sm:grid-cols-1 sm:space-y-2 sm:text-sm">
              {SITE_DATA.navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/85 transition-colors hover:text-white hover:underline"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] font-semibold uppercase tracking-wider text-white/70 sm:text-xs">
              Head Office &amp; Helplines
            </h4>
            <p className="mt-2.5 text-xs leading-relaxed text-white/85 sm:mt-3 sm:text-sm">
              {SITE_DATA.address}
            </p>
            <div className="mt-2.5 space-y-1 text-xs sm:mt-3 sm:text-sm">
              <p>
                24×7 Helpline:{" "}
                <a
                  href={`tel:+91${SITE_DATA.helpline}`}
                  className="font-semibold text-white hover:underline"
                >
                  {SITE_DATA.helpline}
                </a>
              </p>
              <p className="text-white/80">
                Deepika. V:{" "}
                <a href="tel:+918971726545" className="hover:underline">
                  8971726545
                </a>
              </p>
              <p className="text-white/80">
                Mohan Kumar. E (M.Sc Nursing):{" "}
                <a href="tel:+919945167497" className="hover:underline">
                  9945167497
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-white/15 py-3.5 sm:py-4">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-1.5 px-4 text-[11px] text-white/70 sm:flex-row sm:gap-2 sm:px-6 sm:text-xs">
            <span>© {SITE_DATA.name}. All rights reserved.</span>
            <span>Serving Shivamogga 24×7</span>
          </div>
        </div>
      </footer>

      <FloatingActions />
    </div>
  );
}
