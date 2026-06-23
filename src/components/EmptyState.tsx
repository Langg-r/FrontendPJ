import { cn } from "@/lib/utils";

interface EmptyStateProps {
  title: string;
  description?: string;
  icon?: React.ReactNode;
  action?: React.ReactNode;
}

export function EmptyState({ title, description, icon, action, className }: EmptyStateProps & { className?: string }) {
  return (
    <div className={cn("flex flex-col items-center justify-center rounded-base border-2 border-dashed border-border bg-secondary-background/50 px-4 py-16 text-center", className)}>
      {icon && (
        <div className="mb-4 inline-flex size-16 items-center justify-center rounded-base border-2 border-border bg-main text-main-foreground shadow-shadow">
          {icon}
        </div>
      )}
      <h3 className="mb-2 text-xl font-heading text-foreground">{title}</h3>
      {description && (
        <p className="mb-6 max-w-md text-foreground/70">{description}</p>
      )}
      {action}
    </div>
  );
}
