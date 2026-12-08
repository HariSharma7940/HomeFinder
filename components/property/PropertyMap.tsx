import { MapPin } from "lucide-react";

export default function PropertyMap({ label }: { label: string }) {
  return (
    <div className="relative h-56 overflow-hidden rounded-xl bg-[#e4eaf3]">
      {/* "Roads" */}
      <div className="absolute left-[38%] top-0 h-full w-9 bg-white" />
      <div className="absolute left-0 top-[52%] h-9 w-full bg-white" />
      <div className="absolute left-[12%] top-0 h-full w-2 rotate-12 bg-white/70" />
      <div className="absolute right-[15%] top-0 h-full w-2 -rotate-6 bg-white/70" />

      {/* Pin */}
      <div className="absolute left-[41%] top-[48%] flex -translate-x-1/2 -translate-y-1/2 flex-col items-center">
        <MapPin size={34} className="text-red-500" fill="currentColor" />
        <span className="mt-1 rounded-md bg-gray-900 px-2.5 py-1 text-xs font-semibold text-white">
          {label}
        </span>
      </div>

      <span className="absolute bottom-3 right-3 rounded bg-white/90 px-2 py-1 text-[10px] font-bold tracking-wider text-gray-500">
        MAP PREVIEW
      </span>
    </div>
  );
}