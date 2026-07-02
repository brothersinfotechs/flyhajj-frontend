import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { AdminShell, AdminButton, Field, inputCls } from "@/components/admin/AdminShell";
import { ImageUpload } from "@/components/admin/ImageUpload";
import { useAdmin } from "@/lib/admin/store";

export const Route = createFileRoute("/admin/about")({ component: AboutAdmin });

function AboutAdmin() {
  const { data, setData } = useAdmin();
  const [a, setA] = useState(data.about);

  const save = () => {
    setData((d) => ({ ...d, about: a }));
    toast.success("About section saved");
  };

  return (
    <AdminShell title="About Section">
      <div className="space-y-6">
        <div className="rounded-xl bg-white p-6 shadow-sm">
          <h3 className="mb-4 font-semibold">Content</h3>
          <div className="grid gap-4 md:grid-cols-2">
            <Field label="Heading"><input className={inputCls} value={a.heading} onChange={(e) => setA({ ...a, heading: e.target.value })} /></Field>
            <Field label="Subheading"><input className={inputCls} value={a.subheading} onChange={(e) => setA({ ...a, subheading: e.target.value })} /></Field>
            <Field label="Founded Year"><input className={inputCls} value={a.founded} onChange={(e) => setA({ ...a, founded: e.target.value })} /></Field>
            <ImageUpload
              label="About Section Image"
              currentImage={a.image}
              onImageChange={(img) => setA({ ...a, image: img })}
            />
          </div>
          <div className="mt-4 grid gap-4">
            <Field label="Description"><textarea rows={3} className={inputCls} value={a.description} onChange={(e) => setA({ ...a, description: e.target.value })} /></Field>
            <Field label="Company Story"><textarea rows={3} className={inputCls} value={a.story} onChange={(e) => setA({ ...a, story: e.target.value })} /></Field>
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Mission"><textarea rows={3} className={inputCls} value={a.mission} onChange={(e) => setA({ ...a, mission: e.target.value })} /></Field>
              <Field label="Vision"><textarea rows={3} className={inputCls} value={a.vision} onChange={(e) => setA({ ...a, vision: e.target.value })} /></Field>
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <AdminButton onClick={save}>Save All Changes</AdminButton>
        </div>
      </div>
    </AdminShell>
  );
}