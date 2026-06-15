"use client";

import { Header } from "@/components/Header";
import { MobileNav } from "@/components/MobileNav";

export function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-white">
      <Header />
      <main className="pb-20">
        {children}
      </main>
      <MobileNav />
    </div>
  );
}
