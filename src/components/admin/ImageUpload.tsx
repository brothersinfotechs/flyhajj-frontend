import { useState } from "react";
import { Upload, Link as LinkIcon, X } from "lucide-react";

type Props = {
  currentImage?: string;
  onImageChange: (img: string) => void;
  label?: string;
  previewClassName?: string;
};

// Compress to max 1200px width, JPEG quality 0.8. Keeps PNG for transparency.
async function compressImage(file: File): Promise<string> {
  const dataUrl = await new Promise<string>((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(r.result as string);
    r.onerror = reject;
    r.readAsDataURL(file);
  });
  return new Promise<string>((resolve) => {
    const img = new Image();
    img.onload = () => {
      const maxW = 1200;
      const scale = Math.min(1, maxW / img.width);
      const w = Math.round(img.width * scale);
      const h = Math.round(img.height * scale);
      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d");
      if (!ctx) return resolve(dataUrl);
      ctx.drawImage(img, 0, 0, w, h);
      const isPng = file.type === "image/png";
      resolve(canvas.toDataURL(isPng ? "image/png" : "image/jpeg", 0.8));
    };
    img.onerror = () => resolve(dataUrl);
    img.src = dataUrl;
  });
}

export function ImageUpload({ currentImage, onImageChange, label = "Upload Image", previewClassName }: Props) {
  const [tab, setTab] = useState<"upload" | "url">("upload");
  const [urlInput, setUrlInput] = useState("");
  const [loading, setLoading] = useState(false);
  const preview = currentImage || "";

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      alert("Please select an image file");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      alert("Image must be under 5MB");
      return;
    }
    setLoading(true);
    try {
      const compressed = await compressImage(file);
      onImageChange(compressed);
    } finally {
      setLoading(false);
      e.target.value = "";
    }
  };

  const useUrl = () => {
    if (!urlInput.trim()) return;
    onImageChange(urlInput.trim());
    setUrlInput("");
  };

  const inputId = `imgup-${label.replace(/\s+/g, "-")}-${Math.random().toString(36).slice(2, 7)}`;

  return (
    <div className="space-y-2">
      <span className="block text-sm font-medium text-gray-700">{label}</span>
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setTab("upload")}
          className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs transition-colors ${
            tab === "upload" ? "border-[#C9A227] bg-[#C9A227] text-black" : "border-[#C9A227]/40 bg-white text-gray-700"
          }`}
        >
          <Upload className="h-3.5 w-3.5" /> Upload File
        </button>
        <button
          type="button"
          onClick={() => setTab("url")}
          className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs transition-colors ${
            tab === "url" ? "border-[#C9A227] bg-[#C9A227] text-black" : "border-[#C9A227]/40 bg-white text-gray-700"
          }`}
        >
          <LinkIcon className="h-3.5 w-3.5" /> Image URL
        </button>
      </div>

      {tab === "upload" ? (
        <>
          <input id={inputId} type="file" accept="image/*" onChange={handleFile} className="hidden" />
          <label
            htmlFor={inputId}
            className="flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-[#C9A227] p-5 text-center text-sm text-gray-600 transition hover:bg-[#FFF8E7]"
          >
            <Upload className="mb-1 h-5 w-5 text-[#C9A227]" />
            <span className="font-medium">{loading ? "Processing…" : "Click to select image"}</span>
            <span className="text-xs text-gray-500">JPG, PNG, WEBP — Max 5MB</span>
          </label>
        </>
      ) : (
        <div className="flex gap-2">
          <input
            type="text"
            value={urlInput}
            onChange={(e) => setUrlInput(e.target.value)}
            placeholder="https://example.com/image.jpg"
            className="flex-1 rounded-md border border-gray-300 px-3 py-1.5 text-sm outline-none focus:border-[#C9A227] focus:ring-2 focus:ring-[#C9A227]/30"
          />
          <button
            type="button"
            onClick={useUrl}
            className="rounded-md bg-[#C9A227] px-3 py-1.5 text-sm font-medium text-black hover:bg-[#b08e1f]"
          >
            Use URL
          </button>
        </div>
      )}

      {preview && (
        <div className="space-y-2">
          <img
            src={preview}
            alt="Preview"
            className={previewClassName || "h-32 w-full rounded-lg border border-gray-200 object-cover"}
          />
          <button
            type="button"
            onClick={() => onImageChange("")}
            className="inline-flex items-center gap-1 rounded-md bg-red-500 px-2.5 py-1 text-xs font-medium text-white hover:bg-red-600"
          >
            <X className="h-3 w-3" /> Remove Image
          </button>
        </div>
      )}
    </div>
  );
}

export default ImageUpload;