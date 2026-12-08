import PropertyList from "@/components/property/PropertyList";
import { properties } from "@/data/properties";

export default function DashboardPage() {
  return (
    <>
      <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
        Welcome back
      </p>
      <h1 className="mt-1 text-3xl font-bold text-gray-900">Hello, Dipesh!</h1>
      <p className="mt-1 text-[15px] text-gray-500">Find your next home.</p>

      <PropertyList properties={properties} />
    </>
  );
}