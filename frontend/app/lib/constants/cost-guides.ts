/**
 * Shared internal-linking data for the 2026 treatment cost guides.
 * Used by the homepage, service/location/blog templates, the FAQ page and the
 * sitewide footer so every cost guide receives consistent internal links.
 */
export const COST_GUIDES = [
  {
    href: "/blog/how-much-do-braces-cost-ghana",
    label: "How much do braces cost in Ghana?",
    short: "Braces cost in Ghana",
  },
  {
    href: "/blog/dental-clinic-price-list-ghana-2026",
    label: "Full dental clinic price list (2026)",
    short: "Full dental price list",
  },
  {
    href: "/blog/how-much-does-teeth-whitening-cost-ghana",
    label: "Teeth whitening cost in Ghana",
    short: "Teeth whitening cost",
  },
  {
    href: "/blog/how-much-do-veneers-cost-ghana",
    label: "Veneers cost in Ghana",
    short: "Veneers cost",
  },
  {
    href: "/blog/tooth-extraction-cost-ghana",
    label: "Tooth extraction cost in Ghana",
    short: "Tooth extraction cost",
  },
  {
    href: "/blog/how-much-do-dental-implants-cost-ghana",
    label: "Dental implant cost in Ghana",
    short: "Dental implant cost",
  },
  {
    href: "/blog/emergency-dentist-accra-what-to-do",
    label: "Emergency dentist in Accra: what to do",
    short: "Emergency dentist in Accra",
  },
] as const;
