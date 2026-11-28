import Image from "next/image";
import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import ButtonLink from "@/components/ButtonLink";

export const metadata: Metadata = { title: "Our Story", description: "Discover the story, values and opening hours of Sakura no Ma, a Japanese dining room." };

const values = [
  { number: "01", title: "The catch", text: "Fish is chosen for its season and handled simply, so its natural flavour remains at the centre of the plate." },
  { number: "02", title: "The field", text: "We look to Kyoto's growers for vegetables at their best, changing the menu as the fields change." },
  { number: "03", title: "The hearth", text: "Broths, rice and sauces are given the time they need; careful preparation is part of the welcome." },
];

const hours = [
  { days: "Monday to Friday", time: "12:00 PM – 10:00 PM" },
  { days: "Saturday and Sunday", time: "12:00 PM – 11:00 PM" },
];

export default function AboutPage() {
  return (
    <div className="min-h-[70vh]">
      <header className="relative overflow-hidden rounded-b-[2rem] border-b border-[#F3D5DC] bg-[#FCEEF1]">
        <div aria-hidden="true" className="pointer-events-none absolute -right-10 top-4 h-48 w-48 opacity-50 sm:right-12 sm:h-56 sm:w-56">
          <svg viewBox="0 0 48 48" className="h-full w-full" fill="#F7B9C8" stroke="#E86F8A" strokeWidth="1">
            <circle cx="24" cy="10" r="7" />
            <circle cx="37" cy="20" r="7" />
            <circle cx="32" cy="35" r="7" />
            <circle cx="16" cy="35" r="7" />
            <circle cx="11" cy="20" r="7" />
            <circle cx="24" cy="24" r="5" fill="#E86F8A" stroke="none" />
          </svg>
        </div>
        <div className="relative mx-auto max-w-7xl px-6 py-14 sm:px-10 sm:py-20">
          <p className="eyebrow mb-4 inline-flex items-center gap-2 rounded-full border border-[#F3D5DC] bg-white/80 px-3 py-2">
            <span aria-hidden="true">✿</span>
            Field notes · Kyoto
          </p>
          <h1 className="max-w-3xl font-display text-5xl font-medium leading-[.98] tracking-[-.03em] text-[#36242B] sm:text-6xl">
            A kitchen in the rhythm of the seasons
          </h1>
          <p className="mt-6 max-w-2xl text-sm leading-7 text-[#7A5C66] sm:text-base sm:leading-8">
            Sakura no Ma is a small dining room shaped by the quiet craft of Japanese cooking and the changing character of each season.
          </p>
          <p className="mt-6 font-display text-xl italic text-[#A63D56]">季節を味わう · To taste the season</p>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <section className="grid items-center gap-10 border-b border-[#F3D5DC] py-14 sm:py-20 lg:grid-cols-12 lg:gap-14">
          <figure className="relative p-3 sm:p-5 lg:col-span-5">
            <div aria-hidden="true" className="absolute inset-3 translate-x-2 translate-y-2 rounded-3xl border border-[#F3D5DC] sm:inset-5 sm:translate-x-3 sm:translate-y-3" />
            <div className="relative rounded-3xl border border-[#F3D5DC] bg-white p-2 shadow-[0_12px_32px_rgba(232,111,138,0.1)] sm:p-3">
              <div className="photo-frame relative aspect-[4/5] overflow-hidden rounded-3xl border-2 border-[#F3D5DC]">
                <Image
                  src="https://prcdn.freetls.fastly.net/release_image/138252/9/138252-9-9390f44a30f5af2e39bce3da987cef5a-3500x2333.jpg?auto=webp&bg-color=fff&fit=bounds&format=jpeg&height=1350&quality=85%2C65&width=1950"
                  alt="A calm Japanese restaurant interior with a counter prepared for dining"
                  fill
                  priority
                  sizes="(max-width: 1023px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>
            <figcaption className="mt-3 text-[9px] uppercase tracking-[.16em] text-[#7A5C66]">
              A room for considered cooking
            </figcaption>
          </figure>

          <div className="lg:col-span-7">
            <SectionHeading eyebrow="At the counter" title="Good cooking begins with attention." />
            <p className="mt-6 max-w-2xl text-sm leading-7 text-[#7A5C66] sm:text-base sm:leading-8">
              Each service starts long before the first guest arrives. Our kitchen works with a short, thoughtful menu: ingredients are prepared with care, flavours are kept clear, and every plate has room to speak for itself.
            </p>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-[#7A5C66] sm:text-base sm:leading-8">
              We take inspiration from <em className="font-display text-lg text-[#36242B]">ma</em> — the intentional space between things. It is the pause between courses, the quiet around a shared meal, and the freedom to enjoy each flavour at its own pace.
            </p>
            <blockquote className="mt-8 border-l border-[#F7B9C8] pl-5 font-display text-2xl italic leading-snug text-[#36242B] sm:text-3xl">
              “Leave a little room for the season to surprise you.”
            </blockquote>
          </div>
        </section>

        <section className="py-14 sm:py-20">
          <div className="mb-8 max-w-2xl">
            <SectionHeading
              eyebrow="From land and sea"
              title="A menu guided by its ingredients"
              subtitle="We begin with what is good now, then let the kitchen follow."
            />
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {values.map((value) => (
              <article key={value.number} className="rounded-3xl border border-[#F3D5DC] bg-white p-5 shadow-[0_8px_24px_rgba(232,111,138,0.06)] sm:p-6">
                <p className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#FCEEF1] font-display text-lg text-[#A63D56]">{value.number}</p>
                <h3 className="mt-5 font-display text-2xl text-[#36242B]">{value.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#7A5C66]">{value.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="grid gap-10 border-t border-[#F3D5DC] py-14 sm:py-20 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <SectionHeading eyebrow="The room & the ritual" title="Unhurried, from the first cup of tea." />
            <p className="mt-6 text-sm leading-7 text-[#7A5C66] sm:text-base sm:leading-8">
              Soft light, natural wood and a little space between tables make the room feel calm without asking for ceremony. Come as you are; take your time, share a dish, and let us bring tea while you settle in.
            </p>
            <p className="mt-4 text-sm leading-7 text-[#7A5C66] sm:text-base sm:leading-8">
              There is no special etiquette to learn. A gentle greeting, a little curiosity about the menu, and consideration for the people around you are more than enough.
            </p>
          </div>

          <aside className="rounded-3xl border border-[#F3D5DC] bg-[#FCEEF1] p-6 shadow-[0_8px_24px_rgba(232,111,138,0.06)] sm:p-8 lg:col-span-5">
            <h2 className="eyebrow">Join us at the table</h2>
            <dl className="mt-5 divide-y divide-[#F3D5DC]">
              {hours.map((row) => (
                <div key={row.days} className="flex flex-col gap-1 py-4 text-sm sm:flex-row sm:justify-between sm:gap-4">
                  <dt className="font-medium text-[#36242B]">{row.days}</dt>
                  <dd className="tabular-nums text-[#7A5C66]">{row.time}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-6">
              <ButtonLink href="/reservation">Reserve a table</ButtonLink>
            </div>
          </aside>
        </section>
      </div>
    </div>
  );
}
