import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { AdminShell, AdminButton, Field, inputCls } from "@/components/admin/AdminShell";
import { Modal } from "@/components/admin/Modal";
import { ImageUpload } from "@/components/admin/ImageUpload";
import { useAdmin, uid, type HeroSlide } from "@/lib/admin/store";

export const Route = createFileRoute("/admin/hero")({ component: HeroAdmin });

const empty: HeroSlide = { id: "", image: "", arabic: "", heading1: "", heading2: "", description: "", button1: "", button2: "" };

function HeroAdmin() {
  const { data, setData } = useAdmin();
  const [editing, setEditing] = useState<HeroSlide | null>(null);

  const save = () => {
    if (!editing) return;
    setData((d) => {
      const exists = d.hero.some((s) => s.id === editing.id);
      return { ...d, hero: exists ? d.hero.map((s) => (s.id === editing.id ? editing : s)) : [...d.hero, editing] };
    });
    toast.success("Slide saved");
    setEditing(null);
  };

  const remove = (id: string) => {
    setData((d) => ({ ...d, hero: d.hero.filter((s) => s.id !== id) }));
    toast.success("Slide deleted");
  };

  return (
    <AdminShell title="Hero Slider">
      <div className="mb-4 flex justify-end">
        <AdminButton onClick={() => setEditing({ ...empty, id: uid() })}>
          <Plus className="h-4 w-4" /> Add New Slide
        </AdminButton>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {data.hero.map((slide) => (
          <div key={slide.id} className="overflow-hidden rounded-xl bg-white shadow-sm">
            <img src={slide.image} alt="" className="h-40 w-full object-cover" />
            <div className="p-4">
              <p className="text-sm text-[#C9A227]">{slide.arabic}</p>
              <h3 className="mt-1 font-semibold">{slide.heading1} {slide.heading2}</h3>
              <p className="mt-1 line-clamp-2 text-sm text-gray-600">{slide.description}</p>
              <div className="mt-3 flex gap-2">
                <AdminButton variant="ghost" onClick={() => setEditing(slide)}>
                  <Pencil className="h-4 w-4" /> Edit
                </AdminButton>
                <AdminButton variant="danger" onClick={() => remove(slide.id)}>
                  <Trash2 className="h-4 w-4" /> Delete
                </AdminButton>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Modal open={!!editing} onClose={() => setEditing(null)} title="Edit Slide">
        {editing && (
          <div className="space-y-3">
            <ImageUpload
              label="Slide Background Image"
              currentImage={editing.image}
              onImageChange={(img) => setEditing({ ...editing, image: img })}
            />
            <Field label="Arabic Text">
              <input className={inputCls} value={editing.arabic} onChange={(e) => setEditing({ ...editing, arabic: e.target.value })} />
            </Field>
            <div className="grid gap-3 md:grid-cols-2">
              <Field label="Heading Line 1">
                <input className={inputCls} value={editing.heading1} onChange={(e) => setEditing({ ...editing, heading1: e.target.value })} />
              </Field>
              <Field label="Heading Line 2">
                <input className={inputCls} value={editing.heading2} onChange={(e) => setEditing({ ...editing, heading2: e.target.value })} />
              </Field>
            </div>
            <Field label="Description">
              <textarea className={inputCls} rows={3} value={editing.description} onChange={(e) => setEditing({ ...editing, description: e.target.value })} />
            </Field>
            <div className="grid gap-3 md:grid-cols-2">
              <Field label="Button 1 Text">
                <input className={inputCls} value={editing.button1} onChange={(e) => setEditing({ ...editing, button1: e.target.value })} />
              </Field>
              <Field label="Button 2 Text">
                <input className={inputCls} value={editing.button2} onChange={(e) => setEditing({ ...editing, button2: e.target.value })} />
              </Field>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <AdminButton variant="ghost" onClick={() => setEditing(null)}>Cancel</AdminButton>
              <AdminButton onClick={save}>Save Slide</AdminButton>
            </div>
          </div>
        )}
      </Modal>
    </AdminShell>
  );
}