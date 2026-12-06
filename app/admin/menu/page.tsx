import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import ButtonLink from "@/components/ButtonLink";
import ConfirmActionForm from "@/components/ConfirmActionForm";
import { smallButtonClass } from "@/components/formStyles";
import { deleteMenuItemAction } from "@/app/actions/admin";
import { requirePageActor } from "@/lib/authz";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = { title: "Admin · Menu" };

export default async function AdminMenuPage() {
  await requirePageActor("/admin/menu", "ADMIN");
  const items = await prisma.menuItem.findMany({
    orderBy: [{ position: "asc" }, { name: "asc" }],
    select: { id: true, slug: true, name: true, price: true, isPopular: true, isVegetarian: true, category: { select: { name: true } } },
  });
  return (
    <div className="min-h-[70vh]">
      <PageHero eyebrow="お品書き · Menu" title="Manage the menu" subtitle={`${items.length} dishes`} />
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-10 sm:py-16">
        <div className="mb-6"><ButtonLink href="/admin/menu/new">Add a dish</ButtonLink></div>
        <div className="overflow-x-auto rounded-3xl border border-[#F3D5DC] bg-white">
          <table className="w-full min-w-[40rem] text-left text-sm">
            <thead className="border-b border-[#F3D5DC] text-[10px] uppercase tracking-[.14em] text-[#7A5C66]">
              <tr><th className="px-4 py-3">Dish</th><th className="px-4 py-3">Category</th><th className="px-4 py-3">Price</th><th className="px-4 py-3">Tags</th><th className="px-4 py-3">Actions</th></tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id} className="border-b border-[#F3D5DC] last:border-0 align-top">
                  <td className="px-4 py-3 font-semibold text-[#36242B]">{item.name}</td>
                  <td className="px-4 py-3 text-[#7A5C66]">{item.category.name}</td>
                  <td className="px-4 py-3 tabular-nums text-[#7A5C66]">Rs. {item.price.toLocaleString("en-US")}</td>
                  <td className="px-4 py-3 text-xs text-[#7A5C66]">{[item.isPopular && "popular", item.isVegetarian && "vegetarian"].filter(Boolean).join(", ") || "-"}</td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap items-start gap-2">
                      <Link href={`/admin/menu/${item.id}`} className={smallButtonClass}>Edit</Link>
                      <ConfirmActionForm action={deleteMenuItemAction} fields={{ id: item.id }} label="Delete" confirmLabel="Yes, delete" />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
