export const SITE_DATA = {
  name: "Meena Home Care Nursing Service (R)",
  shortName: "Meena Home Care",
  kannadaName: "ಮೀನಾ ಹೋಮ್ ಕೇರ್ ನರ್ಸಿಂಗ್ ಸರ್ವಿಸ್ (ರಿ)",
  regNo: "DRS/SOR/287/",
  helpline: "7899532029",
  helplineFormatted: "+91 78995 32029",
  whatsappNumber: "917899532029",
  address:
    "Opp. Metro Hospital, Behind More Supermarket, Channappa Layout, 1st Cross, Shivamogga.",
  city: "Shivamogga, Karnataka",
  leaders: [
    {
      name: "Deepika. V",
      role: "Care Coordinator",
      phone: "8971726545",
      phoneFormatted: "+91 89717 26545",
    },
    {
      name: "Mohan Kumar. E",
      credential: "M.Sc Nursing",
      role: "Nursing Director",
      phone: "9945167497",
      phoneFormatted: "+91 99451 67497",
    },
  ],
  services: [
    {
      id: "home-nursing",
      title: "24×7 Home Care Nursing",
      description:
        "Round-the-clock trained nurses for vitals monitoring, medication, and post-hospital recovery at home.",
      highlights: [
        "Day & night nursing shifts",
        "Vitals & medication support",
      ],
    },
    {
      id: "baby-care",
      title: "Newborn & Baby Care",
      description:
        "Gentle home care for newborns and infants with supportive assistance for new mothers.",
      highlights: [
        "Newborn hygiene & feeding care",
        "Experienced care attendants",
      ],
    },
    {
      id: "sponge-bed-bath",
      title: "Sponge Bath & Bed Bath",
      description:
        "Dignified, hygienic sponge baths and bed baths for elderly and bedridden patients at home.",
      highlights: [
        "Gentle elder personal care",
        "Safe patient handling",
      ],
    },
  ],
  equipment: [
    {
      number: "01",
      title: "ICU Cot Bed and Wheel Chair",
      description:
        "Adjustable ICU cot beds for home recovery and sturdy wheelchairs for safe daily mobility.",
    },
    {
      number: "02",
      title: "Oxygen Concentrator",
      description:
        "Continuous-flow oxygen concentrators delivered and set up at home.",
    },
    {
      number: "03",
      title: "Bi-PAP and C-PAP Machines",
      description:
        "Hospital-grade Bi-PAP and C-PAP machines available on flexible home rental.",
    },
  ],
  navLinks: [
    { label: "Home", href: "#home" },
    { label: "About Us", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Equipment", href: "#equipment" },
    { label: "Contact", href: "#contact" },
  ],
};

export function getWhatsAppUrl(customMessage?: string) {
  const message =
    customMessage ||
    "Hello Meena Home Care Nursing Service, I would like to enquire about your home nursing / medical equipment rental services.";
  return `https://wa.me/${SITE_DATA.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
