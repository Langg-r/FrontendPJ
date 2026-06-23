"use client";

import { usePathname } from "next/navigation";
import { Header } from "@/components/Header";
import { MobileNav } from "@/components/MobileNav";
import { DesktopSidebar } from "@/components/DesktopSidebar";

export function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const hideSidebar = pathname?.startsWith("/watch") ?? false;

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      {!hideSidebar && <DesktopSidebar />}
      <div className="flex min-w-0 flex-1 flex-col">
        <Header />
        <main className={hideSidebar ? "flex-1" : "flex-1 pb-28 lg:pb-6"}>
          {children}
        </main>
      </div>
      <MobileNav />
    </div>
  );
}
