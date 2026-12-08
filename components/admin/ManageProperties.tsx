"use client";

import { useState } from "react";
import Image from "next/image";
import { Plus } from "lucide-react";
import { usePropertiesStore } from "@/context/PropertiesContext";
import { formatPrice } from "@/lib/utils";
import { Property } from "@/types";
import DeleteDialog from "./DeleteDialog";
import PropertyFormModal from "./PropertyFormModal";

export default function ManageProperties() {
  const {
    properties,
    ready,
    addProperty,
    updateProperty,
    deleteProperty,
    resetToSample,
  } = usePropertiesStore();

  const [toDelete, setToDelete] = useState<Property | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Property | null>(null);

  const count = properties.length;

  function openAdd() {
    setEditing(null);
    setFormOpen(true);
  }
  function openEdit(p: Property) {
    setEditing(p);
    setFormOpen(true);
  }
  function closeForm() {
    setFormOpen(false);
    setEditing(null);
  }

  return (
    <>
      <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
        Admin panel
      </p>
      <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-gray-900">
        Manage Properties
      </h1>
      <p className="mt-2 text-[15px] text-gray-500">
        {count} {count === 1 ? "property" : "properties"} listed. Prices shown
        here are hidden from users.
      </p>

      <button
        type="button"
        onClick={openAdd}
        className="mt-6 inline-flex h-12 items-center gap-2 rounded-xl bg-brand px-6 text-sm font-bold text-white shadow-lg shadow-blue-900/20 transition-colors hover:bg-brand-dark"
      >
        <Plus size={18} />
        Add Property
      </button>

      {ready && count === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-gray-300 p-12 text-center">
          <p className="font-bold text-gray-900">No properties yet.</p>
          <p className="mt-1 text-sm text-gray-500">
            Click Add Property to create the first one.
          </p>
        </div>
      ) : (
        <ul className="mt-8 divide-y divide-gray-200 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
          {properties.map((p) => (
            <li
              key={p.id}
              className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center"
            >
              <div className="relative h-20 w-32 shrink-0 overflow-hidden rounded-xl bg-gray-100">
                <Image
                  src={p.image}
                  alt={p.title}
                  fill
                  sizes="128px"
                  className="object-cover"
                />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-base font-bold text-gray-900">
                    {p.title}
                  </h2>
                  {p.isNew && (
                    <span className="rounded bg-success px-2 py-0.5 text-[10px] font-bold uppercase text-white">
                      New
                    </span>
                  )}
                  <span className="text-sm text-gray-500">{p.type}</span>
                </div>

                <p className="mt-1 text-[15px] text-gray-900">{p.location}</p>
                <p className="mt-1 text-[15px] font-bold text-brand">
                  {formatPrice(p.price)}
                </p>
                <p className="mt-1 text-sm text-gray-500">
                  {p.beds} Beds · {p.baths} Baths ·{" "}
                  {p.area.toLocaleString("en-US")} sq.ft
                </p>

                <div className="mt-2 flex flex-wrap gap-2">
                  <span className="rounded-md bg-surface px-2 py-1 text-[11px] font-semibold text-gray-600">
                    {p.images.length} {p.images.length === 1 ? "photo" : "photos"}
                  </span>
                  {p.video && (
                    <span className="rounded-md bg-surface px-2 py-1 text-[11px] font-semibold text-gray-600">
                      Video
                    </span>
                  )}
                </div>
              </div>

              <div className="flex shrink-0 gap-2">
                <button
                  type="button"
                  onClick={() => openEdit(p)}
                  className="rounded-xl border border-gray-200 bg-white px-5 py-2.5 text-sm font-bold text-gray-900 hover:bg-gray-50"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => setToDelete(p)}
                  className="rounded-xl border border-red-200 bg-white px-5 py-2.5 text-sm font-bold text-danger hover:bg-red-50"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {/* Temporary helper while building: brings the 5 sample properties back */}
      <button
        type="button"
        onClick={resetToSample}
        className="mt-6 text-xs font-semibold text-gray-400 underline hover:text-gray-600"
      >
        Reset sample data
      </button>

      {formOpen && (
        <PropertyFormModal
          key={editing?.id ?? "new"}
          property={editing}
          onClose={closeForm}
          onSave={(saved) => {
            if (editing) updateProperty(saved);
            else addProperty(saved);
            closeForm();
          }}
        />
      )}

      {toDelete && (
        <DeleteDialog
          property={toDelete}
          onCancel={() => setToDelete(null)}
          onConfirm={() => {
            deleteProperty(toDelete.id);
            setToDelete(null);
          }}
        />
      )}
    </>
  );
}