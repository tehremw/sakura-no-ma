import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import DishImage from "@/components/DishImage";
import DishCard from "@/components/DishCard";
import FavouriteButton from "@/components/FavouriteButton";
import SectionHeading from "@/components/SectionHeading";
import ButtonLink from "@/components/ButtonLink";
import { getDishById, menuItems } from "@/data/menu";
import { formatPrice } from "@/lib/format";

// In Next.js 16, params is a Promise, so we must await it
interface DishPageProps {
  params: Promise<{ id: string }>;
}

// Tell Next.js which ids exist so these pages are built ahead of time
export function generateStaticParams() {
  return menuItems.map((dish) => ({ id: dish.id }));
}

// Page title and description come from the dish itself
export async function generateMetadata({ params }: DishPageProps): Promise<Metadata> {
  const { id } = await params;
  const dish = getDishById(id);

  if (!dish) {
    return { title: "Dish not found", description: "This dish is not on our menu." };
  }
  return { title: dish.name, description: dish.description };
}

// Server Component: reads the id from the URL and shows that dish
export default async function DishPage({ params }: DishPageProps) {
  const { id } = await params;
  const dish = getDishById(id);

  // Unknown id: show app/not-found.tsx
  if (!dish) {
    notFound();
  }

  // Up to 3 other dishes from the same category
  const relatedDishes = menuItems
    .filter((item) => item.category === dish.category && item.id !== dish.id)
    .slice(0, 3);

  return (
    <div className="mx-auto max-w-7xl px-6 py-10 sm:px-10 sm:py-14">
      <nav aria-label="Breadcrumb" className="border-b border-[#F3D5DC] pb-4">
        <ol className="flex flex-wrap items-center gap-2 text-[10px] uppercase tracking-[.12em] text-[#7A5C66]">
          <li><Link href="/" className="transition-colors hover:text-[#A63D56]">Home</Link></li>
          <li aria-hidden="true">/</li>
          <li><Link href="/menu" className="transition-colors hover:text-[#A63D56]">Menu</Link></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-[#36242B]">{dish.category}</li>
        </ol>
      </nav>

      <section className="grid items-start gap-8 pt-8 lg:grid-cols-2 lg:gap-14">
        <figure className="relative p-3 sm:p-5">
          <div aria-hidden="true" className="absolute inset-3 translate-x-2 translate-y-2 rounded-3xl border border-[#F3D5DC] sm:inset-5 sm:translate-x-3 sm:translate-y-3" />
          <div className="relative rounded-3xl border border-[#F3D5DC] bg-white p-2 shadow-[0_12px_32px_rgba(232,111,138,0.1)] sm:p-3">
            <div className="photo-frame relative aspect-[4/5] overflow-hidden rounded-3xl border-2 border-[#F3D5DC] bg-[#FCEEF1]">
              <DishImage dish={dish} priority />
            </div>
          </div>
          <figcaption className="mt-3 text-[9px] uppercase tracking-[.16em] text-[#7A5C66]">
            A note from the kitchen · {dish.category}
          </figcaption>
        </figure>

        <div className="pt-2">
          <p className="eyebrow">{dish.category}</p>
          <h1 className="mt-3 font-display text-4xl font-medium leading-tight tracking-[-.025em] text-[#36242B] sm:text-5xl">
            {dish.name}
          </h1>
          <p className="mt-2 font-display text-xl italic text-[#7A5C66]">{dish.japaneseName}</p>
          <p className="tabular-nums mt-6 font-display text-3xl font-medium text-[#A63D56]">
            {formatPrice(dish.price)}
          </p>

          <div className="mt-7 rounded-3xl border border-[#F3D5DC] bg-[#FCEEF1] p-5 sm:p-6">
            <h2 className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-[9px] font-bold uppercase tracking-[.15em] text-[#A63D56]">
              <span aria-hidden="true">✿</span>
              Tasting notes
            </h2>
            <p className="mt-3 text-sm leading-7 text-[#7A5C66] sm:text-base">{dish.description}</p>
          </div>

          <div className="mt-6">
            <h2 className="font-display text-2xl text-[#36242B]">Ingredients</h2>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {dish.ingredients.map((ingredient) => (
                <li key={ingredient} className="rounded-2xl border border-[#F3D5DC] bg-white px-4 py-3 text-sm text-[#7A5C66]">
                  {ingredient}
                </li>
              ))}
            </ul>
          </div>

          <dl className="mt-7 grid grid-cols-3 gap-2">
            <div className="rounded-2xl border border-[#F3D5DC] bg-white p-3">
              <dt className="text-[8px] font-semibold uppercase tracking-[.12em] text-[#7A5C66]">Course</dt>
              <dd className="mt-2 text-xs leading-5 text-[#36242B]">{dish.category}</dd>
            </div>
            <div className="rounded-2xl border border-[#F3D5DC] bg-white p-3">
              <dt className="text-[8px] font-semibold uppercase tracking-[.12em] text-[#7A5C66]">Dietary</dt>
              <dd className="mt-2 text-xs leading-5 text-[#36242B]">
                {dish.isVegetarian ? (
                  <span className="inline-flex rounded-full bg-[#EAF4EC] px-2 py-1 font-semibold text-[#42684D]">
                    Vegetarian
                  </span>
                ) : (
                  "Not vegetarian"
                )}
              </dd>
            </div>
            <div className="rounded-2xl border border-[#F3D5DC] bg-white p-3">
              <dt className="text-[8px] font-semibold uppercase tracking-[.12em] text-[#7A5C66]">Preparation</dt>
              <dd className="mt-2 text-xs leading-5 text-[#36242B]">Prepared fresh</dd>
            </div>
          </dl>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <FavouriteButton dishId={dish.id} dishName={dish.name} />
            <ButtonLink href="/reservation">Reserve for this Tasting</ButtonLink>
          </div>
        </div>
      </section>

      {relatedDishes.length > 0 && (
        <section className="mt-16 border-t border-[#F3D5DC] pt-12">
          <SectionHeading eyebrow="Continue the tasting" title={`More from ${dish.category}`} />
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {relatedDishes.map((item) => (
              <DishCard key={item.id} dish={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
