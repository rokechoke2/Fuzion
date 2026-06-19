"use client";

import Image from "next/image";
import { siteConfig } from "@/config/site.config";
import { useLanguage } from "@/hooks/useLanguage";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

const { offerings, experience } = siteConfig;

export function Offerings() {
  const { t } = useLanguage();

  return (
    <Section id="offerings" stacked className="overflow-hidden bg-accent">
      <span
        aria-hidden
        className="pointer-events-none absolute -right-16 top-8 h-56 w-56 rounded-full bg-yellow/40 blur-3xl"
      />

      <div className="relative grid items-center gap-10 md:grid-cols-2 md:gap-14">
        <Reveal>
          <SectionHeading
            eyebrow={{ es: "El menú", en: "The menu" }}
            title={offerings.title}
            subtitle={offerings.subtitle}
          />
          <div className="mt-7">
            <WhatsAppButton label={t(siteConfig.hero.ctaText)} />
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="relative mx-auto w-full max-w-md">
            <span
              aria-hidden
              className="absolute inset-0 rotate-3 rounded-[2.25rem] bg-lime/40"
            />
            <div className="relative w-full -rotate-2 overflow-hidden rounded-[2rem] border-[6px] border-cream shadow-xl">
              <Image
                src={experience.poster ?? "/promo.png"}
                alt={t(offerings.title)}
                width={880}
                height={1208}
                sizes="(max-width: 768px) 85vw, 40vw"
                className="h-auto w-full"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
