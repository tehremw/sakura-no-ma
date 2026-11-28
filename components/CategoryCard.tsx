import Image from "next/image";
import Link from "next/link";
import type { Category } from "@/data/menu";

interface CategoryCardProps { category: Category; image: string; count: number; }

interface CategoryIconProps {
  category: Category;
}

function CategoryIcon({ category }: CategoryIconProps) {
  const iconProps = {
    "aria-hidden": true as const,
    className: "h-6 w-6",
    fill: "none",
    stroke: "currentColor",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    strokeWidth: 1.4,
    viewBox: "0 0 24 24",
  };

  switch (category) {
    case "Sushi & Sashimi":
      return <svg {...iconProps}><path d="M4 14c0-2 3.2-3.8 8-3.8s8 1.8 8 3.8-3.2 3.8-8 3.8S4 16 4 14Z" /><path d="M6.5 10c1.4-1.6 3.5-2.4 5.5-2.4s4.1.8 5.5 2.4M8 14h.01M12 15h.01M16 14h.01" /></svg>;
    case "Ramen":
      return <svg {...iconProps}><path d="M4 12h16l-1.4 6H5.4L4 12Z" /><path d="M7 9c.8-1 1.6-1 2.4 0s1.6 1 2.4 0 1.6-1 2.4 0 1.6 1 2.4 0" /><path d="m14 4 5 5M17 3l4 4" /></svg>;
    case "Donburi":
      return <svg {...iconProps}><path d="M4 11h16l-1.5 7h-13L4 11Z" /><path d="M6 8.5c1.4-1.5 3.4-2.3 6-2.3s4.6.8 6 2.3M8 14h8" /><path d="M12 4v2" /></svg>;
    case "Tempura & Starters":
      return <svg {...iconProps}><path d="M5 18c1.5-5.8 5.2-9.8 13-12-1.1 7.8-5.2 11.5-13 12Z" /><path d="M5 19c2.8-3.6 5.8-6.3 10-9" /><path d="m6 11-2-2M9 8 8 5" /></svg>;
    case "Desserts":
      return <svg {...iconProps}><path d="m4 17 8-11 8 11H4Z" /><path d="M4 17h16v3H4zM12 6V4M10 12h4" /><circle cx="12" cy="4" r="1" /></svg>;
    case "Drinks":
      return <svg {...iconProps}><path d="M6 5h12l-1.2 15H7.2L6 5Z" /><path d="M6.5 9h11M9 3v2M15 3v2M10 13h4" /></svg>;
  }

  return null;
}

export default function CategoryCard({ category, image, count }: CategoryCardProps) {
  return (
    <Link
      href={`/menu?category=${encodeURIComponent(category)}`}
      className="group block overflow-hidden rounded-2xl border border-[#F3D5DC] bg-white transition-colors duration-200 hover:border-[#E86F8A] hover:bg-[#FFF5F7]"
    >
      <div className="relative aspect-[16/7] overflow-hidden bg-[#FCEEF1]">
        <Image
          src={image}
          alt={`${category} Japanese food`}
          width={900}
          height={540}
          sizes="(max-width: 639px) 50vw, (max-width: 1023px) 33vw, 25vw"
          className="h-full w-full object-cover transition-opacity duration-200 group-hover:opacity-85"
        />
      </div>
      <div className="flex min-h-[92px] items-center gap-3 px-4 py-4 sm:gap-4 sm:px-5">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#FCEEF1] text-[#A63D56] transition-colors duration-200 group-hover:bg-[#FADCE4]">
          <CategoryIcon category={category} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block font-display text-base leading-tight text-[#36242B] transition-colors group-hover:text-[#A63D56] sm:text-lg">{category}</span>
          <span className="mt-1 block text-[9px] uppercase tracking-[.14em] text-[#7A5C66]">{count} selections</span>
        </span>
        <span aria-hidden="true" className="shrink-0 text-sm text-[#7A5C66] transition-colors group-hover:text-[#A63D56]">↗</span>
      </div>
    </Link>
  );
}
