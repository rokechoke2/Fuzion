"use client";

import { siteConfig } from "@/config/site.config";
import { useLanguage } from "@/hooks/useLanguage";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { ProductCard } from "@/components/ui/ProductCard";
import { Reveal } from "@/components/ui/Reveal";
import { useDragScroll } from "@/hooks/useDragScroll";

const { experience, offerings } = siteConfig;
const Card = offerings.kind === "products" ? ProductCard : ServiceCard;

export function Experience() {
  const { t } = useLanguage();
  const scrollRef = useDragScroll<HTMLDivElement>();

  return (
    <Section id="experience" className="bg-ink text-cream">
      <Reveal>
        <SectionHeading
          eyebrow={experience.eyebrow}
          title={experience.title}
          tone="onColor"
        />
        <p className="mt-5 max-w-xl text-base leading-relaxed text-cream/80 md:text-lg">
          {t(experience.body)}
        </p>
      </Reveal>

      <div className="mt-10 grid items-center gap-10 md:grid-cols-2 md:gap-12">
        <Reveal>
          <div className="relative mx-auto w-[65%]">
            <span
              aria-hidden
              className="absolute -inset-3 -rotate-1 rounded-[2.5rem] bg-lime/20"
            />
            <video
              className="relative h-auto w-full rounded-[1.5rem] border-[5px] border-cream/90 shadow-2xl"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              poster={experience.poster}
            >
              <source src={experience.video} type="video/mp4" />
            </video>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <span className="inline-flex rounded-full bg-yellow px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-ink">
            {t({ es: "Elegí tu momento", en: "Pick your moment" })}
          </span>
          <div
            ref={scrollRef}
            className="mt-5 flex cursor-grab snap-x snap-proximity select-none gap-4 overflow-x-auto scroll-px-1 pb-4 active:cursor-grabbing [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {offerings.items.map((item, index) => (
              <Reveal
                key={item.name.es}
                delay={index * 0.05}
                className="h-full w-[50%] shrink-0 snap-start sm:w-[42%] md:w-[46%] lg:w-[40%]"
              >
                <Card item={item} />
              </Reveal>
            ))}
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
