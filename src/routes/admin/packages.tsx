import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Plus, Pencil, Trash2, X } from "lucide-react";
import { toast } from "sonner";
import { AdminShell, AdminButton, Field, inputCls } from "@/components/admin/AdminShell";
import { Modal } from "@/components/admin/Modal";
import { ImageUpload } from "@/components/admin/ImageUpload";
import { useAdmin, uid, type AdminPackage } from "@/lib/admin/store";

export const Route = createFileRoute("/admin/packages")({ component: PackagesAdmin });

const empty: AdminPackage = {
  id: "", name: "", description: "", price: "", priceLabel: "per person", duration: "",
  featured: false, badge: "", ctaText: "Book Now", ctaLink: "/contact",
  sortOrder: 1, active: true, features: [], image: "",
};

function PackagesAdmin() {
  const { data, setData } = useAdmin();
  const [editing, setEditing] = useState<AdminPackage | null>(null);

  const save = () => {
    if (!editing) return;
    setData((d) => ({
      ...d,
      packages: d.packages.some((p) => p.id === editing.id)
        ? d.packages.map((p) => (p.id === editing.id ? editing : p))
        : [...d.packages, editing],
    }));
    toast.success("Package saved");
    setEditing(null);
  };
  const remove = (id: string) => {
    setData((d) => ({ ...d, packages: d.packages.filter((p) => p.id !== id) }));
    toast.success("Package deleted");
  };

  return (
    <AdminShell title="Packages">
      <div className="mb-4 flex justify-end">
        <AdminButton onClick={() => setEditing({ ...empty, id: uid() })}>
          <Plus className="h-4 w-4" /> Add New Package
        </AdminButton>
      </div>

      <div className="overflow-x-auto rounded-xl bg-white shadow-sm">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-left text-xs uppercase text-gray-500">
            <tr><th className="px-4 py-3">Name</th><th>Price</th><th>Featured</th><th>Status</th><th className="text-right pr-4">Actions</th></tr>
          </thead>
          <tbody>
            {data.packages.map((p, i) => (
              <tr key={p.id} className={`border-t ${i % 2 ? "bg-gray-50/50" : ""} hover:bg-[#C9A227]/5`}>
                <td className="px-4 py-3 font-medium">{p.name}</td>
                <td>{p.price}</td>
                <td>{p.featured ? <span className="rounded bg-[#C9A227]/20 px-2 py-0.5 text-xs text-[#8a6c10]">{p.badge || "Featured"}</span> : "—"}</td>
                <td><span className={`rounded px-2 py-0.5 text-xs ${p.active ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>{p.active ? "Active" : "Inactive"}</span></td>
                <td className="pr-4 text-right">
                  <div className="flex justify-end gap-2">
                    <AdminButton variant="ghost" onClick={() => setEditing(p)}><Pencil className="h-4 w-4" /></AdminButton>
                    <AdminButton variant="danger" onClick={() => remove(p.id)}><Trash2 className="h-4 w-4" /></AdminButton>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal open={!!editing} onClose={() => setEditing(null)} title="Package Details">
        {editing && (
          <div className="space-y-3">
            <div className="grid gap-3 md:grid-cols-2">
              <Field label="Name"><input className={inputCls} value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} /></Field>
              <Field label="Duration"><input className={inputCls} value={editing.duration} onChange={(e) => setEditing({ ...editing, duration: e.target.value })} /></Field>
              <Field label="Price"><input className={inputCls} value={editing.price} onChange={(e) => setEditing({ ...editing, price: e.target.value })} /></Field>
              <Field label="Price Label"><input className={inputCls} value={editing.priceLabel} onChange={(e) => setEditing({ ...editing, priceLabel: e.target.value })} /></Field>
              <Field label="Badge Text"><input className={inputCls} value={editing.badge} onChange={(e) => setEditing({ ...editing, badge: e.target.value })} /></Field>
              <Field label="Sort Order"><input type="number" className={inputCls} value={editing.sortOrder} onChange={(e) => setEditing({ ...editing, sortOrder: +e.target.value })} /></Field>
              <Field label="CTA Text"><input className={inputCls} value={editing.ctaText} onChange={(e) => setEditing({ ...editing, ctaText: e.target.value })} /></Field>
              <Field label="CTA Link"><input className={inputCls} value={editing.ctaLink} onChange={(e) => setEditing({ ...editing, ctaLink: e.target.value })} /></Field>
            </div>
            <Field label="Description"><textarea rows={2} className={inputCls} value={editing.description} onChange={(e) => setEditing({ ...editing, description: e.target.value })} /></Field>
            <ImageUpload
              label="Package Cover Image"
              currentImage={editing.image}
              onImageChange={(img) => setEditing({ ...editing, image: img })}
            />
            <div className="flex gap-4">
              <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={editing.featured} onChange={(e) => setEditing({ ...editing, featured: e.target.checked })} /> Featured</label>
              <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={editing.active} onChange={(e) => setEditing({ ...editing, active: e.target.checked })} /> Active</label>
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">Features</span>
                <AdminButton onClick={() => setEditing({ ...editing, features: [...editing.features, { id: uid(), text: "", included: true }] })}>
                  <Plus className="h-4 w-4" /> Add
                </AdminButton>
              </div>
              <div className="space-y-2">
                {editing.features.map((f) => (
                  <div key={f.id} className="flex items-center gap-2">
                    <input className={inputCls} value={f.text} onChange={(e) => setEditing({ ...editing, features: editing.features.map((x) => x.id === f.id ? { ...x, text: e.target.value } : x) })} />
                    <label className="flex shrink-0 items-center gap-1 text-xs">
                      <input type="checkbox" checked={f.included} onChange={(e) => setEditing({ ...editing, features: editing.features.map((x) => x.id === f.id ? { ...x, included: e.target.checked } : x) })} />
                      Included
                    </label>
                    <button type="button" onClick={() => setEditing({ ...editing, features: editing.features.filter((x) => x.id !== f.id) })} className="rounded p-1 text-red-500 hover:bg-red-50">
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <AdminButton variant="ghost" onClick={() => setEditing(null)}>Cancel</AdminButton>
              <AdminButton onClick={save}>Save</AdminButton>
            </div>
          </div>
        )}
      </Modal>
    </AdminShell>
  );
}