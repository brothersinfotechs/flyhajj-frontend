import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { AdminShell, AdminButton, Field, inputCls } from "@/components/admin/AdminShell";
import { ImageUpload } from "@/components/admin/ImageUpload";
import { useAdmin } from "@/lib/admin/store";

export const Route = createFileRoute("/admin/settings")({ component: SettingsAdmin });

function SettingsAdmin() {
  const { data, setData } = useAdmin();
  const [s, setS] = useState(data.settings);

  const save = () => {
    setData((d) => ({ ...d, settings: s }));
    toast.success("Settings saved");
  };

  return (
    <AdminShell title="Site Settings">
      <div className="space-y-6">
        <div className="rounded-xl bg-white p-6 shadow-sm">
          <h3 className="mb-4 font-semibold">General</h3>
          <div className="grid gap-4 md:grid-cols-2">
            <Field label="Site Name"><input className={inputCls} value={s.siteName} onChange={(e) => setS({ ...s, siteName: e.target.value })} /></Field>
            <Field label="Tagline"><input className={inputCls} value={s.tagline} onChange={(e) => setS({ ...s, tagline: e.target.value })} /></Field>
            <Field label="Meta Title"><input className={inputCls} value={s.metaTitle} onChange={(e) => setS({ ...s, metaTitle: e.target.value })} /></Field>
            <ImageUpload
              label="Favicon"
              currentImage={s.favicon}
              onImageChange={(img) => setS({ ...s, favicon: img })}
              previewClassName="h-12 w-12 rounded object-contain bg-[#1A1A1A] p-1 border border-gray-200"
            />
            <ImageUpload
              label="Site Logo"
              currentImage={s.logo}
              onImageChange={(img) => setS({ ...s, logo: img })}
              previewClassName="h-16 w-auto rounded bg-[#1A1A1A] p-2 border border-gray-200"
            />
          </div>
          <div className="mt-4">
            <Field label="Meta Description"><textarea rows={3} className={inputCls} value={s.metaDescription} onChange={(e) => setS({ ...s, metaDescription: e.target.value })} /></Field>
          </div>
        </div>

        <div className="rounded-xl bg-white p-6 shadow-sm">
          <h3 className="mb-4 font-semibold">Social Links</h3>
          <div className="grid gap-4 md:grid-cols-3">
            <Field label="Facebook"><input className={inputCls} value={s.facebook} onChange={(e) => setS({ ...s, facebook: e.target.value })} /></Field>
            <Field label="YouTube"><input className={inputCls} value={s.youtube} onChange={(e) => setS({ ...s, youtube: e.target.value })} /></Field>
            <Field label="Instagram"><input className={inputCls} value={s.instagram} onChange={(e) => setS({ ...s, instagram: e.target.value })} /></Field>
          </div>
        </div>

        <div className="flex justify-end">
          <AdminButton onClick={save}>Save Settings</AdminButton>
        </div>
      </div>
    </AdminShell>
  );
}