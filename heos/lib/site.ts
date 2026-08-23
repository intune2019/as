export const site = {
  name: "H.E.O.S",
  fullName: "Healthcare Operating System",
  description:
    "H.E.O.S — the Healthcare Operating System unifying clinical, financial, and patient experience into one intelligent, autonomous platform.",
  cta: { label: "Request a demo", href: "/contact" },
};

export const nav: { name: string; href: string }[] = [
  { name: "Platform", href: "/platform" },
  { name: "Solutions", href: "/solutions" },
  { name: "Pricing", href: "/pricing" },
  { name: "Company", href: "/company" },
  { name: "Contact", href: "/contact" },
];

export const footerNav: { heading: string; links: { name: string; href: string }[] }[] = [
  {
    heading: "Platform",
    links: [
      { name: "Overview", href: "/platform" },
      { name: "Solutions", href: "/solutions" },
      { name: "Pricing", href: "/pricing" },
    ],
  },
  {
    heading: "Company",
    links: [
      { name: "About", href: "/company" },
      { name: "Contact", href: "/contact" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { name: "Privacy", href: "/company" },
      { name: "Security", href: "/platform" },
      { name: "HIPAA", href: "/platform" },
    ],
  },
];
