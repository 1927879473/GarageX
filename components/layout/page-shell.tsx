import { SiteHeader } from "@/components/layout/site-header";
import { MobileNav } from "@/components/layout/mobile-nav";

export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto min-h-screen max-w-7xl px-4 pb-24 pt-6 sm:px-6 lg:px-8">
        {children}
      </main>
      <MobileNav />
    </>
  );
}
