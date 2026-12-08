"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Heart } from "lucide-react";
import { useFavourites } from "@/context/FavouritesContext";

type Props = {
  propertyId: string;
  images: string[];
  title: string;
  isNew: boolean;
};

export default function PropertyGallery({
  propertyId,
  images,
  title,
  isNew,
}: Props) {
  const [index, setIndex] = useState(0);
  const { isFavourite, toggle } = useFavourites();
  const liked = isFavourite(propertyId);

  const prev = () => setIndex((i) => (i - 1 + images.length) % images.length);
  const next = () => setIndex((i) => (i + 1) % images.length);

  return (
    <div>
      {/* Main image */}
      <div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-gray-100">
        <Image
          src={images[index]}
          alt={`${title} - photo ${index + 1}`}
          fill
          priority
          sizes="(min-width: 1024px) 66vw, 100vw"
          className="object-cover"
        />

        {isNew && (
          <span className="absolute left-4 top-4 rounded-md bg-success px-3 py-1.5 text-xs font-bold uppercase text-white">
            New Listing
          </span>
        )}

        <button
          type="button"
          onClick={() => toggle(propertyId)}
          aria-label="Save to favourites"
          className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-md"
        >
          <Heart
            size={20}
            className={liked ? "text-red-500" : "text-gray-800"}
            fill={liked ? "currentColor" : "none"}
          />
        </button>

        <button
          type="button"
          onClick={prev}
          aria-label="Previous photo"
          className="absolute left-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white hover:bg-black/70"
        >
          <ChevronLeft size={20} />
        </button>
        <button
          type="button"
          onClick={next}
          aria-label="Next photo"
          className="absolute right-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white hover:bg-black/70"
        >
          <ChevronRight size={20} />
        </button>

        <span className="absolute bottom-4 right-4 rounded-full bg-black/60 px-3 py-1 text-xs font-semibold text-white">
          {index + 1} / {images.length}
        </span>
      </div>

      {/* Thumbnails */}
      <div className="mt-3 flex gap-3">
        {images.map((src, i) => (
          <button
            key={src + i}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Show photo ${i + 1}`}
            className={`relative h-20 w-28 overflow-hidden rounded-lg border-2 transition ${
              i === index
                ? "border-brand"
                : "border-transparent opacity-75 hover:opacity-100"
            }`}
          >
            <Image src={src} alt="" fill sizes="112px" className="object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}