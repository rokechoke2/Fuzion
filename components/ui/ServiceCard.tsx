"use client";

import Link from "next/link";
import type { Offering } from "@/config/site.types";
import { useLanguage } from "@/hooks/useLanguage";
import { offeringSlug } from "@/lib/slug";
import { LeafIcon } from "@/components/ui/icons";

export function ServiceCard({ item }: { item: Offering }) {
  const { t } = useLanguage();

  return (
    <Link
      href={`/oferta/${offeringSlug(item)}`}
      className="group flex h-full flex-col rounded-3xl border border-primary/15 bg-cream p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg sm:p-5"
    >
      <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-lime/30 text-primary">
        <LeafIcon className="h-5 w-5" />
      </span>
      <h3 className="mt-4 font-heading text-lg font-bold text-primary">
        {t(item.name)}
      </h3>
      <span className="mt-1.5 inline-flex w-fit rounded-full bg-yellow/60 px-2.5 py-0.5 text-[0.65rem] font-bold uppercase tracking-wide text-ink">
        Healthy · Classic
      </span>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-foreground/80">
        {t(item.description)}
      </p>
      <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-secondary">
        {t({ es: "Ver más", en: "See more" })}
        <span aria-hidden className="transition-transform group-hover:translate-x-1">
          →
        </span>
      </span>
    </Link>
  );
}
