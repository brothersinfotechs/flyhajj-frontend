import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Plus, Pencil, Trash2, Star } from "lucide-react";
import { toast } from "sonner";
import { AdminShell, AdminButton, Field, inputCls } from "@/components/admin/AdminShell";
import { Modal } from "@/components/admin/Modal";
import { ImageUpload } from "@/components/admin/ImageUpload";
import { useSiteData, type Testimonial } from "@/context/SiteContext";

export const Route = createFileRoute("/admin/testimonials")({ component: TestimonialsAdmin });

type EditForm = Omit<Testimonial, "id"> & { id: number | null };
const emptyForm = (): EditForm => ({
  id: null,
  name: "",
  designation: "",
  company: "",
  review: "",
  rating: 5,
  photo: "",
  isFeatured: false,
  isActive: true,
  sortOrder: 1,
});

function TestimonialsAdmin() {
  const { testimonials, addTestimonial, updateTestimonial, deleteTestimonial } = useSiteData();
  const [editing, setEditing] = useState<EditForm | null>(null);

  const save = () => {
    if (!editing) return;
    if (!editing.name.trim() || !editing.review.trim()) {
      toast.error("Name and review are required");
      return;
    }
    if (editing.id !== null) {
      const { id, ...patch } = editing;
      updateTestimonial(id, patch);
    } else {
      const { id: _id, ...rest } = editing;
      addTestimonial(rest);
    }
    toast.success("Testimonial saved");
    setEditing(null);
  };
  const remove = (id: number) => {
    deleteTestimonial(id);
    toast.success("Deleted");
  };

  return (
    <AdminShell title="Testimonials">
      <div className="mb-4 flex justify-end">
        <AdminButton onClick={() => setEditing(emptyForm())}>
          <Plus className="h-4 w-4" /> Add New Testimonial
        </AdminButton>
      </div>

      <div className="overflow-x-auto rounded-xl bg-white shadow-sm">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-left text-xs uppercase text-gray-500">
            <tr><th className="px-4 py-3">Photo</th><th>Name</th><th>Designation</th><th>Rating</th><th>Featured</th><th>Active</th><th className="text-right pr-4">Actions</th></tr>
          </thead>
          <tbody>
            {testimonials.map((t, i) => (
              <tr key={t.id} className={`border-t ${i % 2 ? "bg-gray-50/50" : ""} hover:bg-[#C9A227]/5`}>
                <td className="px-4 py-3">
                  {t.photo ? (
                    <img src={t.photo} alt="" className="h-10 w-10 rounded-full object-cover" />
                  ) : (
                    <div className="grid h-10 w-10 place-items-center rounded-full bg-[#C9A227] text-white font-semibold">
                      {t.name?.charAt(0)}
                    </div>
                  )}
                </td>
                <td className="font-medium">{t.name}</td>
                <td>{t.designation}</td>
                <td>{"★".repeat(t.rating)}</td>
                <td>{t.isFeatured ? "Yes" : "—"}</td>
                <td><span className={`rounded px-2 py-0.5 text-xs ${t.isActive ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>{t.isActive ? "Active" : "Inactive"}</span></td>
                <td className="pr-4 text-right">
                  <div className="flex justify-end gap-2">
                    <AdminButton variant="ghost" onClick={() => setEditing({ ...t })}><Pencil className="h-4 w-4" /></AdminButton>
                    <AdminButton variant="danger" onClick={() => remove(t.id)}><Trash2 className="h-4 w-4" /></AdminButton>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal open={!!editing} onClose={() => setEditing(null)} title="Testimonial">
        {editing && (
          <div className="space-y-3">
            <div className="grid gap-3 md:grid-cols-2">
              <Field label="Name"><input className={inputCls} value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} /></Field>
              <Field label="Designation"><input className={inputCls} value={editing.designation} onChange={(e) => setEditing({ ...editing, designation: e.target.value })} /></Field>
              <Field label="Company / Location"><input className={inputCls} value={editing.company} onChange={(e) => setEditing({ ...editing, company: e.target.value })} /></Field>
              <div>
                <ImageUpload
                  label="Client Photo"
                  currentImage={editing.photo}
                  onImageChange={(img) => setEditing({ ...editing, photo: img })}
                  previewClassName="h-20 w-20 rounded-full object-cover border border-gray-200"
                />
              </div>
              <Field label="Sort Order"><input type="number" className={inputCls} value={editing.sortOrder} onChange={(e) => setEditing({ ...editing, sortOrder: +e.target.value })} /></Field>
              <Field label="Rating">
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button key={n} type="button" onClick={() => setEditing({ ...editing, rating: n })}>
                      <Star className={`h-6 w-6 ${n <= editing.rating ? "fill-[#C9A227] text-[#C9A227]" : "text-gray-300"}`} />
                    </button>
                  ))}
                </div>
              </Field>
            </div>
            <Field label="Review"><textarea rows={4} className={inputCls} value={editing.review} onChange={(e) => setEditing({ ...editing, review: e.target.value })} /></Field>
            <div className="flex gap-4">
              <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={editing.isFeatured} onChange={(e) => setEditing({ ...editing, isFeatured: e.target.checked })} /> Featured</label>
              <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={editing.isActive} onChange={(e) => setEditing({ ...editing, isActive: e.target.checked })} /> Active</label>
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