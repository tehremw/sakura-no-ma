// Warm placeholder shaped like a DishCard, shown by loading.tsx
import type { FC } from "react";

interface DishCardSkeletonProps {
  children?: never;
}

const DishCardSkeleton: FC<DishCardSkeletonProps> = () => {
  return (
    <div aria-hidden="true" className="overflow-hidden rounded-3xl border border-[#F3D5DC] bg-white shadow-[0_8px_24px_rgba(232,111,138,0.08)]">
      <div className="aspect-[4/3] animate-pulse bg-[#FCEEF1]" />
      <div className="p-4 sm:p-5">
        <div className="h-6 w-28 animate-pulse rounded-full bg-[#FCEEF1]" />
        <div className="flex items-start justify-between gap-4">
          <div className="mt-4 h-6 w-2/3 animate-pulse rounded-xl bg-[#FCEEF1]" />
          <div className="mt-4 h-7 w-20 animate-pulse rounded-full bg-[#FCEEF1]" />
        </div>
        <div className="mt-2 h-3 w-1/3 animate-pulse rounded-full bg-[#FCEEF1]" />
        <div className="mt-4 h-4 w-full animate-pulse rounded-full bg-[#FCEEF1]" />
        <div className="mt-2 h-4 w-4/5 animate-pulse rounded-full bg-[#FCEEF1]" />
        <div className="mt-4 flex items-center justify-end border-t border-[#F3D5DC] pt-3">
          <div className="h-8 w-24 animate-pulse rounded-full bg-[#FCEEF1]" />
        </div>
      </div>
    </div>
  );
};

export default DishCardSkeleton;
