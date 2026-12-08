import Link from "next/link";
import { Bell, ChevronRight, Heart, User } from "lucide-react";
import { currentUser } from "@/data/user";

const menu = [
  { href: "/settings/profile", label: "Edit Profile", icon: User },
  { href: "/favourites", label: "My Favourites", icon: Heart },
  { href: "/settings/notifications", label: "Notification Settings", icon: Bell },
];

export default function SettingsPage() {
  return (
    <div className="mx-auto max-w-xl">
      <div className="mt-4 text-center">
        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-brand text-4xl font-bold text-white shadow-lg ring-4 ring-white">
          {currentUser.name.charAt(0)}
        </div>
        <h1 className="mt-4 text-2xl font-bold text-gray-900">
          {currentUser.name}
        </h1>
        <p className="mt-1 text-[15px] text-gray-500">{currentUser.email}</p>
      </div>

      <div className="mt-8 divide-y divide-gray-200 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
        {menu.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className="flex items-center justify-between px-5 py-4 hover:bg-gray-50"
          >
            <span className="flex items-center gap-4 text-[15px] font-semibold text-gray-900">
              <Icon size={18} className="text-gray-500" />
              {label}
            </span>
            <ChevronRight size={18} className="text-gray-400" />
          </Link>
        ))}
      </div>

      <Link
        href="/login"
        className="mt-5 flex h-[50px] w-full items-center justify-center rounded-xl bg-danger text-sm font-bold text-white shadow-md transition-colors hover:bg-red-700"
      >
        Logout
      </Link>
    </div>
  );
}