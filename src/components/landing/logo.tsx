type MarkProps = {
  className?: string;
  title?: string;
};

export function Mark({ className = "size-9", title }: MarkProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} role={title ? "img" : undefined} aria-hidden={title ? undefined : true}>
      {title ? <title>{title}</title> : null}
      <rect width="32" height="32" rx="8" fill="var(--color-paper)" />
      <path
        d="M7 24.5V9.5L16 17.5 25 9.5v15"
        fill="none"
        stroke="var(--color-navy)"
        strokeWidth="1.7"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <path
        d="M8.5 20.2h3.2l1.4-3 1.8 4.4 1.3-2.6H23.5"
        fill="none"
        stroke="var(--color-signal)"
        strokeWidth="1.5"
        strokeLinejoin="round"
        strokeLinecap="round"
        className="trace"
      />
    </svg>
  );
}

export function Wordmark({ tone = "light" }: { tone?: "light" | "dark" }) {
  const name = tone === "light" ? "text-white" : "text-ink";
  const sub = tone === "light" ? "text-mist" : "text-gray";
  return (
    <span className="flex items-center gap-3">
      <Mark className="size-9 shrink-0" />
      <span className="flex flex-col leading-none">
        <span className={`font-display text-2xl tracking-tight ${name}`}>Marlow</span>
        <span className={`mt-1 text-xs font-medium tracking-widest uppercase ${sub}`}>Clinical</span>
      </span>
    </span>
  );
}
