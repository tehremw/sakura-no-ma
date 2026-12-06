"use server";
// Admin-only Server Actions: menu items, tables and user roles.
// Every action starts with requireActor("ADMIN") (re-reads the role from the database).
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireActor } from "@/lib/authz";
import { menuItemBaseSchema, roleSchema, tableSchema } from "@/lib/validation";
import { createMenuItem, deleteMenuItem, updateMenuItem } from "@/lib/services/menu";
import { createTable, deleteTable, updateTable } from "@/lib/services/tables";
import { updateUserRole } from "@/lib/services/users";
import { formToObject, toFormState } from "@/lib/actionErrors";
import type { FormState } from "@/lib/actionState";
import { HttpError } from "@/lib/errors";

function refreshMenuPages(slug?: string) {
  revalidatePath("/");
  revalidatePath("/menu");
  revalidatePath("/admin/menu");
  revalidatePath("/admin");
  if (slug) revalidatePath(`/menu/${slug}`);
}

// Checkboxes are missing from FormData when unticked, so default them to "false"
function withCheckboxes(raw: Record<string, string>): Record<string, string> {
  return { ...raw, isVegetarian: raw.isVegetarian ?? "false", isPopular: raw.isPopular ?? "false" };
}

export async function createMenuItemAction(_prev: FormState, formData: FormData): Promise<FormState> {
  const raw = withCheckboxes(formToObject(formData));
  try {
    await requireActor("ADMIN");
    const input = menuItemBaseSchema.parse(raw);
    const created = await createMenuItem(input);
    refreshMenuPages(created.slug);
  } catch (error) {
    return toFormState(error, raw);
  }
  redirect("/admin/menu"); // outside try/catch: redirect works by throwing
}

export async function updateMenuItemAction(_prev: FormState, formData: FormData): Promise<FormState> {
  const raw = withCheckboxes(formToObject(formData));
  try {
    await requireActor("ADMIN");
    if (!raw.id) throw new HttpError(400, "Missing dish id.");
    const input = menuItemBaseSchema.parse(raw);
    const updated = await updateMenuItem(raw.id, input);
    refreshMenuPages(updated.slug);
    return { ok: true, message: "Dish saved.", values: { ...raw, slug: updated.slug } };
  } catch (error) {
    return toFormState(error, raw);
  }
}

export async function deleteMenuItemAction(_prev: FormState, formData: FormData): Promise<FormState> {
  try {
    await requireActor("ADMIN");
    const removed = await deleteMenuItem(String(formData.get("id") ?? ""));
    refreshMenuPages(removed.slug);
    return { ok: true, message: "Dish deleted." };
  } catch (error) {
    return toFormState(error);
  }
}

export async function createTableAction(_prev: FormState, formData: FormData): Promise<FormState> {
  const raw = { ...formToObject(formData) };
  try {
    await requireActor("ADMIN");
    const input = tableSchema.parse({ ...raw, isActive: raw.isActive ?? "false" });
    await createTable(input);
    revalidatePath("/admin/tables");
    return { ok: true, message: `Table ${input.label} added.` };
  } catch (error) {
    return toFormState(error, raw);
  }
}

export async function updateTableAction(_prev: FormState, formData: FormData): Promise<FormState> {
  const raw = formToObject(formData);
  try {
    await requireActor("ADMIN");
    const input = tableSchema.parse({ ...raw, isActive: raw.isActive ?? "false" });
    await updateTable(raw.id ?? "", input);
    revalidatePath("/admin/tables");
    return { ok: true, message: "Table saved." };
  } catch (error) {
    return toFormState(error, raw);
  }
}

export async function deleteTableAction(_prev: FormState, formData: FormData): Promise<FormState> {
  try {
    await requireActor("ADMIN");
    await deleteTable(String(formData.get("id") ?? ""));
    revalidatePath("/admin/tables");
    return { ok: true, message: "Table deleted." };
  } catch (error) {
    return toFormState(error);
  }
}

export async function updateUserRoleAction(_prev: FormState, formData: FormData): Promise<FormState> {
  try {
    const admin = await requireActor("ADMIN");
    const role = roleSchema.parse(formData.get("role"));
    await updateUserRole(admin.id, String(formData.get("id") ?? ""), role);
    revalidatePath("/admin/users");
    return { ok: true, message: "Role updated." };
  } catch (error) {
    return toFormState(error);
  }
}
