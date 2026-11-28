interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  centered?: boolean;
}

// Reusable heading used at the top of every section on every page
export default function SectionHeading({ title, subtitle, eyebrow, centered = false }: SectionHeadingProps) {
  return (
    <div className={centered ? "text-center" : ""}>
      {eyebrow ? (
        <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#F3D5DC] bg-white px-3 py-1.5 text-[9px] font-bold uppercase tracking-[.14em] text-[#A63D56]">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="h-4 w-4 shrink-0"
            fill="#F7B9C8"
            stroke="#E86F8A"
            strokeWidth="1"
          >
            <path d="M12 11.5C9.6 9 9 5.6 12 2.8c3 2.8 2.4 6.2 0 8.7Z" />
            <path d="M12 11.5C9.6 9 9 5.6 12 2.8c3 2.8 2.4 6.2 0 8.7Z" transform="rotate(72 12 12)" />
            <path d="M12 11.5C9.6 9 9 5.6 12 2.8c3 2.8 2.4 6.2 0 8.7Z" transform="rotate(144 12 12)" />
            <path d="M12 11.5C9.6 9 9 5.6 12 2.8c3 2.8 2.4 6.2 0 8.7Z" transform="rotate(216 12 12)" />
            <path d="M12 11.5C9.6 9 9 5.6 12 2.8c3 2.8 2.4 6.2 0 8.7Z" transform="rotate(288 12 12)" />
            <circle cx="12" cy="12" r="2" fill="#E86F8A" stroke="none" />
          </svg>
          {eyebrow}
        </p>
      ) : (
        <div
          aria-hidden="true"
          className={`mb-4 flex items-center gap-2 ${centered ? "justify-center" : ""}`}
        >
          <span className="h-px w-6 bg-[#F3D5DC]" />
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="#F7B9C8" stroke="#E86F8A" strokeWidth="1">
            <path d="M12 11.5C9.6 9 9 5.6 12 2.8c3 2.8 2.4 6.2 0 8.7Z" />
            <path d="M12 11.5C9.6 9 9 5.6 12 2.8c3 2.8 2.4 6.2 0 8.7Z" transform="rotate(72 12 12)" />
            <path d="M12 11.5C9.6 9 9 5.6 12 2.8c3 2.8 2.4 6.2 0 8.7Z" transform="rotate(144 12 12)" />
            <path d="M12 11.5C9.6 9 9 5.6 12 2.8c3 2.8 2.4 6.2 0 8.7Z" transform="rotate(216 12 12)" />
            <path d="M12 11.5C9.6 9 9 5.6 12 2.8c3 2.8 2.4 6.2 0 8.7Z" transform="rotate(288 12 12)" />
            <circle cx="12" cy="12" r="2" fill="#E86F8A" stroke="none" />
          </svg>
          <span className="h-px w-6 bg-[#F3D5DC]" />
        </div>
      )}
      <h2 className="font-display text-3xl font-medium leading-tight tracking-[-.02em] sm:text-4xl">{title}</h2>
      {subtitle && <p className={`mt-3 max-w-2xl leading-7 text-charcoal-soft ${centered ? "mx-auto" : ""}`}>{subtitle}</p>}
    </div>
  );
}
