import Link from "next/link";
import Logo from "@/components/layout/Logo";
import { PropertiesProvider } from "@/context/PropertiesContext";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <PropertiesProvider>
      <div className="min-h-screen bg-white">
        <header className="border-b border-gray-200 bg-white">
          <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
            <div className="flex items-center gap-3">
              <Logo size="sm" />
              <span className="rounded-md bg-brand px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                Admin
              </span>
            </div>

            <div className="flex items-center gap-3">
              <Link
                href="/"
                className="rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-bold text-gray-900 hover:bg-gray-50"
              >
                View user site
              </Link>
              <Link
                href="/login"
                className="rounded-xl border border-red-200 bg-white px-4 py-2.5 text-sm font-bold text-danger hover:bg-red-50"
              >
                Logout
              </Link>
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-6xl px-6 py-8">{children}</main>
      </div>
    </PropertiesProvider>
  );
}