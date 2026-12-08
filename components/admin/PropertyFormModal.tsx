"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ImagePlus, Video, X } from "lucide-react";
import { Property, PropertyType } from "@/types";
import { fileToDataUrl } from "@/lib/image";

const inputClass =
  "w-full rounded-xl border border-gray-200 bg-white px-4 py-3.5 text-[15px] outline-none placeholder:text-gray-400 focus:border-brand focus:ring-2 focus:ring-brand/20";

const textareaClass = `${inputClass} font-mono text-sm leading-6`;

const defaultFeatures = ["Water Supply", "Parking", "24/7 Security"];

const defaultAgent = {
  company: "Dipesh Property Services",
  representative: "Dipesh Shrestha",
  phone: "+977 9800000000",
};

// "1,85,00,000" -> 18500000, "2 Cars" -> 2
function digits(value: string) {
  return Number(value.replace(/\D/g, "")) || 0;
}

function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-[13px] font-semibold leading-5 text-gray-900">
        {label}
      </label>
      {children}
      {hint && <p className="text-xs leading-5 text-gray-500">{hint}</p>}
    </div>
  );
}

type Props = {
  property: Property | null; // null = adding a new one
  onClose: () => void;
  onSave: (property: Property) => void;
};

export default function PropertyFormModal({ property, onClose, onSave }: Props) {
  const isEdit = property !== null;

  const [form, setForm] = useState({
    title: property?.title ?? "",
    location: property?.location ?? "",
    price: property ? property.price.toLocaleString("en-IN") : "",
    type: (property?.type ?? "House") as PropertyType,
    beds: property ? String(property.beds) : "",
    baths: property ? String(property.baths) : "",
    area: property ? property.area.toLocaleString("en-US") : "",
    parking: property
      ? `${property.parking} ${property.parking === 1 ? "Car" : "Cars"}`
      : "",
    description: property?.description ?? "",
    fullDescription: property?.fullDescription ?? "",
    nearby: property?.nearby.join(" · ") ?? "",
    features: property?.features.join(", ") ?? "",
    isNew: property?.isNew ?? false,
    videoUrl: property?.video ?? "",
  });
  const [images, setImages] = useState<string[]>(property?.images ?? []);
  const [videoName, setVideoName] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  // Close with the Escape key
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handlePhotos(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    e.target.value = "";
    if (files.length === 0) return;

    setBusy(true);
    setError("");
    try {
      const urls = await Promise.all(files.map((f) => fileToDataUrl(f)));
      setImages((prev) => [...prev, ...urls]);
    } catch {
      setError("One of the photos could not be read. Please try another file.");
    }
    setBusy(false);
  }

  function handleVideoFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setForm({ ...form, videoUrl: URL.createObjectURL(file) });
    setVideoName(file.name);
  }

  const removePhoto = (index: number) =>
    setImages((prev) => prev.filter((_, i) => i !== index));

  const makeCover = (index: number) =>
    setImages((prev) => [prev[index], ...prev.filter((_, i) => i !== index)]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    const price = digits(form.price);
    if (price <= 0) {
      setError("Please enter a valid price.");
      return;
    }
    if (images.length === 0) {
      setError("Please add at least one photo. The first one is the cover.");
      return;
    }

    const features = form.features
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    const nearby = form.nearby
      .split(/[·,]/)
      .map((s) => s.trim())
      .filter(Boolean);

    onSave({
      id: property?.id ?? String(Date.now()),
      title: form.title.trim(),
      type: form.type,
      location: form.location.trim(),
      description: form.description.trim(),
      fullDescription:
        form.fullDescription.trim() || form.description.trim(),
      beds: digits(form.beds),
      baths: digits(form.baths),
      area: digits(form.area),
      parking: digits(form.parking),
      price,
      image: images[0],
      images,
      features: features.length > 0 ? features : defaultFeatures,
      nearby,
      agent: property?.agent ?? defaultAgent,
      isNew: form.isNew,
      video: form.videoUrl.trim() || undefined,
    });
  }

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-gray-900/50 p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={isEdit ? "Edit property" : "Add property"}
        onClick={(e) => e.stopPropagation()}
        className="mx-auto my-8 w-full max-w-2xl rounded-3xl bg-white p-8 shadow-2xl"
      >
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-2xl font-bold text-gray-900">
            {isEdit ? "Edit Property" : "Add Property"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gray-200 bg-surface text-gray-500 hover:bg-gray-100"
          >
            <X size={16} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-5">
          {error && (
            <div className="rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </div>
          )}

          <Field label="Title">
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="e.g. Modern Family House"
              className={inputClass}
              required
            />
          </Field>

          <Field
            label="Location"
            hint="Write it as “Area, City” – the city after the comma becomes a filter in the user dropdown."
          >
            <input
              name="location"
              value={form.location}
              onChange={handleChange}
              placeholder="e.g. Bhaisepati, Lalitpur"
              className={inputClass}
              required
            />
          </Field>

          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Price (NPR)">
              <input
                name="price"
                value={form.price}
                onChange={handleChange}
                inputMode="numeric"
                placeholder="e.g. 1,85,00,000"
                className={inputClass}
                required
              />
            </Field>
            <Field label="Type">
              <select
                name="type"
                value={form.type}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="House">House</option>
                <option value="Apartment">Apartment</option>
                <option value="Villa">Villa</option>
              </select>
            </Field>
            <Field label="Bedrooms">
              <input
                name="beds"
                value={form.beds}
                onChange={handleChange}
                inputMode="numeric"
                placeholder="e.g. 4"
                className={inputClass}
                required
              />
            </Field>
            <Field label="Bathrooms">
              <input
                name="baths"
                value={form.baths}
                onChange={handleChange}
                inputMode="numeric"
                placeholder="e.g. 3"
                className={inputClass}
                required
              />
            </Field>
            <Field label="Area (sq.ft)">
              <input
                name="area"
                value={form.area}
                onChange={handleChange}
                inputMode="numeric"
                placeholder="e.g. 2,450"
                className={inputClass}
                required
              />
            </Field>
            <Field label="Parking">
              <input
                name="parking"
                value={form.parking}
                onChange={handleChange}
                placeholder="e.g. 2 Cars"
                className={inputClass}
              />
            </Field>
          </div>

          <Field label="Short description (shown on the property card)">
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows={3}
              className={textareaClass}
              required
            />
          </Field>

          <Field label="Full description (shown on the detail page)">
            <textarea
              name="fullDescription"
              value={form.fullDescription}
              onChange={handleChange}
              rows={5}
              placeholder="Describe the property in detail..."
              className={textareaClass}
            />
          </Field>

          <Field label="Nearby places">
            <input
              name="nearby"
              value={form.nearby}
              onChange={handleChange}
              placeholder="e.g. Near Nepal Medicity Hospital · Green Valley Residency"
              className={inputClass}
            />
          </Field>

          <Field
            label="Features"
            hint="Leave empty to use the default feature list."
          >
            <input
              name="features"
              value={form.features}
              onChange={handleChange}
              placeholder="Comma separated: Garden, Balcony, 24/7 Security"
              className={inputClass}
            />
          </Field>

          <label className="flex items-center gap-3 text-sm font-semibold text-gray-900">
            <input
              type="checkbox"
              checked={form.isNew}
              onChange={(e) => setForm({ ...form, isNew: e.target.checked })}
              className="h-5 w-5 accent-[#1e4e79]"
            />
            Mark as NEW listing
          </label>

          {/* Photos */}
          <div className="border-t border-gray-200 pt-6">
            <h3 className="text-lg font-bold text-gray-900">Photos</h3>

            <label className="mt-4 flex cursor-pointer items-center justify-center gap-3 rounded-xl border-2 border-dashed border-gray-300 bg-surface px-4 py-5 text-center text-sm font-bold text-brand hover:border-brand">
              <ImagePlus size={20} />
              {busy
                ? "Processing photos..."
                : "Click to add photos (the first one is the cover)"}
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handlePhotos}
                className="hidden"
              />
            </label>

            {images.length > 0 && (
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {images.map((src, i) => (
                  <div
                    key={src.slice(-40) + i}
                    className="relative h-36 overflow-hidden rounded-xl bg-gray-100"
                  >
                    <Image
                      src={src}
                      alt={`Photo ${i + 1}`}
                      fill
                      sizes="200px"
                      className="object-cover"
                    />
                    {i === 0 && (
                      <span className="absolute left-2 top-2 rounded bg-success px-2 py-0.5 text-[10px] font-bold uppercase text-white">
                        Cover
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => removePhoto(i)}
                      aria-label="Remove photo"
                      className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-white text-gray-800 shadow"
                    >
                      <X size={14} />
                    </button>
                    {i !== 0 && (
                      <button
                        type="button"
                        onClick={() => makeCover(i)}
                        className="absolute bottom-2 left-2 rounded-md bg-black/70 px-2.5 py-1 text-[11px] font-bold text-white hover:bg-black/85"
                      >
                        Make cover
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Video */}
          <div className="border-t border-gray-200 pt-6">
            <h3 className="text-lg font-bold text-gray-900">Video</h3>

            <label className="mt-4 flex cursor-pointer items-center justify-center gap-3 rounded-xl border-2 border-dashed border-gray-300 bg-surface px-4 py-5 text-center text-sm font-bold text-brand hover:border-brand">
              <Video size={20} />
              {videoName || "Click to upload a video file"}
              <input
                type="file"
                accept="video/*"
                onChange={handleVideoFile}
                className="hidden"
              />
            </label>

            <div className="mt-4">
              <Field label="...or paste a direct video link (.mp4)">
                <input
                  name="videoUrl"
                  value={form.videoUrl.startsWith("blob:") ? "" : form.videoUrl}
                  onChange={(e) => {
                    setVideoName("");
                    handleChange(e);
                  }}
                  placeholder="https://example.com/video.mp4"
                  className={inputClass}
                />
              </Field>
            </div>
          </div>

          {/* Buttons */}
          <div className="grid grid-cols-2 gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="h-12 rounded-xl border border-gray-200 bg-white text-sm font-bold text-gray-900 hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={busy}
              className="h-12 rounded-xl bg-brand text-sm font-bold text-white shadow-lg shadow-blue-900/20 transition-colors hover:bg-brand-dark disabled:opacity-60"
            >
              {isEdit ? "Save Changes" : "Add Property"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}