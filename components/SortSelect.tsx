import type { SortOption } from "@/types/menu";

interface SortSelectProps {
  value: SortOption;
  onChange: (value: SortOption) => void;
}

const options: { value: SortOption; label: string }[] = [
  { value: "default", label: "Menu order" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "name", label: "Name: A to Z" },
];

export default function SortSelect({ value, onChange }: SortSelectProps) {
  return (
    <label htmlFor="dish-sort" className="block">
      <span className="mb-1 block text-[9px] font-semibold uppercase tracking-[.16em] text-[#7A5C66]">
        Arrange by
      </span>
      <span className="relative block">
        <select
          id="dish-sort"
          value={value}
          onChange={(event) => onChange(event.target.value as SortOption)}
          className="w-full appearance-none rounded-full border border-[#F3D5DC] bg-white py-3 pl-4 pr-9 text-sm text-[#36242B] focus:border-[#E86F8A] focus:outline-none focus:ring-2 focus:ring-[#E86F8A]/30"
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          fill="none"
          className="pointer-events-none absolute right-1 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7A5C66]"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="m4 6 4 4 4-4" />
        </svg>
      </span>
    </label>
  );
}
