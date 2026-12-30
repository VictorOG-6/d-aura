export function PolicyHero({
  label,
  title,
  updated,
  description,
}: {
  label: string;
  title: string;
  updated: string;
  description: string;
}) {
  return (
    <div className="relative overflow-hidden border-b border-daura-border bg-daura-cream">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{ background: "var(--gradient-primary)" }}
      />
      <div
        className="pointer-events-none absolute -top-32 -right-32 h-[420px] w-[420px] rounded-full opacity-[0.12] blur-[80px]"
        style={{ background: "var(--gradient-blur)" }}
      />
      <div className="fluid-width max-w-8xl relative mx-auto px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <span
          className="text-primary mb-5 inline-flex items-center rounded-full px-3.5 py-1 text-[0.67rem] font-bold tracking-[0.18em] uppercase"
          style={{ background: "var(--gradient-primary-faded)" }}
        >
          {label}
        </span>
        <h1 className="mb-3 font-serif text-[clamp(2rem,5vw,3.25rem)] leading-[1.08] font-semibold tracking-tight text-daura-burgundy">
          {title}
        </h1>
        <p className="text-[#8E8E93] mb-4 text-[0.75rem] font-semibold tracking-[0.12em] uppercase">
          {updated}
        </p>
        <p className="text-secondary max-w-[520px] text-[1.02rem] leading-[1.74]">
          {description}
        </p>
      </div>
    </div>
  );
}

export function PolicyList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-col gap-2">
      {items.map((item) => (
        <li
          key={item}
          className="border-border text-secondary hover:bg-muted hover:text-primary flex items-start gap-3 rounded-xl border bg-white px-4 py-3 text-[0.93rem] shadow-sm transition-colors"
        >
          <span className="bg-primary mt-[0.48rem] h-1.5 w-1.5 shrink-0 rounded-full" />
          {item}
        </li>
      ))}
    </ul>
  );
}
