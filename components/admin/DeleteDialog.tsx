"use client";

import { useEffect } from "react";
import { X } from "lucide-react";
import { Property } from "@/types";

type Props = {
  property: Property;
  onCancel: () => void;
  onConfirm: () => void;
};

export default function DeleteDialog({ property, onCancel, onConfirm }: Props) {
  // Close with the Escape key
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCancel();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onCancel]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/50 p-4"
      onClick={onCancel}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Delete property"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-2xl bg-white p-7 shadow-2xl"
      >
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-2xl font-bold text-gray-900">Delete property?</h2>
          <button
            type="button"
            onClick={onCancel}
            aria-label="Close"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gray-200 bg-surface text-gray-500 hover:bg-gray-100"
          >
            <X size={16} />
          </button>
        </div>

        <p className="mt-5 text-[15px] leading-6 text-gray-500">
          &ldquo;{property.title}&rdquo; ({property.location}) will be removed
          from the user site. This cannot be undone.
        </p>

        <div className="mt-7 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="h-12 rounded-xl border border-gray-200 bg-white text-sm font-bold text-gray-900 hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="h-12 rounded-xl bg-danger text-sm font-bold text-white shadow-lg shadow-red-200 hover:bg-red-700"
          >
            Yes, delete
          </button>
        </div>
      </div>
    </div>
  );
}
