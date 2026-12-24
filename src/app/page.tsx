import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: `${site.url}/` },
};

const commitments = [
  {
    title: "À votre écoute",
    description:
      "Une stratégie construite autour de votre situation familiale, professionnelle et de vos objectifs.",
  },
  {
    title: "À votre rythme",
    description:
      "Rendez-vous à domicile ou en visio, en Mayenne (53) et dans les alentours.",
  },
  {
    title: "Sans engagement",
    description:
      "Un premier bilan patrimonial offert pour faire le point en toute sérénité.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy text-cream">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full border border-gold/15"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-40 right-1/3 h-96 w-96 rounded-full border border-gold/10"
        />
        <div className="relative mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-16 lg:px-8 lg:py-28">
          <div>
            <p className="flex items-center gap-4 font-heading text-xs font-medium uppercase tracking-[0.24em] text-gold">
              <span aria-hidden="true" className="h-px w-10 bg-gold" />
              {site.baseline}
            </p>
            <h1 className="mt-7 font-heading text-4xl font-semibold leading-[1.15] tracking-tight sm:text-5xl lg:text-[3.35rem]">
              Faire grandir, protéger et transmettre votre patrimoine
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-cream/85 sm:text-lg">
              {site.advisor}, {site.role.toLowerCase()}, vous accompagne avec une
              vision claire et indépendante pour optimiser votre fiscalité, développer
              votre épargne et préparer l&apos;avenir de vos proches.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-sm bg-gold px-7 py-3.5 font-heading text-xs font-semibold uppercase tracking-[0.14em] text-navy transition-colors hover:bg-cream"
              >
                Demander mon bilan patrimonial
              </Link>
              <a
                href={site.phoneHref}
                className="inline-flex items-center justify-center rounded-sm border border-gold/70 px-7 py-3.5 font-heading text-xs font-semibold uppercase tracking-[0.14em] text-cream transition-colors hover:border-gold hover:bg-gold/10"
              >
                {site.phone}
              </a>
            </div>
          </div>

          <aside className="rounded-sm border border-gold/35 bg-navy-deep/70 p-8 sm:p-10">
            <p className="font-heading text-xs uppercase tracking-[0.22em] text-gold">
              {site.offer}
            </p>
            <div className="mt-6 border-t border-gold/25 pt-6">
              <p className="font-heading text-2xl font-semibold tracking-wide">
                {site.advisor}
              </p>
              <p className="mt-1 text-sm text-cream/80">{site.role}</p>
            </div>
            <ul className="mt-6 space-y-3 border-t border-gold/25 pt-6 text-sm text-cream/85">
              <li className="flex items-start gap-3">
                <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 bg-gold" />
                {site.area}
              </li>
              <li className="flex items-start gap-3">
                <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 bg-gold" />
                {site.appointments}
              </li>
              <li className="flex items-start gap-3">
                <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 bg-gold" />
                Bilan patrimonial offert et sans engagement
              </li>
            </ul>
          </aside>
        </div>
      </section>

      <section className="bg-cream py-20 sm:py-24" aria-labelledby="piliers-titre">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-heading text-xs font-semibold uppercase tracking-[0.22em] text-gold-dark">
              Vos 3 piliers d&apos;accompagnement
            </p>
            <h2
              id="piliers-titre"
              className="mt-4 font-heading text-3xl font-semibold leading-tight text-navy sm:text-4xl"
            >
              Une stratégie patrimoniale complète et cohérente
            </h2>
            <p className="mt-4 text-base leading-relaxed text-navy/75">
              Chaque pilier répond à une étape clé de la construction et de la
              préservation de votre patrimoine.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {site.pillars.map((pillar) => (
              <article
                key={pillar.number}
                className="flex flex-col rounded-sm border border-gold/35 bg-white/60 p-8 transition-colors hover:border-gold-dark/50"
              >
                <span className="font-heading text-4xl font-light text-gold-dark">
                  {pillar.number}
                </span>
                <div className="mt-5 h-px w-12 bg-gold" aria-hidden="true" />
                <h3 className="mt-5 font-heading text-xl font-semibold text-navy">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-navy/75">
                  {pillar.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cream-dark/60 py-20 sm:py-24" aria-labelledby="approche-titre">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="font-heading text-xs font-semibold uppercase tracking-[0.22em] text-gold-dark">
            Notre approche
          </p>
          <h2
            id="approche-titre"
            className="mt-4 font-heading text-3xl font-semibold text-navy sm:text-4xl"
          >
            Un accompagnement à votre rythme
          </h2>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {commitments.map((item) => (
              <div key={item.title} className="border-l-2 border-gold pl-6">
                <h3 className="font-heading text-lg font-semibold text-navy">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-navy/75">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy text-cream" aria-labelledby="cta-titre">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-4 py-16 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div>
            <p className="font-heading text-xs uppercase tracking-[0.22em] text-gold">
              Premier rendez-vous
            </p>
            <h2
              id="cta-titre"
              className="mt-3 font-heading text-2xl font-semibold sm:text-3xl"
            >
              {site.offer}
            </h2>
            <p className="mt-3 text-sm text-cream/80">
              {site.area} · {site.appointments.toLowerCase()}
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-sm bg-gold px-7 py-3.5 font-heading text-xs font-semibold uppercase tracking-[0.14em] text-navy transition-colors hover:bg-cream"
            >
              Nous contacter
            </Link>
            <a
              href={site.phoneHref}
              className="inline-flex items-center justify-center rounded-sm border border-gold/70 px-7 py-3.5 font-heading text-xs font-semibold uppercase tracking-[0.14em] text-cream transition-colors hover:bg-gold/10"
            >
              {site.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
