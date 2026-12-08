"use client";

import { useFavourites } from "@/context/FavouritesContext";
import Image from "next/image";
import Link from "next/link";
import {
  Bath,
  BedDouble,
  ChevronRight,
  Heart,
  Lock,
  MapPin,
  PanelTop,
} from "lucide-react";
import { Property } from "@/types";

export default function PropertyCard({ property }: { property: Property }) {
    const { isFavourite, toggle } = useFavourites();
    const liked = isFavourite(property.id);

  return (
    <article className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
      {/* Photo */}
      <div className="relative aspect-[2/1] overflow-hidden">
        <Image
          src={property.image}
          alt={property.title}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />

        {property.isNew && (
          <span className="absolute left-3 top-3 rounded-md bg-success px-2.5 py-1 text-[11px] font-bold uppercase text-white">
            New
          </span>
        )}

        <span className="absolute bottom-3 left-3 rounded-md bg-black/70 px-2.5 py-1 text-[11px] font-bold uppercase text-white">
          {property.type}
        </span>

        <button
          type="button"
          onClick={() => toggle(property.id)}
          aria-label="Save to favourites"
          className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-md"
        >
          <Heart
            size={18}
            className={liked ? "text-red-500" : "text-gray-800"}
            fill={liked ? "currentColor" : "none"}
          />
        </button>
      </div>

      {/* Details */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-[17px] font-bold leading-snug text-gray-900">
            {property.title}
          </h3>
          <span className="flex shrink-0 items-center gap-1.5 rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-bold text-brand">
            <Lock size={12} />
            Enquire for Price
            <ChevronRight size={14} />
          </span>
        </div>

        <p className="mt-2 flex items-center gap-1.5 text-sm text-gray-500">
          <MapPin size={15} className="text-red-500" />
          {property.location}
        </p>

        <p className="mt-3 line-clamp-2 text-sm leading-6 text-gray-500">
          {property.description}
        </p>

        <div className="mt-4 flex items-center gap-2.5 rounded-lg bg-surface px-3 py-2.5 text-xs font-semibold text-gray-800">
          <span className="flex items-center gap-1.5">
            <BedDouble size={14} className="text-gray-500" />
            {property.beds} Beds
          </span>
          <span className="text-gray-300">·</span>
          <span className="flex items-center gap-1.5">
            <Bath size={14} className="text-gray-500" />
            {property.baths} Baths
          </span>
          <span className="text-gray-300">·</span>
          <span className="flex items-center gap-1.5">
            <PanelTop size={14} className="text-gray-500" />
            {property.area.toLocaleString("en-US")} sq.ft
          </span>
        </div>

        <Link
          href={`/properties/${property.id}`}
          className="mt-4 flex h-11 w-full items-center justify-center rounded-xl bg-brand text-sm font-bold text-white transition-colors hover:bg-brand-dark"
        >
          Show More
        </Link>
      </div>
    </article>
  );
}