import DishCardSkeleton from "@/components/DishCardSkeleton";

// Shown automatically while the menu page is loading
export default function MenuLoading() {
  return (
    <div aria-busy="true">
      <p className="sr-only">Loading the menu</p>
      <div className="rounded-b-[2rem] border-b border-[#F3D5DC] bg-[#FCEEF1] px-6 py-14 sm:px-10 sm:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="h-8 w-40 animate-pulse rounded-full bg-white" />
          <div className="mt-5 h-12 w-56 animate-pulse rounded-2xl bg-[#F7B9C8]" />
          <div className="mt-4 h-4 max-w-lg animate-pulse rounded-full bg-white" />
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-6 py-12 sm:px-10 sm:py-16">
        <div className="grid gap-5 border-y border-[#F3D5DC] py-5 sm:grid-cols-[1fr_15rem]">
          <div className="h-11 animate-pulse rounded-full border border-[#F3D5DC] bg-white" />
          <div className="h-11 animate-pulse rounded-full border border-[#F3D5DC] bg-white" />
        </div>
        <div className="mt-5 flex gap-5 overflow-hidden border-b border-[#F3D5DC] pb-3">
          {[1, 2, 3, 4, 5].map((number) => (
            <div key={number} className="h-9 w-24 shrink-0 animate-pulse rounded-full bg-[#FCEEF1]" />
          ))}
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((number) => (
            <DishCardSkeleton key={number} />
          ))}
        </div>
      </div>
    </div>
  );
}
