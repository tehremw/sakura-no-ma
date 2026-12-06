import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ConfirmActionForm from "@/components/ConfirmActionForm";
import { NewTableForm, TableRowForm } from "@/components/TableForms";
import { deleteTableAction } from "@/app/actions/admin";
import { requirePageActor } from "@/lib/authz";
import { listTables } from "@/lib/services/tables";

export const metadata: Metadata = { title: "Admin · Tables" };

export default async function AdminTablesPage() {
  await requirePageActor("/admin/tables", "ADMIN");
  const tables = await listTables();
  return (
    <div className="min-h-[70vh]">
      <PageHero eyebrow="お席 · Tables" title="Manage tables" subtitle="Bookings are assigned to the smallest free table that fits the party." />
      <div className="mx-auto max-w-4xl space-y-6 px-5 py-10 sm:px-10 sm:py-16">
        <NewTableForm />
        <ul className="space-y-3">
          {tables.map((t) => (
            <li key={t.id} className="flex flex-wrap items-start justify-between gap-3 rounded-3xl border border-[#F3D5DC] bg-white p-4">
              <TableRowForm table={t} />
              <div className="flex items-center gap-3 text-xs text-[#7A5C66]">
                <span>{t._count.reservations} bookings</span>
                <ConfirmActionForm action={deleteTableAction} fields={{ id: t.id }} label="Delete" confirmLabel="Yes, delete" />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
