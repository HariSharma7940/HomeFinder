"use client";

import { useState } from "react";
import PageHeader from "@/components/ui/PageHeader";
import { notifications as initial } from "@/data/notifications";

export default function NotificationList() {
  const [items, setItems] = useState(initial);

  const markAllRead = () =>
    setItems((prev) => prev.map((n) => ({ ...n, read: true })));
  const markRead = (id: string) =>
    setItems((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));

  return (
    <div className="mx-auto max-w-xl">
      <PageHeader title="Property Alerts" closeHref="/">
        <button
          type="button"
          onClick={markAllRead}
          className="text-xs font-bold text-brand hover:underline"
        >
          Mark all read
        </button>
      </PageHeader>

      <div className="mt-5 space-y-3">
        {items.map((n) => (
          <button
            key={n.id}
            type="button"
            onClick={() => markRead(n.id)}
            className={`block w-full rounded-xl border px-4 py-3 text-left transition-colors ${
              n.read
                ? "border-gray-200 bg-white"
                : "border-blue-100 bg-blue-50"
            }`}
          >
            <div className="flex items-center justify-between gap-3">
              <span className="flex items-center gap-2 text-sm font-bold text-gray-900">
                {!n.read && (
                  <span className="h-2 w-2 rounded-full bg-brand" />
                )}
                {n.title}
              </span>
              <span className="text-[11px] text-gray-500">{n.tag}</span>
            </div>
            <p className={`mt-1 text-[13px] leading-5 text-gray-500 ${n.read ? "" : "pl-4"}`}>
              {n.message}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
}