"use client";

import { Heart } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import PropertyCard from "@/components/property/PropertyCard";
import { useFavourites } from "@/context/FavouritesContext";
import { properties } from "@/data/properties";

export default function FavouritesList() {
  const { ids, ready } = useFavourites();
  const saved = properties.filter((p) => ids.includes(p.id));

  return (
    <div className="mx-auto max-w-5xl">
      <PageHeader title="My Favourites" closeHref="/settings" />

      {!ready ? null : saved.length === 0 ? (
        <div className="mt-20 flex flex-col items-center text-center">
          <Heart size={40} className="text-gray-400" />
          <p className="mt-4 text-base font-bold text-gray-900">
            No favourite properties yet.
          </p>
          <p className="mt-1 text-sm text-gray-500">
            Tap the heart icon on a property to save it here.
          </p>
        </div>
      ) : (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {saved.map((p) => (
            <PropertyCard key={p.id} property={p} />
          ))}
        </div>
      )}
    </div>
  );
}