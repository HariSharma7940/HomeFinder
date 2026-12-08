import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ChevronLeft, MapPin, Phone, Play } from "lucide-react";
import PropertyGallery from "@/components/property/PropertyGallery";
import PropertyMap from "@/components/property/PropertyMap";
import { properties } from "@/data/properties";
import { formatPrice } from "@/lib/utils";

const card = "rounded-2xl border border-gray-200 bg-white p-6 shadow-sm";
const heading = "text-lg font-bold text-gray-900";

async function PropertyDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const property = properties.find((p) => p.id === id);

  if (!property) notFound();

  const specs = [
    { label: "Bedrooms", value: String(property.beds) },
    { label: "Bathrooms", value: String(property.baths) },
    { label: "Area", value: `${property.area.toLocaleString("en-US")} sq.ft` },
    {
      label: "Parking",
      value: `${property.parking} ${property.parking === 1 ? "Car" : "Cars"}`,
    },
  ];

  const areaName = property.location.split(",")[0];
  const phoneLink = `tel:${property.agent.phone.replace(/\s/g, "")}`;

  return (
    <>
      {/* Back header */}
      <Link
        href="/"
        className="inline-flex items-center gap-1 text-lg font-bold text-brand"
      >
        <ChevronLeft size={22} />
        Property Details
      </Link>

      <div className="mt-5 grid gap-8 lg:grid-cols-3">
        {/* LEFT: main content */}
        <div className="space-y-6 lg:col-span-2">
            <PropertyGallery
                propertyId={property.id}
                images={property.images}
                title={property.title}
                isNew={property.isNew}
            />

          {/* Specifications */}
          <section className={card}>
            <h2 className={heading}>Property Specifications</h2>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {specs.map((s) => (
                <div
                  key={s.label}
                  className="rounded-xl border border-gray-200 bg-surface p-4"
                >
                  <p className="text-sm text-gray-500">{s.label}</p>
                  <p className="mt-1 text-lg font-bold text-gray-900">
                    {s.value}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Video (poster only for now) */}
          <section className={card}>
            <h2 className={heading}>Property Video</h2>
            <div className="relative mt-4 aspect-video overflow-hidden rounded-xl">
              <Image
                src={property.images[0]}
                alt={`${property.title} video`}
                fill
                sizes="(min-width: 1024px) 60vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/25">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/90 text-brand shadow-lg">
                  <Play size={26} fill="currentColor" />
                </span>
              </div>
            </div>
          </section>

          {/* Description */}
          <section className={card}>
            <h2 className={heading}>Description</h2>
            <p className="mt-3 leading-7 text-gray-600">
              {property.fullDescription}
            </p>
          </section>

          {/* Features */}
          <section className={card}>
            <h2 className={heading}>Features</h2>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {property.features.map((f) => (
                <span
                  key={f}
                  className="flex items-center gap-1.5 rounded-full border border-gray-200 bg-surface px-3.5 py-2 text-sm font-medium text-gray-800"
                >
                  <Check size={14} className="text-success" />
                  {f}
                </span>
              ))}
            </div>
          </section>

          {/* Location */}
          <section className={card}>
            <h2 className={heading}>Location</h2>
            <div className="mt-4">
              <PropertyMap label={areaName} />
            </div>
            <p className="mt-4 font-bold text-gray-900">{property.location}</p>
            <p className="mt-1 text-sm text-gray-500">
              Nearby: {property.nearby.join(" · ")}
            </p>
          </section>
        </div>

        {/* RIGHT: sticky summary */}
        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <section className={card}>
            <span className="inline-block rounded-md bg-blue-50 px-2.5 py-1 text-[11px] font-bold uppercase text-brand">
              {property.type}
            </span>
            <h1 className="mt-3 text-2xl font-bold text-gray-900">
              {property.title}
            </h1>
            <p className="mt-2 flex items-center gap-1.5 text-gray-500">
              <MapPin size={16} className="text-red-500" />
              {property.location}
            </p>

            <div className="mt-5 flex items-center justify-between rounded-xl bg-surface px-4 py-4">
              <span className="text-xs font-bold uppercase tracking-wider text-gray-500">
                Price
              </span>
              <span className="text-xl font-bold text-brand">
                {formatPrice(property.price)}
              </span>
            </div>
          </section>

          <section className={card}>
            <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
              Listed by
            </p>
            <p className="mt-2 text-lg font-bold text-gray-900">
              {property.agent.company}
            </p>
            <p className="mt-1 text-sm text-gray-600">
              Representative: {property.agent.representative}
            </p>
            <a
              href={phoneLink}
              className="mt-1 inline-block text-sm font-semibold text-brand"
            >
              {property.agent.phone}
            </a>

            <a
              href={phoneLink}
              className="mt-5 flex h-12 items-center justify-center gap-2 rounded-xl bg-success text-sm font-bold text-white transition-colors hover:bg-green-600"
            >
              <Phone size={16} />
              Call Agent
            </a>
          </section>
        </aside>
      </div>
    </>
  );
}

export default function PropertyDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="animate-pulse">
          <div className="h-7 w-48 rounded bg-gray-200" />
          <div className="mt-5 grid gap-8 lg:grid-cols-3">
            <div className="aspect-[16/9] rounded-2xl bg-gray-200 lg:col-span-2" />
            <div className="h-64 rounded-2xl bg-gray-200" />
          </div>
        </div>
      }
    >
      <PropertyDetail params={params} />
    </Suspense>
  );
}