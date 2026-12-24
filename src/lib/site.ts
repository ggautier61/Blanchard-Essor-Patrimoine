const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  "https://ggautier61.github.io/Blanchard-Essor-Patrimoine"
).replace(/\/$/, "");

export const site = {
  name: "Blanchard Essor & Patrimoine",
  brandFirstLine: "BLANCHARD",
  brandSecondLine: "Essor & Patrimoine",
  baseline: "Stratégie fiscale et patrimoniale",
  advisor: "Loïc Blanchard",
  role: "Conseiller en Gestion de Patrimoine",
  phone: "06 87 93 46 49",
  phoneHref: "tel:+33687934649",
  email: "contact@blanchard-essor-patrimoine.fr",
  url: siteUrl,
  domain: "www.blanchard-essor-patrimoine.fr",
  area: "Mayenne (53) & alentours",
  appointments: "Rendez-vous à domicile ou en visio",
  offer: "Bilan patrimonial offert et sans engagement",
  description:
    "Blanchard Essor & Patrimoine, conseil en gestion de patrimoine à Mayenne (53) et alentours : optimisation fiscale, constitution et rendement, transmission et retraite. Bilan patrimonial offert et sans engagement.",
  pillars: [
    {
      number: "01",
      title: "Optimisation fiscale",
      description: "Réduire durablement votre imposition.",
    },
    {
      number: "02",
      title: "Constitution & Rendement",
      description: "Épargne, assurance-vie et solutions de financement.",
    },
    {
      number: "03",
      title: "Transmission & Retraite",
      description: "Préparer l'avenir et protéger vos proches.",
    },
  ],
  navigation: [
    { href: "/", label: "Accueil" },
    { href: "/contact", label: "Contact" },
  ],
} as const;
