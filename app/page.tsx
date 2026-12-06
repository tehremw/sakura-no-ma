import type { Metadata } from "next";
import Hero from "@/components/Hero";
import SectionHeading from "@/components/SectionHeading";
import DishCard from "@/components/DishCard";
import CategoryCard from "@/components/CategoryCard";
import ButtonLink from "@/components/ButtonLink";
import { categories, categoryImages } from "@/data/menu";
import { getCategoryCounts, getPopularDishes } from "@/lib/services/menu";

export const metadata: Metadata = {
  title: "Home",
  description: "A quiet Japanese dining room for seasonal sushi, ramen and thoughtful hospitality. Explore Sakura no Ma and reserve a table.",
};

// Server Component: popular dishes and category counts come from the database
export default async function HomePage() {
  const popularDishes = await getPopularDishes();
  const categoryCounts = await getCategoryCounts();

  return (
    <>
      <Hero
        japaneseTitle="桜の間"
        title="The beauty of leaving room."
        subtitle="Ma is the intentional space between things: a pause for the season, a thoughtful plate, and good company. Find your own quiet moment at our table."
        primaryHref="/menu"
        primaryLabel="Explore the Menu"
        secondaryHref="/reservation"
        secondaryLabel="Reserve a Table"
      />

      <section className="mx-auto max-w-7xl px-6 py-16 sm:px-10 sm:py-20">
        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="A menu in season"
            title="From our kitchen"
            subtitle="A few dishes to begin with, shaped by the moment and made with care."
          />
          <div className="hidden w-24 pb-2 sm:block">
            <div className="section-rule" />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {popularDishes.map((dish) => (
            <DishCard key={dish.id} dish={dish} variant="editorial" />
          ))}
        </div>
        <div className="mt-8">
          <ButtonLink href="/menu" variant="outline">View the full menu</ButtonLink>
        </div>
      </section>

      <section className="border-y border-[#F3D5DC] bg-[#FCEEF1]/80">
        <div className="mx-auto grid max-w-7xl gap-6 px-6 py-12 sm:px-10 sm:py-16 md:grid-cols-[.65fr_1.7fr_.65fr] md:items-center">
          <p className="eyebrow">Our dining philosophy</p>
          <blockquote className="font-display text-3xl leading-tight tracking-[-.02em] text-[#36242B] sm:text-4xl">
            “Ma is the space that lets each season, each flavour and each conversation find its place.”
          </blockquote>
          <p className="text-sm leading-6 text-[#7A5C66] md:text-right">A little room to pause, and to enjoy what is here.</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 sm:px-10 sm:py-20">
        <div className="mb-8 text-center">
          <SectionHeading
            eyebrow="Browse by appetite"
            title="A small index of the menu"
            subtitle="Follow a familiar favourite or let curiosity choose your next dish."
            centered
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <CategoryCard
              key={category}
              category={category}
              image={categoryImages[category]}
              count={categoryCounts[category] ?? 0}
            />
          ))}
        </div>
        <div className="mt-10 flex flex-col items-center gap-4 text-center">
          <p className="font-display text-2xl text-[#36242B]">Your place is waiting.</p>
          <ButtonLink href="/reservation">Reserve a table</ButtonLink>
        </div>
      </section>
    </>
  );
}
