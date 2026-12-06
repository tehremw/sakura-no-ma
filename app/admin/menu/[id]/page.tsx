import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import MenuItemForm from "@/components/MenuItemForm";
import { updateMenuItemAction } from "@/app/actions/admin";
import { requirePageActor } from "@/lib/authz";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = { title: "Admin · Edit dish" };

export default async function EditDishPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await requirePageActor(`/admin/menu/${id}`, "ADMIN");
  const item = await prisma.menuItem.findUnique({
    where: { id },
    select: { id: true, slug: true, name: true, japaneseName: true, description: true, price: true, image: true, ingredients: true, isVegetarian: true, isPopular: true, category: { select: { name: true } } },
  });
  if (!item) notFound();
  return (
    <div className="min-h-[70vh]">
      <PageHero eyebrow="編集 · Edit" title={item.name} />
      <div className="mx-auto max-w-3xl px-5 py-10 sm:px-10 sm:py-16">
        <MenuItemForm uploadEnabled={Boolean(process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_API_SECRET)} action={updateMenuItemAction} submitLabel="Save dish" initial={{ ...item, category: item.category.name }} />
      </div>
    </div>
  );
}
