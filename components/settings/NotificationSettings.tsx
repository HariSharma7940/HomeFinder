"use client";

import { useState } from "react";
import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import Toggle from "@/components/ui/Toggle";

export default function NotificationSettings() {
  const [alertsOn, setAlertsOn] = useState(true);

  return (
    <div className="mx-auto max-w-xl">
      <PageHeader title="Notification Settings" closeHref="/settings" />

      <div className="mt-6 flex items-center justify-between gap-4 rounded-xl border border-gray-200 bg-surface p-5">
        <div>
          <p className="text-base font-bold text-gray-900">New Property Alerts</p>
          <p className="mt-1 text-sm text-gray-500">
            Get notified when a new property is listed.
          </p>
          <p className="mt-3 text-xs font-bold text-brand">
            New property alerts: {alertsOn ? "ON" : "OFF"}
          </p>
        </div>
        <Toggle
          checked={alertsOn}
          onChange={setAlertsOn}
          label="New property alerts"
        />
      </div>

      <Link
        href="/settings"
        className="mt-4 flex h-[50px] w-full items-center justify-center rounded-xl bg-brand text-sm font-bold text-white shadow-md transition-colors hover:bg-brand-dark"
      >
        Done
      </Link>
    </div>
  );
}