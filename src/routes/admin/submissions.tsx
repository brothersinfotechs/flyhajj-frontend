import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Trash2, Eye, Check } from "lucide-react";
import { toast } from "sonner";
import { AdminShell, AdminButton } from "@/components/admin/AdminShell";
import { Modal } from "@/components/admin/Modal";
import { useAdmin, type Submission } from "@/lib/admin/store";

export const Route = createFileRoute("/admin/submissions")({ component: SubmissionsAdmin });

function SubmissionsAdmin() {
  const { data, setData } = useAdmin();
  const [filter, setFilter] = useState<"all" | "unread" | "read">("all");
  const [view, setView] = useState<Submission | null>(null);

  const filtered = data.submissions.filter((s) =>
    filter === "all" ? true : filter === "unread" ? !s.read : s.read,
  );

  const markRead = (id: string) => {
    setData((d) => ({ ...d, submissions: d.submissions.map((s) => (s.id === id ? { ...s, read: true } : s)) }));
    toast.success("Marked as read");
  };
  const remove = (id: string) => {
    setData((d) => ({ ...d, submissions: d.submissions.filter((s) => s.id !== id) }));
    toast.success("Deleted");
  };

  return (
    <AdminShell title="Form Submissions">
      <div className="mb-4 flex gap-2">
        {(["all", "unread", "read"] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`rounded-lg px-3 py-1.5 text-sm capitalize ${filter === f ? "bg-[#C9A227] text-black font-semibold" : "bg-white text-gray-600 hover:bg-gray-50"}`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="overflow-x-auto rounded-xl bg-white shadow-sm">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-left text-xs uppercase text-gray-500">
            <tr><th className="px-4 py-3">Name</th><th>Email</th><th>Phone</th><th>Subject</th><th>Message</th><th>Date</th><th>Status</th><th className="text-right pr-4">Actions</th></tr>
          </thead>
          <tbody>
            {filtered.map((s) => (
              <tr
                key={s.id}
                onClick={() => setView(s)}
                className={`cursor-pointer border-t hover:bg-gray-50 ${!s.read ? "border-l-4 border-l-[#C9A227]" : ""}`}
              >
                <td className="px-4 py-3 font-medium">{s.name}</td>
                <td>{s.email}</td>
                <td>{s.phone}</td>
                <td>{s.subject}</td>
                <td className="max-w-xs truncate">{s.message}</td>
                <td>{s.date}</td>
                <td><span className={`rounded px-2 py-0.5 text-xs ${s.read ? "bg-gray-100 text-gray-600" : "bg-[#C9A227]/20 text-[#8a6c10]"}`}>{s.read ? "Read" : "Unread"}</span></td>
                <td className="pr-4 text-right" onClick={(e) => e.stopPropagation()}>
                  <div className="flex justify-end gap-1">
                    <AdminButton variant="ghost" onClick={() => setView(s)}><Eye className="h-4 w-4" /></AdminButton>
                    {!s.read && <AdminButton variant="ghost" onClick={() => markRead(s.id)}><Check className="h-4 w-4" /></AdminButton>}
                    <AdminButton variant="danger" onClick={() => remove(s.id)}><Trash2 className="h-4 w-4" /></AdminButton>
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr><td colSpan={8} className="p-8 text-center text-gray-400">No submissions</td></tr>
            )}
          </tbody>
        </table>
      </div>

      <Modal open={!!view} onClose={() => setView(null)} title={view?.subject ?? ""}>
        {view && (
          <div className="space-y-3 text-sm">
            <div className="grid gap-2 md:grid-cols-2">
              <p><span className="font-semibold">Name:</span> {view.name}</p>
              <p><span className="font-semibold">Date:</span> {view.date}</p>
              <p><span className="font-semibold">Email:</span> {view.email}</p>
              <p><span className="font-semibold">Phone:</span> {view.phone}</p>
            </div>
            <div>
              <p className="font-semibold">Message:</p>
              <p className="mt-1 whitespace-pre-wrap rounded-lg bg-gray-50 p-3">{view.message}</p>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              {!view.read && <AdminButton onClick={() => { markRead(view.id); setView({ ...view, read: true }); }}><Check className="h-4 w-4" /> Mark Read</AdminButton>}
              <AdminButton variant="danger" onClick={() => { remove(view.id); setView(null); }}><Trash2 className="h-4 w-4" /> Delete</AdminButton>
            </div>
          </div>
        )}
      </Modal>
    </AdminShell>
  );
}