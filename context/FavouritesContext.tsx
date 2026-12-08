"use client";

import { createContext, useContext, useEffect, useState } from "react";

type FavouritesValue = {
  ids: string[];
  ready: boolean;
  isFavourite: (id: string) => boolean;
  toggle: (id: string) => void;
};

const FavouritesContext = createContext<FavouritesValue | null>(null);
const STORAGE_KEY = "homefinder:favourites";

export function FavouritesProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [ids, setIds] = useState<string[]>([]);
  const [ready, setReady] = useState(false);

  // Load saved hearts once, in the browser
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setIds(JSON.parse(raw));
    } catch {}
    setReady(true);
  }, []);

  // Save whenever they change
  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
    } catch {}
  }, [ids, ready]);

  const toggle = (id: string) =>
    setIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );

  return (
    <FavouritesContext.Provider
      value={{ ids, ready, isFavourite: (id) => ids.includes(id), toggle }}
    >
      {children}
    </FavouritesContext.Provider>
  );
}

export function useFavourites() {
  const ctx = useContext(FavouritesContext);
  if (!ctx) throw new Error("useFavourites must be used inside FavouritesProvider");
  return ctx;
}