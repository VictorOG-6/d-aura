import { cn } from "@/lib/utils";

export function SectionHeading({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex items-center justify-center gap-4 px-4 text-center",
        className,
      )}
    >
      <span className="hidden h-px max-w-[120px] flex-1 bg-daura-border sm:block" />
      <h2 className="font-serif text-lg tracking-[0.15em] text-daura-burgundy uppercase sm:text-xl">
        {children}
      </h2>
      <span className="hidden h-px max-w-[120px] flex-1 bg-daura-border sm:block" />
    </div>
  );
}