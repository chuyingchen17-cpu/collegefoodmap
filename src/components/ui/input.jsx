import { cn } from "@/lib/utils";

export function Input({ className, ...props }) {
  return (
    <input
      className={cn(
        "flex h-11 w-full rounded-2xl border border-stone-200 bg-white/80 px-4 py-2 text-sm text-stone-900 outline-none ring-0 placeholder:text-stone-400 focus:border-stone-300",
        className
      )}
      {...props}
    />
  );
}
