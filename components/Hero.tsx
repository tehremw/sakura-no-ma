import Image from "next/image";
import ButtonLink from "@/components/ButtonLink";

interface HeroProps { japaneseTitle: string; title: string; subtitle: string; primaryHref: string; primaryLabel: string; secondaryHref: string; secondaryLabel: string; }

export default function Hero({ japaneseTitle, title, subtitle, primaryHref, primaryLabel, secondaryHref, secondaryLabel }: HeroProps) {
  return (
    <section className="overflow-hidden bg-[#FFF9FA]">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-14 sm:px-10 sm:py-18 lg:grid-cols-12 lg:gap-8 lg:py-20">
        <div className="lg:col-span-5 lg:pr-8">
          <p className="eyebrow mb-6">Kyoto-inspired seasonal dining</p>
          <p className="mb-3 font-display text-2xl text-[#A63D56] sm:text-3xl">{japaneseTitle}</p>
          <h1 className="max-w-[12ch] font-display text-5xl font-medium leading-[.98] tracking-[-.035em] text-[#36242B] sm:text-6xl xl:text-7xl">{title}</h1>
          <p className="mt-6 max-w-md text-sm leading-7 text-[#7A5C66] sm:text-base sm:leading-8">{subtitle}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href={primaryHref}>{primaryLabel}</ButtonLink>
            <ButtonLink href={secondaryHref} variant="outline">{secondaryLabel}</ButtonLink>
          </div>
          <p className="mt-10 border-t border-[#F3D5DC] pt-4 text-[10px] uppercase tracking-[.18em] text-[#7A5C66]">
            Thoughtfully prepared · Served in season
          </p>
        </div>

        <figure className="relative isolate p-4 sm:p-6 lg:col-span-7">
          <div aria-hidden="true" className="pointer-events-none absolute -right-1 top-0 z-0 h-24 w-24 rotate-12 opacity-70 sm:-right-2 sm:h-28 sm:w-28">
            <svg viewBox="0 0 48 48" className="h-full w-full" fill="#FADCE4" stroke="#F7B9C8" strokeWidth="1">
              <circle cx="24" cy="10" r="7" />
              <circle cx="37" cy="20" r="7" />
              <circle cx="32" cy="35" r="7" />
              <circle cx="16" cy="35" r="7" />
              <circle cx="11" cy="20" r="7" />
              <circle cx="24" cy="24" r="5" fill="#F29BB2" stroke="none" />
            </svg>
          </div>
          <div aria-hidden="true" className="pointer-events-none absolute bottom-7 left-0 z-0 h-16 w-16 -rotate-12 rounded-full bg-[#FCEEF1] sm:h-20 sm:w-20" />
          <span className="absolute left-0 top-1 z-20 rounded-full border border-[#F3D5DC] bg-white/95 px-4 py-2 text-[9px] font-bold tracking-[.04em] text-[#A63D56] shadow-[0_6px_20px_rgba(232,111,138,0.16)] sm:left-3">
            🌸 Seasonal Spring Tasting Menu
          </span>
          <div aria-hidden="true" className="absolute inset-4 translate-x-2 translate-y-2 border border-[#F3D5DC] sm:inset-6 sm:translate-x-3 sm:translate-y-3" />
          <div className="relative z-10 rounded-3xl border-2 border-[#F3D5DC] bg-white p-2 shadow-[0_16px_40px_rgba(232,111,138,0.14)] sm:p-3">
            <div className="photo-frame relative aspect-[4/3] overflow-hidden rounded-[1.35rem]">
              <Image
                src="https://prcdn.freetls.fastly.net/release_image/138252/9/138252-9-9390f44a30f5af2e39bce3da987cef5a-3500x2333.jpg?auto=webp&bg-color=fff&fit=bounds&format=jpeg&height=1350&quality=85%2C65&width=1950"
                alt="Warm Japanese restaurant interior beneath cherry blossom branches"
                fill
                priority
                sizes="(max-width: 1023px) 100vw, 58vw"
                className="object-cover"
              />
            </div>
            <figcaption className="absolute bottom-5 left-5 rounded-full border border-[#F3D5DC] bg-white/95 px-4 py-2 text-[9px] uppercase tracking-[.14em] text-[#7A5C66] sm:bottom-7 sm:left-7">
              A season on every plate
            </figcaption>
          </div>
        </figure>
      </div>
    </section>
  );
}
