import { ReactNode } from "react";
import { QueryProvider } from "./QueryProvider";
import { ThemeSync } from "./ThemeSync";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <QueryProvider>
      <ThemeSync />
      {children}
    </QueryProvider>
  );
}
