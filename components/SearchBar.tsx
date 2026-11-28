interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

// A controlled search box: the text lives in the parent (MenuBrowser)
export default function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <label htmlFor="dish-search" className="block">
      <span className="mb-1 block text-[9px] font-semibold uppercase tracking-[.16em] text-[#7A5C66]">
        Search the menu
      </span>
      <span className="relative block">
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          fill="none"
          className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7A5C66]"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <circle cx="8.5" cy="8.5" r="5.5" />
          <path d="m13 13 4 4" />
        </svg>
        <input
          id="dish-search"
          type="search"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Dish, ingredient, or flavour"
          className="w-full rounded-full border border-[#F3D5DC] bg-white py-3 pl-10 pr-4 text-sm text-[#36242B] placeholder:text-[#7A5C66] focus:border-[#E86F8A] focus:outline-none focus:ring-2 focus:ring-[#E86F8A]/30"
        />
      </span>
    </label>
  );
}
