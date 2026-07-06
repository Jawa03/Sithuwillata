import { useRef, useState, type ReactNode } from "react";
import { api } from "./api";

/* Small form primitives shared by the dashboard editors, styled to match the brand. */

export function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-brand-charcoal/50">
        {label}
      </span>
      {children}
    </label>
  );
}

const inputClass =
  "w-full rounded-xl border border-brand-charcoal/10 bg-white px-4 py-2.5 text-sm text-brand-charcoal placeholder:text-brand-charcoal/35 focus:outline-none focus:ring-2 focus:ring-brand-yellow";

export function TextInput(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={`${inputClass} ${props.className ?? ""}`} />;
}

export function TextArea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      rows={3}
      {...props}
      className={`${inputClass} resize-y ${props.className ?? ""}`}
    />
  );
}

export function SelectInput(props: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return <select {...props} className={`${inputClass} ${props.className ?? ""}`} />;
}

/**
 * Image field: shows the current image, lets the admin upload a replacement
 * from their device (stored on the server) or paste a URL/path directly.
 */
export function ImagePicker({
  value,
  onChange,
}: {
  value: string;
  onChange: (url: string) => void;
}) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  const handleFile = async (file: File | undefined) => {
    if (!file) return;
    setError("");
    setUploading(true);
    try {
      onChange(await api.upload(file));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Upload failed");
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  };

  return (
    <div>
      <div className="flex items-start gap-3">
        <div className="h-20 w-28 shrink-0 overflow-hidden rounded-xl border border-brand-charcoal/10 bg-brand-cream">
          {value ? (
            <img src={value} alt="" className="h-full w-full object-cover" />
          ) : (
            <div className="flex h-full items-center justify-center text-[10px] text-brand-charcoal/40">
              No image
            </div>
          )}
        </div>
        <div className="min-w-0 flex-1 space-y-2">
          <TextInput
            value={value}
            placeholder="/images/... or /uploads/..."
            onChange={(e) => onChange(e.target.value)}
          />
          <button
            type="button"
            disabled={uploading}
            onClick={() => fileRef.current?.click()}
            className="rounded-full bg-brand-charcoal px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-brand-charcoal-deep disabled:opacity-50"
          >
            {uploading ? "Uploading…" : "Upload image"}
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => handleFile(e.target.files?.[0])}
          />
        </div>
      </div>
      {error && <p className="mt-2 text-xs font-medium text-red-600">{error}</p>}
    </div>
  );
}

/** Card wrapper for each editable list item, with move / delete controls. */
export function ItemCard({
  title,
  index,
  total,
  onMove,
  onDelete,
  children,
}: {
  title: string;
  index: number;
  total: number;
  onMove: (dir: -1 | 1) => void;
  onDelete: () => void;
  children: ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-brand-charcoal/10 bg-white p-5">
      <div className="mb-4 flex items-center justify-between gap-3">
        <p className="truncate text-sm font-semibold text-brand-charcoal">
          {index + 1}. {title || "Untitled"}
        </p>
        <div className="flex shrink-0 items-center gap-1">
          <IconButton label="Move up" disabled={index === 0} onClick={() => onMove(-1)}>
            ↑
          </IconButton>
          <IconButton
            label="Move down"
            disabled={index === total - 1}
            onClick={() => onMove(1)}
          >
            ↓
          </IconButton>
          <IconButton label="Delete" danger onClick={onDelete}>
            ✕
          </IconButton>
        </div>
      </div>
      {children}
    </div>
  );
}

function IconButton({
  label,
  danger,
  disabled,
  onClick,
  children,
}: {
  label: string;
  danger?: boolean;
  disabled?: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      disabled={disabled}
      onClick={onClick}
      className={`flex h-8 w-8 items-center justify-center rounded-lg text-sm font-semibold transition-colors disabled:opacity-30 ${
        danger
          ? "bg-red-50 text-red-600 hover:bg-red-100"
          : "bg-brand-cream text-brand-charcoal hover:bg-brand-cream-deep"
      }`}
    >
      {children}
    </button>
  );
}

export function AddButton({ onClick, children }: { onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full rounded-2xl border-2 border-dashed border-brand-charcoal/15 py-4 text-sm font-semibold text-brand-charcoal/60 transition-colors hover:border-brand-yellow hover:text-brand-yellow-deep"
    >
      + {children}
    </button>
  );
}
