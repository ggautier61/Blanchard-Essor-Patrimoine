"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/lib/site";

const inputClassName =
  "mt-2 w-full rounded-sm border border-gold/40 bg-white px-4 py-3 text-sm text-navy placeholder:text-navy/40 transition-colors focus:border-gold-dark focus:outline-none";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    const nom = String(data.get("nom") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const telephone = String(data.get("telephone") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const subject = `Demande de contact — ${nom}`;
    const body = [
      `Nom : ${nom}`,
      `Email : ${email}`,
      telephone ? `Téléphone : ${telephone}` : "",
      "",
      "Message :",
      message,
    ]
      .filter((line, index) => line !== "" || index > 2)
      .join("\n");

    const mailto = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSubmitted(true);
    window.location.href = mailto;
  }

  return (
    <div className="rounded-sm border border-gold/40 bg-white/70 p-6 sm:p-9">
      <h2 className="font-heading text-2xl font-semibold text-navy">
        Envoyer un message
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-navy/75">
        Ce formulaire ouvre votre messagerie avec votre message prérempli à l&apos;adresse{" "}
        <a
          href={`mailto:${site.email}`}
          className="font-medium text-gold-dark underline underline-offset-2 hover:text-navy"
        >
          {site.email}
        </a>
        . Aucune donnée n&apos;est stockée sur ce site.
      </p>

      <form onSubmit={handleSubmit} className="mt-7 space-y-5">
        <div>
          <label
            htmlFor="contact-nom"
            className="font-heading text-xs font-semibold uppercase tracking-[0.12em] text-navy"
          >
            Nom et prénom <span aria-hidden="true">*</span>
          </label>
          <input
            id="contact-nom"
            name="nom"
            type="text"
            autoComplete="name"
            required
            placeholder="Votre nom"
            className={inputClassName}
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-email"
              className="font-heading text-xs font-semibold uppercase tracking-[0.12em] text-navy"
            >
              Adresse e-mail <span aria-hidden="true">*</span>
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              placeholder="vous@exemple.fr"
              className={inputClassName}
            />
          </div>
          <div>
            <label
              htmlFor="contact-telephone"
              className="font-heading text-xs font-semibold uppercase tracking-[0.12em] text-navy"
            >
              Téléphone
            </label>
            <input
              id="contact-telephone"
              name="telephone"
              type="tel"
              autoComplete="tel"
              placeholder="06 00 00 00 00"
              className={inputClassName}
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="font-heading text-xs font-semibold uppercase tracking-[0.12em] text-navy"
          >
            Votre message <span aria-hidden="true">*</span>
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={6}
            required
            minLength={10}
            placeholder="Décrivez votre demande ou votre projet patrimonial..."
            className={inputClassName}
          />
        </div>

        <div className="flex items-start gap-3">
          <input
            id="contact-consentement"
            name="consentement"
            type="checkbox"
            required
            className="mt-1 h-4 w-4 shrink-0 accent-[#12263f]"
          />
          <label
            htmlFor="contact-consentement"
            className="text-xs leading-relaxed text-navy/80"
          >
            J&apos;accepte que les informations saisies soient utilisées pour répondre à
            ma demande de contact. <span aria-hidden="true">*</span>
          </label>
        </div>

        <button
          type="submit"
          className="inline-flex w-full items-center justify-center rounded-sm bg-navy px-7 py-3.5 font-heading text-xs font-semibold uppercase tracking-[0.14em] text-cream transition-colors hover:bg-gold-dark sm:w-auto"
        >
          Préparer mon message
        </button>

        {submitted && (
          <p role="status" className="text-sm font-medium text-gold-dark">
            Votre messagerie devrait s&apos;ouvrir avec le message prérempli. Si ce
            n&apos;est pas le cas, contactez-nous directement par e-mail ou par
            téléphone.
          </p>
        )}
      </form>
    </div>
  );
}
