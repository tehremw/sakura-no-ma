import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import UserRoleForm from "@/components/UserRoleForm";
import { requirePageActor } from "@/lib/authz";
import { listUsers } from "@/lib/services/users";

export const metadata: Metadata = { title: "Admin · Users" };

export default async function AdminUsersPage() {
  const admin = await requirePageActor("/admin/users", "ADMIN");
  const users = await listUsers(); // select never includes passwordHash
  return (
    <div className="min-h-[70vh]">
      <PageHero eyebrow="お客様 · Users" title="Registered users" subtitle="Promote a user to staff so they can manage today's bookings." />
      <div className="mx-auto max-w-5xl px-5 py-10 sm:px-10 sm:py-16">
        <div className="overflow-x-auto rounded-3xl border border-[#F3D5DC] bg-white">
          <table className="w-full min-w-[36rem] text-left text-sm">
            <thead className="border-b border-[#F3D5DC] text-[10px] uppercase tracking-[.14em] text-[#7A5C66]">
              <tr><th className="px-4 py-3">Name</th><th className="px-4 py-3">Email</th><th className="px-4 py-3">Bookings</th><th className="px-4 py-3">Role</th></tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id} className="border-b border-[#F3D5DC] last:border-0 align-top">
                  <td className="px-4 py-3 font-semibold text-[#36242B]">{u.name}</td>
                  <td className="px-4 py-3 text-[#7A5C66]">{u.email}</td>
                  <td className="px-4 py-3 tabular-nums text-[#7A5C66]">{u._count.reservations}</td>
                  <td className="px-4 py-3"><UserRoleForm id={u.id} role={u.role} disabled={u.id === admin.id} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
