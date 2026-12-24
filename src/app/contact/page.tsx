import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contactez ${site.advisor}, ${site.role.toLowerCase()} à ${site.area}. ${site.offer}. Téléphone : ${site.phone}.`,
  alternates: { canonical: `${site.url}/contact/` },
};

const contactDetails = [
  {
    label: "Conseiller",
    value: site.advisor,
    detail: site.role,
  },
  {
    label: "Téléphone",
    value: site.phone,
    href: site.phoneHref,
  },
  {
    label: "Adresse e-mail",
    value: site.email,
    href: `mailto:${site.email}`,
  },
  {
    label: "Zone d'intervention",
    value: site.area,
    detail: site.appointments,
  },
];

export default function ContactPage() {
  return (
    <>
      <section className="bg-navy text-cream">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <p className="flex items-center gap-4 font-heading text-xs font-medium uppercase tracking-[0.24em] text-gold">
            <span aria-hidden="true" className="h-px w-10 bg-gold" />
            Contact
          </p>
          <h1 className="mt-6 font-heading text-4xl font-semibold leading-tight sm:text-5xl">
            Parlons de votre patrimoine
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-cream/85 sm:text-lg">
            {site.offer}. Prenez contact avec {site.advisor} pour échanger sur votre
            situation et vos objectifs.
          </p>
        </div>
      </section>

      <section className="bg-cream py-16 sm:py-20" aria-label="Coordonnées et formulaire">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14 lg:px-8">
          <div>
            <h2 className="font-heading text-2xl font-semibold text-navy">
              Vos coordonnées
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-navy/75">
              Un premier échange permet de faire le point sur vos besoins, sans
              engagement et en toute confidentialité.
            </p>

            <ul className="mt-8 space-y-5">
              {contactDetails.map((item) => (
                <li
                  key={item.label}
                  className="rounded-sm border-l-2 border-gold bg-white/60 px-5 py-4"
                >
                  <p className="font-heading text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-dark">
                    {item.label}
                  </p>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="mt-1.5 block break-all font-heading text-base font-semibold text-navy transition-colors hover:text-gold-dark"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="mt-1.5 font-heading text-base font-semibold text-navy">
                      {item.value}
                    </p>
                  )}
                  {item.detail && (
                    <p className="mt-1 text-xs text-navy/65">{item.detail}</p>
                  )}
                </li>
              ))}
            </ul>

            <div className="mt-8 rounded-sm bg-navy p-6 text-cream">
              <p className="font-heading text-xs uppercase tracking-[0.2em] text-gold">
                Bilan patrimonial
              </p>
              <p className="mt-3 font-heading text-lg font-semibold">
                {site.offer}
              </p>
              <a
                href={site.phoneHref}
                className="mt-4 inline-block font-heading text-sm font-semibold text-gold underline underline-offset-4 hover:text-cream"
              >
                {site.phone}
              </a>
            </div>
          </div>

          <ContactForm />
        </div>
      </section>
    </>
  );
}
