"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { Property } from "@/types";
import { properties as sampleProperties } from "@/data/properties";

type PropertiesValue = {
  properties: Property[];
  ready: boolean;
  addProperty: (property: Property) => void;
  updateProperty: (property: Property) => void;
  deleteProperty: (id: string) => void;
  resetToSample: () => void;
};

const PropertiesContext = createContext<PropertiesValue | null>(null);
const STORAGE_KEY = "homefinder:admin-properties";

export function PropertiesProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [properties, setProperties] = useState<Property[]>(sampleProperties);
  const [ready, setReady] = useState(false);

  // Load saved changes once, in the browser
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setProperties(JSON.parse(raw));
    } catch {}
    setReady(true);
  }, []);

  // Save whenever they change
  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(properties));
    } catch {}
  }, [properties, ready]);

  const value: PropertiesValue = {
    properties,
    ready,
    addProperty: (p) => setProperties((prev) => [p, ...prev]),
    updateProperty: (p) =>
      setProperties((prev) => prev.map((x) => (x.id === p.id ? p : x))),
    deleteProperty: (id) =>
      setProperties((prev) => prev.filter((x) => x.id !== id)),
    resetToSample: () => setProperties(sampleProperties),
  };

  return (
    <PropertiesContext.Provider value={value}>
      {children}
    </PropertiesContext.Provider>
  );
}

export function usePropertiesStore() {
  const ctx = useContext(PropertiesContext);
  if (!ctx) {
    throw new Error("usePropertiesStore must be used inside PropertiesProvider");
  }
  return ctx;
}