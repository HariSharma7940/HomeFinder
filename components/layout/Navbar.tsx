import { Suspense } from "react";
import Link from "next/link";
import { Bell } from "lucide-react";
import Logo from "./Logo";
import NavLinks from "./NavLinks";
import { navLinks } from "@/lib/constants";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-gray-200 bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Logo size="sm" />

        {/* Shown instantly; the active link is highlighted once the URL is known */}
        <Suspense
          fallback={
            <nav className="flex items-center gap-8">
              {navLinks.map((link) => (
                <span
                  key={link.href}
                  className="text-sm font-semibold text-gray-500"
                >
                  {link.label}
                </span>
              ))}
            </nav>
          }
        >
          <NavLinks />
        </Suspense>

        <div className="flex items-center gap-3">
          <Link
            href="/notifications"
            aria-label="Notifications"
            className="relative flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-800 hover:bg-gray-50"
          >
            <Bell size={18} />
            <span className="absolute -right-1 -top-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-red-600 px-1 text-[10px] font-bold text-white">
              3
            </span>
          </Link>
          <Link
            href="/settings"
            aria-label="Profile"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-sm font-bold text-white"
          >
            D
          </Link>
        </div>
      </div>
    </header>
  );
}