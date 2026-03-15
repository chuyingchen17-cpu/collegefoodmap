import { cn } from "@/lib/utils";

export function Badge({ className, ...props }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full bg-stone-100 px-3 py-1 text-xs font-medium text-stone-700",
        className
      )}
      {...props}
    />
  );
}
