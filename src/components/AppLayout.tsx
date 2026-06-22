"use client";

import { usePathname } from "next/navigation";
import { Header } from "@/components/Header";
import { MobileNav } from "@/components/MobileNav";
import { DesktopSidebar } from "@/components/DesktopSidebar";

export function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const hideSidebar = pathname?.startsWith("/watch") ?? false;

  return (
    <div className="min-h-screen bg-background text-white flex">
      {!hideSidebar && <DesktopSidebar />}
      <div className="flex-1 flex flex-col min-w-0">
        <Header />
        <main
          className={
            hideSidebar
              ? "flex-1"
              : "pb-28 lg:pb-6 flex-1"
          }
        >
          {children}
        </main>
      </div>
      <MobileNav />
    </div>
  );
}