import Link from "next/link";
import DishImage from "@/components/DishImage";
import FavouriteButton from "@/components/FavouriteButton";
import { formatPrice } from "@/lib/format";
import type { MenuItem } from "@/data/menu";

interface DishCardProps {
  dish: MenuItem;
  variant?: "default" | "editorial";
  priority?: boolean;
}

export default function DishCard({ dish, variant = "default", priority = false }: DishCardProps) {
  const editorial = variant === "editorial";

  return (
    <article
      className={`group relative overflow-hidden rounded-3xl border border-[#F3D5DC] bg-white shadow-[0_8px_24px_rgba(232,111,138,0.08)] transition-all duration-200 ${
        editorial
          ? "hover:border-[#E86F8A] hover:shadow-[0_8px_24px_rgba(232,111,138,0.12)]"
          : "hover:border-[#D65875] hover:shadow-[0_12px_30px_rgba(232,111,138,0.14)]"
      }`}
    >
      <div className="relative aspect-[4/3] bg-[#FCEEF1]">
        <Link href={`/menu/${dish.id}`} aria-label={`View ${dish.name}`} className="absolute inset-0">
          <div className="absolute inset-0 overflow-hidden">
            <DishImage
              dish={dish}
              priority={priority}
              className="transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </div>
        </Link>
        <div className="absolute right-3 top-3 z-10">
          <FavouriteButton dishId={dish.id} dishName={dish.name} />
        </div>
      </div>

      <div className="p-4 sm:p-5">
        <div className="mb-3 flex min-h-6 flex-wrap gap-2">
          <span className="rounded-full border border-[#F3D5DC] bg-[#FFF9FA] px-3 py-1 text-[9px] font-semibold uppercase tracking-[.1em] text-[#7A5C66]">
            {dish.category}
          </span>
          {dish.isVegetarian && (
            <span className="rounded-full border border-[#5E8C6A]/20 bg-[#EAF4EC] px-3 py-1 text-[9px] font-bold uppercase tracking-[.1em] text-[#42684D]">
              Vegetarian
            </span>
          )}
        </div>

        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <Link href={`/menu/${dish.id}`} className="group/title">
              <h3 className="font-display text-xl font-medium leading-tight text-[#36242B] transition-colors group-hover/title:text-[#A63D56]">
                {dish.name}
              </h3>
            </Link>
            <p className="mt-1 text-xs tracking-wide text-[#7A5C66]">{dish.japaneseName}</p>
          </div>
          <p className="tabular-nums shrink-0 rounded-full bg-[#FCEEF1] px-3 py-1.5 text-xs font-bold text-[#A63D56]">
            {formatPrice(dish.price)}
          </p>
        </div>
        <p className="mt-3 line-clamp-2 min-h-12 text-sm leading-6 text-[#7A5C66]">{dish.description}</p>

        <div className="mt-4 flex min-h-10 items-center justify-end border-t border-[#F3D5DC] pt-3">
          <Link
            href={`/menu/${dish.id}`}
            className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-[9px] font-bold uppercase tracking-[.13em] text-[#A63D56] transition-colors hover:bg-[#FCEEF1]"
          >
            View dish <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
