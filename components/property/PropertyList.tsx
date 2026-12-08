"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { Property } from "@/types";
import PropertyCard from "./PropertyCard";

export default function PropertyList({
  properties,
}: {
  properties: Property[];
}) {
  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();
  const filtered = properties.filter((p) =>
    `${p.title} ${p.location} ${p.type}`.toLowerCase().includes(q)
  );

  return (
    <>
      {/* Search bar */}
      <div className="relative mt-6">
        <Search
          size={18}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
        />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search property, city or location..."
          className="w-full rounded-xl border border-gray-200 bg-surface py-3.5 pl-12 pr-4 text-[15px] outline-none placeholder:text-gray-400 focus:border-brand focus:ring-2 focus:ring-brand/20"
        />
      </div>

      {/* Heading row */}
      <div className="mt-8 flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-900">Available Properties</h2>
        <span className="text-sm font-semibold text-gray-500">
          {filtered.length} {filtered.length === 1 ? "property" : "properties"}
        </span>
      </div>

      {/* Grid */}
      {filtered.length > 0 ? (
        <div className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      ) : (
        <p className="mt-16 text-center text-gray-500">
          No properties match your search.
        </p>
      )}
    </>
  );
}