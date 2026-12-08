import Logo from "@/components/layout/Logo";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="flex min-h-screen justify-center bg-white px-4 pb-12 pt-14">
      <div className="w-full max-w-[480px] [&:has([data-page=login])]:mt-[114px]">
        <Logo className="justify-center" />
        {children}
      </div>
    </main>
  );
}