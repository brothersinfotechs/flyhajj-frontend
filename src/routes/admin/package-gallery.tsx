import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import { AdminShell } from "@/components/admin/AdminShell";
import { ImageUpload } from "@/components/admin/ImageUpload";
import { PACKAGE_GALLERY_PLACEHOLDER } from "@/data/packages";
import { useSiteData, type PackageGallerySlot } from "@/context/SiteContext";

export const Route = createFileRoute("/admin/package-gallery")({ component: PackageGalleryAdmin });

const SLOTS: { key: PackageGallerySlot; label: string }[] = [
  { key: "img1", label: "Image 1 — Large Left" },
  { key: "img2", label: "Image 2 — Top Right" },
  { key: "img3", label: "Image 3 — Bottom Right" },
];

function PackageGalleryAdmin() {
  const { packages, updatePackageGallery } = useSiteData();

  const handleChange = (pkgId: string, slot: PackageGallerySlot, img: string) => {
    updatePackageGallery(pkgId, slot, img);
    toast.success(img ? "Image updated ✓" : "Image removed");
  };

  return (
    <AdminShell title="Package Gallery Images">
      <div className="space-y-6">
        <p className="text-sm text-gray-600">
          Upload up to 3 gallery images per package. Empty slots automatically fall back to a
          placeholder on the site. Changes save instantly.
        </p>

        {packages.map((pkg) => {
          const gal = pkg.gallery ?? { img1: "", img2: "", img3: "" };
          return (
            <div key={pkg.id} className="rounded-xl bg-white p-6 shadow-sm">
              <div className="mb-4 flex items-baseline justify-between gap-3">
                <h3 className="font-semibold text-[#1A1A1A]">{pkg.name}</h3>
                <span className="text-xs uppercase tracking-wider text-gray-500">{pkg.type}</span>
              </div>
              <div className="grid gap-4 md:grid-cols-3">
                {SLOTS.map((s) => {
                  const current = gal[s.key];
                  return (
                    <div key={s.key} className="rounded-lg border border-gray-200 p-3">
                      <ImageUpload
                        label={s.label}
                        currentImage={current}
                        onImageChange={(img) => handleChange(pkg.id, s.key, img)}
                        previewClassName="h-32 w-full rounded-md border border-gray-200 object-cover"
                      />
                      {!current && (
                        <div className="mt-2">
                          <span className="mb-1 block text-[11px] text-gray-500">Placeholder shown on site:</span>
                          <img
                            src={PACKAGE_GALLERY_PLACEHOLDER}
                            alt="Placeholder"
                            className="h-16 w-full rounded-md object-cover opacity-60"
                          />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </AdminShell>
  );
}