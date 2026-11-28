import Link from "next/link";
import type { FC } from "react";

const hours = [
  { days: "Mon to Fri", time: "12:00 PM – 10:00 PM" },
  { days: "Sat and Sun", time: "12:00 PM – 11:00 PM" },
];

interface FooterProps {
  children?: never;
}

const Footer: FC<FooterProps> = () => {
  return (
    <footer className="mt-16 overflow-hidden rounded-t-[2rem] border border-b-0 border-[#F3D5DC] bg-[#FCEEF1]/80 text-[#36242B]">
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <div className="flex flex-col gap-2 border-b border-[#F3D5DC] py-7 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex items-center gap-3">
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-10 w-10 shrink-0" fill="#FADCE4" stroke="#E86F8A" strokeWidth="0.8">
              <path d="M12 11.5C9.6 9 9 5.6 12 2.8c3 2.8 2.4 6.2 0 8.7Z" />
              <path d="M12 11.5C9.6 9 9 5.6 12 2.8c3 2.8 2.4 6.2 0 8.7Z" transform="rotate(72 12 12)" />
              <path d="M12 11.5C9.6 9 9 5.6 12 2.8c3 2.8 2.4 6.2 0 8.7Z" transform="rotate(144 12 12)" />
              <path d="M12 11.5C9.6 9 9 5.6 12 2.8c3 2.8 2.4 6.2 0 8.7Z" transform="rotate(216 12 12)" />
              <path d="M12 11.5C9.6 9 9 5.6 12 2.8c3 2.8 2.4 6.2 0 8.7Z" transform="rotate(288 12 12)" />
              <circle cx="12" cy="12" r="2" fill="#E86F8A" stroke="none" />
            </svg>
            <div>
              <p className="font-display text-3xl tracking-wide text-[#A63D56]">桜の間</p>
              <p className="mt-1 font-display text-xl">Sakura no Ma</p>
            </div>
          </div>
          <p className="max-w-sm text-sm leading-6 text-[#7A5C66] sm:text-right">A quiet Kyoto dining room shaped by the seasons and the pleasure of taking your time.</p>
        </div>
        <div className="grid gap-8 py-8 sm:grid-cols-3 sm:gap-0 sm:py-10">
          <div className="sm:pr-8">
            <h2 className="eyebrow">Dining hours</h2>
            <ul className="mt-5 space-y-4 text-sm text-[#7A5C66]">
              {hours.map((row) => (
                <li key={row.days} className="flex flex-col gap-1">
                  <span className="font-medium text-[#36242B]">{row.days}</span>
                  <time className="tabular-nums">{row.time}</time>
                </li>
              ))}
            </ul>
          </div>
          <div className="border-t border-[#F3D5DC] pt-7 sm:border-l sm:border-t-0 sm:px-8 sm:pt-0">
            <h2 className="eyebrow">Find us</h2>
            <address className="mt-5 text-sm not-italic leading-7 text-[#7A5C66]">
              Nakagyo Ward<br />
              Kyoto, Japan
            </address>
          </div>
          <div className="border-t border-[#F3D5DC] pt-7 sm:border-l sm:pt-0 sm:pl-8">
            <h2 className="eyebrow">Explore</h2>
            <ul className="mt-5 space-y-3 text-sm text-[#7A5C66]">
              <li><Link href="/menu" className="transition-colors hover:text-[#A63D56]">The menu</Link></li>
              <li><Link href="/reservation" className="transition-colors hover:text-[#A63D56]">Reserve a table</Link></li>
              <li><Link href="/about" className="transition-colors hover:text-[#A63D56]">Our story</Link></li>
              <li><Link href="/favourites" className="transition-colors hover:text-[#A63D56]">Favourites</Link></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-[#F3D5DC] px-6 py-5 text-center text-[9px] uppercase tracking-[.16em] text-[#7A5C66]">心を込めて · Made with care · © 2026 Sakura no Ma</div>
    </footer>
  );
};

export default Footer;
