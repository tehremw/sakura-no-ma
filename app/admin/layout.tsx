// Admin area guard + sub-navigation. This layout re-checks the role on the server
// (proxy.ts is only the first layer).
import Link from "next/link";
import { requirePageActor } from "@/lib/authz";

const items = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/menu", label: "Menu" },
  { href: "/admin/reservations", label: "Reservations" },
  { href: "/admin/tables", label: "Tables" },
  { href: "/admin/users", label: "Users" },
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await requirePageActor("/admin", "ADMIN");
  return (
    <>
      <nav aria-label="Admin sections" className="border-b border-[#F3D5DC] bg-white">
        <ul className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-5 py-3 sm:px-10">
          {items.map((item) => (
            <li key={item.href} className="shrink-0">
              <Link href={item.href} className="inline-flex items-center rounded-full px-3 py-2 text-[10px] font-semibold uppercase tracking-[.13em] text-[#7A5C66] transition-colors hover:bg-[#FCEEF1] hover:text-[#A63D56]">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      {children}
    </>
  );
}
