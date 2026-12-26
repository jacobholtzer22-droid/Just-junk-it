import Link from "next/link";
import { Phone, MessageSquare, ArrowRight } from "lucide-react";
import { site } from "@/site.config";
import { pageMetadata } from "@/lib/seo";
import TelLink, { SmsLink } from "@/components/TelLink";
import ContactForm from "@/components/ContactForm";
import BeforeAfter from "@/components/BeforeAfter";
import Faq from "@/components/Faq";
import Stars from "@/components/Stars";
import CtaBand from "@/components/CtaBand";
import ScrollReveal from "@/components/ScrollReveal";
import JsonLd from "@/components/JsonLd";
import { faqSchema, breadcrumbSchema, serviceSchema } from "@/lib/schema";

export const metadata = pageMetadata("grandForks");

/**
 * Grand Forks, ND landing page. Copy lives in site.config.ts → `grandForks`, including the
 * list of what is NOT confirmed for this area. The photos and reviews here are from the
 * Grand Rapids side and are labelled that way, never presented as Grand Forks work.
 */
export default function GrandForksPage() {
  const { business, grandForks, howItWorks, gallery, reviews, seo } = site;
  const services = grandForks.serviceSlugs.map((slug) => {
    const s = site.services.find((x) => x.slug === slug);
    if (!s) throw new Error(`No service with slug "${slug}" in site.config.ts`);
    return s;
  });
  const shownReviews = reviews.filter((r) => (grandForks.reviewAuthors as readonly string[]).includes(r.author));
  const pair = gallery.pairs.find((p) => p.beforeKey === grandForks.beforeKey);

  return (
    <main>
      <section className="border-b-2 border-paper/10 px-5 py-14 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <nav aria-label="Breadcrumb" className="mb-6 text-sm uppercase tracking-widest text-paper/60">
            <Link href="/service-areas" className="-my-2 inline-flex min-h-[44px] items-center py-2 hover:text-accent">Service Areas</Link>
            <span aria-hidden="true"> / </span>
            <span className="text-paper/70">{grandForks.label}</span>
          </nav>
          <ScrollReveal>
            <h1 className="text-display-sm sm:text-display-lg">{grandForks.h1}</h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-paper/75 sm:text-xl">{grandForks.intro}</p>
          </ScrollReveal>
          <div className="mt-9 grid gap-3 sm:max-w-lg sm:grid-cols-2">
            <TelLink className="btn-accent px-6 py-4 text-xl">
              <Phone className="h-5 w-5" strokeWidth={2.5} aria-hidden="true" />
              {business.phoneDisplay}
            </TelLink>
            <SmsLink className="btn-outline px-6 py-4 text-xl">
              <MessageSquare className="h-5 w-5" strokeWidth={2.5} aria-hidden="true" />
              Text for a quote
            </SmsLink>
          </div>
        </div>
      </section>

      <section className="px-5 py-14 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-display-sm sm:text-display-md">What we haul in Grand Forks</h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-paper/70">{grandForks.servicesBody}</p>
          <ul className="mt-10 grid gap-px border-2 border-paper/10 bg-paper/10 sm:grid-cols-2">
            {services.map((s) => (
              <li key={s.slug} className="bg-ink">
                <Link href={`/${s.slug}`} className="group flex h-full items-start justify-between gap-4 p-6 transition-colors duration-200 hover:bg-surface">
                  <span>
                    <span className="block font-display text-xl uppercase text-paper">{s.title}</span>
                    <span className="mt-2 block leading-relaxed text-paper/65">{s.blurb}</span>
                  </span>
                  <ArrowRight className="mt-1 h-5 w-5 shrink-0 text-accent transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-y-2 border-paper/10 bg-surface px-5 py-14 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-display-sm sm:text-display-md">How it works</h2>
          <ol className="mt-10 grid gap-10 sm:grid-cols-3">
            {howItWorks.map((s) => (
              <li key={s.step}>
                <span className="font-display text-display-md text-accent" aria-hidden="true">{s.step}</span>
                <h3 className="mt-2 text-2xl text-paper">{s.heading}</h3>
                <p className="mt-2 leading-relaxed text-paper/65">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="px-5 py-14 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-display-sm sm:text-display-md">{grandForks.proofHeading}</h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-paper/70">{grandForks.proofBody}</p>
          {pair ? (
            <div className="mt-10">
              <BeforeAfter {...pair} />
            </div>
          ) : null}
          <ul className="mt-10 grid gap-6 sm:grid-cols-2">
            {shownReviews.map((r) => (
              <li key={r.author}>
                <figure className="h-full border-2 border-paper/15 bg-surface p-7">
                  {r.rating ? <Stars rating={r.rating} /> : null}
                  <blockquote className="mt-4 whitespace-pre-line text-lg leading-relaxed text-paper/85">{r.body}</blockquote>
                  <figcaption className="mt-5 border-t-2 border-paper/10 pt-4">
                    <span className="font-display text-xl uppercase text-paper">{r.author}</span>
                    <span className="mt-1 block text-sm uppercase tracking-widest text-paper/60">via {r.source}</span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t-2 border-paper/10 px-5 py-14 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-display-sm sm:text-display-md">Grand Forks questions</h2>
          <Faq items={grandForks.faqs} />
        </div>
      </section>

      <section className="border-t-2 border-paper/10 bg-surface px-5 py-14 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-display-sm sm:text-display-md">Get a free quote in Grand Forks</h2>
          <p className="mt-4 text-lg leading-relaxed text-paper/70">
            Tell us what you have and where it is. You will get a straight answer.
          </p>
          <div className="mt-10">
            <ContactForm />
          </div>
        </div>
      </section>

      <CtaBand />

      <JsonLd data={faqSchema(grandForks.faqs)} />
      <JsonLd
        data={serviceSchema({
          name: "Junk Removal",
          description: seo.pages.grandForks.description,
          path: grandForks.path,
          areaServed: [{ "@type": "Place", name: grandForks.placeName }],
        })}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Service Areas", path: "/service-areas" },
          { name: grandForks.label, path: grandForks.path },
        ])}
      />
    </main>
  );
}
