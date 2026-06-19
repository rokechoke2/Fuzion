"use client";

import Image from "next/image";
import { siteConfig } from "@/config/site.config";
import { useLanguage } from "@/hooks/useLanguage";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { Reveal } from "@/components/ui/Reveal";
import { ClockIcon, LeafIcon, MapPinIcon } from "@/components/ui/icons";

const { hero, business } = siteConfig;

export function Hero() {
  const { t } = useLanguage();

  return (
    <section
      id="hero"
      className="relative isolate flex min-h-[92vh] items-end overflow-hidden"
    >
      {hero.backgroundImage && (
        <Image
          src={hero.backgroundImage}
          alt=""
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover object-top"
        />
      )}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/90 via-ink/55 to-ink/25"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute -left-20 top-24 -z-10 h-64 w-64 rounded-full bg-lime/30 blur-3xl"
      />

      <div className="mx-auto w-full max-w-6xl px-6 pb-20 pt-28 md:px-8 md:pb-28 md:pt-32">
        <Reveal>
          {hero.eyebrow && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-yellow px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-ink shadow-sm">
              <LeafIcon className="h-3.5 w-3.5" />
              {t(hero.eyebrow)}
            </span>
          )}
          <h1 className="mt-5 max-w-3xl font-heading text-4xl font-extrabold leading-[1.03] tracking-tight text-cream md:text-6xl">
            {t(hero.title)}
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-cream/85 md:text-lg">
            {t(hero.subtitle)}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-2.5">
            {business.address && (
              <a
                href={business.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-cream/10 px-4 py-2 text-sm font-medium text-cream ring-1 ring-cream/25 backdrop-blur transition-colors hover:bg-cream/20"
              >
                <MapPinIcon className="h-4 w-4 text-lime" />
                {business.address}
              </a>
            )}
            {business.hours && (
              <span className="inline-flex items-center gap-2 rounded-full bg-cream/10 px-4 py-2 text-sm font-medium text-cream ring-1 ring-cream/25 backdrop-blur">
                <ClockIcon className="h-4 w-4 text-lime" />
                {t(business.hours)}
              </span>
            )}
          </div>

          <div className="mt-8">
            <WhatsAppButton label={t(hero.ctaText)} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
