import Link from "next/link";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-navy-deep text-cream border-t border-gold/30">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <p className="font-heading text-lg font-bold tracking-[0.22em]">
              {site.brandFirstLine}
            </p>
            <p className="mt-1 font-heading text-xs font-light tracking-[0.16em] text-gold">
              {site.brandSecondLine}
            </p>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-cream/80">
              {site.baseline}. Accompagnement sur mesure pour faire grandir, protéger et
              transmettre votre patrimoine.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Navigation
            </h2>
            <ul className="mt-5 space-y-3 text-sm">
              {site.navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-cream/85 transition-colors hover:text-gold"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm leading-relaxed text-cream/80">{site.offer}</p>
          </div>

          <div>
            <h2 className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Contact
            </h2>
            <ul className="mt-5 space-y-3 text-sm text-cream/85">
              <li>
                <span className="font-medium text-cream">{site.advisor}</span>
                <br />
                {site.role}
              </li>
              <li>
                <a
                  href={site.phoneHref}
                  className="transition-colors hover:text-gold"
                >
                  {site.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="break-all transition-colors hover:text-gold"
                >
                  {site.email}
                </a>
              </li>
              <li>{site.area}</li>
              <li>{site.appointments}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-gold/20 pt-6 text-xs text-cream/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. Tous droits réservés.
          </p>
          <a href="#contenu" className="transition-colors hover:text-gold">
            Retour en haut de page
          </a>
        </div>
      </div>
    </footer>
  );
}
