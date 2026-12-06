"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import type { FC } from "react";
import FavouritesBadge from "@/components/FavouritesBadge";
import { logoutAction } from "@/app/actions/auth";

const links = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "The menu" },
  { href: "/about", label: "Our story" },
];

const linkClass = "inline-flex items-center gap-2 rounded-full px-3 py-2 text-[10px] font-semibold uppercase tracking-[.13em] text-[#7A5C66] transition-colors hover:bg-[#FCEEF1] hover:text-[#A63D56]";

// The logged-in user (or null). Only used to choose which links to show; the
// pages themselves are protected on the server.
export interface NavUser {
  name: string;
  role: "USER" | "ADMIN" | "STAFF";
}

interface NavbarProps {
  children?: never;
  user: NavUser | null;
}

const Navbar: FC<NavbarProps> = ({ user }) => {
  const accountHref = user?.role === "ADMIN" ? "/admin" : user?.role === "STAFF" ? "/staff" : "/dashboard";
  const accountLabel = user?.role === "ADMIN" ? "Admin" : user?.role === "STAFF" ? "Staff" : "Dashboard";
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === href : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 border-b border-[#F3D5DC] bg-[#FFF9FA]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 sm:px-10">
        <Link href="/" className="group flex min-w-0 items-center gap-3" onClick={() => setMenuOpen(false)}>
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="h-9 w-9 shrink-0"
            fill="#FADCE4"
            stroke="#E86F8A"
            strokeWidth="0.8"
          >
            <path d="M12 11.5C9.6 9 9 5.6 12 2.8c3 2.8 2.4 6.2 0 8.7Z" />
            <path d="M12 11.5C9.6 9 9 5.6 12 2.8c3 2.8 2.4 6.2 0 8.7Z" transform="rotate(72 12 12)" />
            <path d="M12 11.5C9.6 9 9 5.6 12 2.8c3 2.8 2.4 6.2 0 8.7Z" transform="rotate(144 12 12)" />
            <path d="M12 11.5C9.6 9 9 5.6 12 2.8c3 2.8 2.4 6.2 0 8.7Z" transform="rotate(216 12 12)" />
            <path d="M12 11.5C9.6 9 9 5.6 12 2.8c3 2.8 2.4 6.2 0 8.7Z" transform="rotate(288 12 12)" />
            <circle cx="12" cy="12" r="2" fill="#E86F8A" stroke="none" />
          </svg>
          <span className="min-w-0 leading-tight">
            <span className="block font-display text-lg tracking-[.01em] text-[#36242B] sm:text-xl">Sakura no Ma</span>
            <span className="mt-0.5 block text-[9px] tracking-[.12em] text-[#7A5C66]">桜の間 · Kyoto</span>
          </span>
        </Link>

        <button
          type="button"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#F3D5DC] bg-white text-[#36242B] lg:hidden"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="sr-only">{menuOpen ? "Close menu" : "Open menu"}</span>
          <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth="1.5">
            {menuOpen ? <path d="m5 5 10 10M15 5 5 15" /> : <path d="M3 6h14M3 10h14M3 14h14" />}
          </svg>
        </button>

        <nav aria-label="Main navigation" className="hidden lg:block">
          <ul className="flex items-center gap-2 xl:gap-3">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`${linkClass} ${isActive(link.href) ? "bg-[#FCEEF1] text-[#A63D56]" : ""}`}
                  aria-current={isActive(link.href) ? "page" : undefined}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/favourites"
                className={`${linkClass} ${isActive("/favourites") ? "bg-[#FCEEF1] text-[#A63D56]" : ""}`}
                aria-current={isActive("/favourites") ? "page" : undefined}
              >
                Favourites <FavouritesBadge />
              </Link>
            </li>
            {user ? (
              <>
                <li>
                  <Link
                    href={accountHref}
                    className={`${linkClass} ${isActive(accountHref) ? "bg-[#FCEEF1] text-[#A63D56]" : ""}`}
                    aria-current={isActive(accountHref) ? "page" : undefined}
                  >
                    {accountLabel}
                  </Link>
                </li>
                <li>
                  <form action={logoutAction}>
                    <button type="submit" className={linkClass}>Log out</button>
                  </form>
                </li>
              </>
            ) : (
              <>
                <li>
                  <Link href="/login" className={`${linkClass} ${isActive("/login") ? "bg-[#FCEEF1] text-[#A63D56]" : ""}`}>Log in</Link>
                </li>
                <li className="hidden xl:block">
                  <Link href="/register" className={`${linkClass} ${isActive("/register") ? "bg-[#FCEEF1] text-[#A63D56]" : ""}`}>Register</Link>
                </li>
              </>
            )}
            <li>
              <Link href="/reservation" className="inline-flex min-h-10 items-center justify-center rounded-full bg-[#E86F8A] px-5 text-[10px] font-bold uppercase tracking-[.12em] text-[#36242B] shadow-[0_6px_20px_rgba(232,111,138,0.22)] transition-colors hover:bg-[#B74460] hover:text-white">
                Reserve a Table
              </Link>
            </li>
          </ul>
        </nav>
      </div>
      <nav
        id="mobile-navigation"
        aria-label="Mobile navigation"
        className={`${menuOpen ? "grid" : "hidden"} gap-1 border-t border-[#F3D5DC] bg-[#FFF9FA]/95 px-5 pb-5 pt-3 lg:hidden`}
      >
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`${linkClass} w-full justify-start py-3 ${isActive(link.href) ? "bg-[#FCEEF1] text-[#A63D56]" : ""}`}
            aria-current={isActive(link.href) ? "page" : undefined}
            onClick={() => setMenuOpen(false)}
          >
            {link.label}
          </Link>
        ))}
        <Link
          href="/favourites"
          className={`${linkClass} w-full justify-start py-3 ${isActive("/favourites") ? "bg-[#FCEEF1] text-[#A63D56]" : ""}`}
          aria-current={isActive("/favourites") ? "page" : undefined}
          onClick={() => setMenuOpen(false)}
        >
          Favourites <FavouritesBadge />
        </Link>
        {user ? (
          <>
            <Link href={accountHref} className={`${linkClass} w-full justify-start py-3`} onClick={() => setMenuOpen(false)}>
              {accountLabel}
            </Link>
            <form action={logoutAction}>
              <button type="submit" className={`${linkClass} w-full justify-start py-3`}>Log out</button>
            </form>
          </>
        ) : (
          <>
            <Link href="/login" className={`${linkClass} w-full justify-start py-3`} onClick={() => setMenuOpen(false)}>Log in</Link>
            <Link href="/register" className={`${linkClass} w-full justify-start py-3`} onClick={() => setMenuOpen(false)}>Register</Link>
          </>
        )}
        <Link
          href="/reservation"
          className="mt-3 inline-flex min-h-11 items-center justify-center rounded-full bg-[#E86F8A] px-5 text-[10px] font-bold uppercase tracking-[.12em] text-[#36242B] shadow-[0_6px_20px_rgba(232,111,138,0.22)] transition-colors hover:bg-[#B74460] hover:text-white"
          onClick={() => setMenuOpen(false)}
        >
          Reserve a Table
        </Link>
      </nav>
    </header>
  );
};

export default Navbar;
