import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import MenuItemForm from "@/components/MenuItemForm";
import { createMenuItemAction } from "@/app/actions/admin";
import { requirePageActor } from "@/lib/authz";

export const metadata: Metadata = { title: "Admin · Add dish" };

export default async function NewDishPage() {
  await requirePageActor("/admin/menu/new", "ADMIN");
  return (
    <div className="min-h-[70vh]">
      <PageHero eyebrow="新しい一品 · New dish" title="Add a dish" />
      <div className="mx-auto max-w-3xl px-5 py-10 sm:px-10 sm:py-16">
        <MenuItemForm uploadEnabled={Boolean(process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_API_SECRET)} action={createMenuItemAction} submitLabel="Add dish" />
      </div>
    </div>
  );
}
