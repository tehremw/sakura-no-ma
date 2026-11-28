import { categories } from "@/data/menu";
import type { CategoryChoice } from "@/types/menu";

interface CategoryFilterProps {
  selected: CategoryChoice;
  onSelect: (category: CategoryChoice) => void;
}

const choices: CategoryChoice[] = ["All", ...categories];

// Pill tabs keep category selection easy to scan and tap.
export default function CategoryFilter({ selected, onSelect }: CategoryFilterProps) {
  return (
    <div
      role="group"
      aria-label="Filter by category"
      className="flex flex-wrap gap-2 py-1"
    >
      {choices.map((choice) => (
        <button
          key={choice}
          type="button"
          onClick={() => onSelect(choice)}
          aria-pressed={selected === choice}
          className={`shrink-0 rounded-full border px-4 py-2.5 text-[10px] font-bold uppercase tracking-[.12em] shadow-sm transition-colors ${
            selected === choice
              ? "border-[#D65875] bg-[#E86F8A] text-[#36242B]"
              : "border-[#F3D5DC] bg-white text-[#36242B] hover:bg-[#FCEEF1]"
          }`}
        >
          {choice}
        </button>
      ))}
    </div>
  );
}
