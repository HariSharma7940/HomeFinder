import Navbar from "@/components/layout/Navbar";
import { FavouritesProvider } from "@/context/FavouritesContext";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <FavouritesProvider>
      <div className="min-h-screen bg-white">
        <Navbar />
        <main className="mx-auto max-w-7xl px-6 py-8">{children}</main>
      </div>
    </FavouritesProvider>
  );
}