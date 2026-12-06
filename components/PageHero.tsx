// Page header band used by the new pages. Same markup and classes as the
// header of the A3 /reservation page, so new pages look native.
interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
}

export default function PageHero({ eyebrow, title, subtitle }: PageHeroProps) {
  return (
    <section className="rounded-b-[2rem] border-b border-[#F3D5DC] bg-[#FCEEF1]">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-10 sm:py-20">
        <p className="eyebrow mb-3">{eyebrow}</p>
        <h1 className="max-w-3xl font-display text-4xl font-medium leading-tight tracking-[-.02em] text-[#36242B] sm:text-5xl">
          {title}
        </h1>
        {subtitle && <p className="mt-4 max-w-xl text-sm leading-7 text-[#7A5C66] sm:text-base">{subtitle}</p>}
      </div>
    </section>
  );
}
