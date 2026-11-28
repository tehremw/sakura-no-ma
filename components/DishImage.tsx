import Image from "next/image";
import type { MenuItem } from "@/data/menu";

interface DishImageProps { dish: MenuItem; priority?: boolean; className?: string; }

export default function DishImage({ dish, priority = false, className = "" }: DishImageProps) {
  return (
    <Image
      src={dish.image}
      alt={`${dish.name}, ${dish.category}`}
      fill
      loading={priority ? "eager" : undefined}
      priority={priority}
      sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
      className={`object-cover ${className}`}
    />
  );
}
