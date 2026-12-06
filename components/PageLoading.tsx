// Loading skeleton in the same pulsing style as app/menu/loading.tsx
export default function PageLoading({ label, rows = 3 }: { label: string; rows?: number }) {
  return (
    <div aria-busy="true">
      <p className="sr-only">{label}</p>
      <div className="rounded-b-[2rem] border-b border-[#F3D5DC] bg-[#FCEEF1] px-6 py-14 sm:px-10 sm:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="h-8 w-40 animate-pulse rounded-full bg-white" />
          <div className="mt-5 h-12 w-56 animate-pulse rounded-2xl bg-[#F7B9C8]" />
          <div className="mt-4 h-4 max-w-lg animate-pulse rounded-full bg-white" />
        </div>
      </div>
      <div className="mx-auto max-w-7xl space-y-4 px-6 py-12 sm:px-10 sm:py-16">
        {Array.from({ length: rows }, (_, i) => (
          <div key={i} className="h-24 animate-pulse rounded-3xl border border-[#F3D5DC] bg-white" />
        ))}
      </div>
    </div>
  );
}
