import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { AdminShell, AdminButton, Field, inputCls } from "@/components/admin/AdminShell";
import { Modal } from "@/components/admin/Modal";
import { ImageUpload } from "@/components/admin/ImageUpload";
import { useAdmin, uid, type GalleryImage, type GalleryCategory } from "@/lib/admin/store";

export const Route = createFileRoute("/admin/gallery")({ component: GalleryAdmin });

const emptyImg: GalleryImage = { id: "", title: "", image: "", alt: "", categoryId: "", sortOrder: 1, active: true };

function GalleryAdmin() {
  const { data, setData } = useAdmin();
  const [editing, setEditing] = useState<GalleryImage | null>(null);
  const [newCat, setNewCat] = useState("");

  const saveImg = () => {
    if (!editing) return;
    setData((d) => ({
      ...d,
      galleryImages: d.galleryImages.some((i) => i.id === editing.id)
        ? d.galleryImages.map((i) => (i.id === editing.id ? editing : i))
        : [...d.galleryImages, editing],
    }));
    toast.success("Image saved");
    setEditing(null);
  };
  const removeImg = (id: string) => {
    setData((d) => ({ ...d, galleryImages: d.galleryImages.filter((i) => i.id !== id) }));
    toast.success("Deleted");
  };
  const addCat = () => {
    if (!newCat.trim()) return;
    const cat: GalleryCategory = { id: uid(), name: newCat, slug: newCat.toLowerCase().replace(/\s+/g, "-") };
    setData((d) => ({ ...d, galleryCategories: [...d.galleryCategories, cat] }));
    setNewCat("");
    toast.success("Category added");
  };
  const removeCat = (id: string) => {
    setData((d) => ({ ...d, galleryCategories: d.galleryCategories.filter((c) => c.id !== id) }));
  };

  return (
    <AdminShell title="Gallery">
      <div className="mb-6 rounded-xl bg-white p-5 shadow-sm">
        <h3 className="mb-3 font-semibold">Categories</h3>
        <div className="flex flex-wrap gap-2">
          {data.galleryCategories.map((c) => (
            <span key={c.id} className="inline-flex items-center gap-2 rounded-full bg-gray-100 px-3 py-1 text-sm">
              {c.name}
              <button onClick={() => removeCat(c.id)} className="text-red-500 hover:text-red-700">×</button>
            </span>
          ))}
        </div>
        <div className="mt-3 flex gap-2">
          <input className={inputCls} placeholder="New category name" value={newCat} onChange={(e) => setNewCat(e.target.value)} />
          <AdminButton onClick={addCat}><Plus className="h-4 w-4" /> Add</AdminButton>
        </div>
      </div>

      <div className="mb-4 flex justify-end">
        <AdminButton onClick={() => setEditing({ ...emptyImg, id: uid(), categoryId: data.galleryCategories[0]?.id ?? "" })}>
          <Plus className="h-4 w-4" /> Add New Image
        </AdminButton>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {data.galleryImages.map((img) => {
          const cat = data.galleryCategories.find((c) => c.id === img.categoryId);
          return (
            <div key={img.id} className="overflow-hidden rounded-xl bg-white shadow-sm">
              <img src={img.image} alt={img.alt} className="h-40 w-full object-cover" />
              <div className="p-3">
                <div className="flex items-center justify-between">
                  <h4 className="font-medium">{img.title}</h4>
                  <span className="rounded bg-[#C9A227]/15 px-2 py-0.5 text-xs text-[#8a6c10]">{cat?.name ?? "—"}</span>
                </div>
                <div className="mt-3 flex gap-2">
                  <AdminButton variant="ghost" onClick={() => setEditing(img)}><Pencil className="h-4 w-4" /></AdminButton>
                  <AdminButton variant="danger" onClick={() => removeImg(img.id)}><Trash2 className="h-4 w-4" /></AdminButton>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <Modal open={!!editing} onClose={() => setEditing(null)} title="Image Details">
        {editing && (
          <div className="space-y-3">
            <Field label="Title"><input className={inputCls} value={editing.title} onChange={(e) => setEditing({ ...editing, title: e.target.value })} /></Field>
            <ImageUpload
              label="Gallery Image"
              currentImage={editing.image}
              onImageChange={(img) => setEditing({ ...editing, image: img })}
            />
            <div className="grid gap-3 md:grid-cols-2">
              <Field label="Alt Text"><input className={inputCls} value={editing.alt} onChange={(e) => setEditing({ ...editing, alt: e.target.value })} /></Field>
              <Field label="Category">
                <select className={inputCls} value={editing.categoryId} onChange={(e) => setEditing({ ...editing, categoryId: e.target.value })}>
                  {data.galleryCategories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </Field>
              <Field label="Sort Order"><input type="number" className={inputCls} value={editing.sortOrder} onChange={(e) => setEditing({ ...editing, sortOrder: +e.target.value })} /></Field>
              <Field label="Active">
                <label className="mt-2 flex items-center gap-2 text-sm"><input type="checkbox" checked={editing.active} onChange={(e) => setEditing({ ...editing, active: e.target.checked })} /> Show in gallery</label>
              </Field>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <AdminButton variant="ghost" onClick={() => setEditing(null)}>Cancel</AdminButton>
              <AdminButton onClick={saveImg}>Save</AdminButton>
            </div>
          </div>
        )}
      </Modal>
    </AdminShell>
  );
}