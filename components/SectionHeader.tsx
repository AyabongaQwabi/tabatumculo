interface SectionHeaderProps {
  index: string;
  label: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export function SectionHeader({
  index,
  label,
  title,
  description,
  align = "left",
}: SectionHeaderProps) {
  const centered = align === "center";

  return (
    <header className={`mb-14 md:mb-16 ${centered ? "text-center" : ""}`}>
      <div
        className={`mb-4 flex items-center gap-4 ${centered ? "justify-center" : ""}`}
      >
        <span className="font-body text-xs font-medium tracking-[0.35em] text-neon-pink/80">
          {index}
        </span>
        <span className={`neon-line ${centered ? "w-16" : "w-12"}`} aria-hidden />
        <span className="font-body text-xs tracking-[0.35em] text-rose/70 uppercase">
          {label}
        </span>
      </div>
      <h2 className="font-display text-5xl leading-[0.95] tracking-[0.04em] text-bone uppercase md:text-7xl">
        {title}
      </h2>
      {description && (
        <p
          className={`mt-5 max-w-xl font-editorial text-lg leading-relaxed text-bone/75 md:text-xl ${
            centered ? "mx-auto" : ""
          }`}
        >
          {description}
        </p>
      )}
    </header>
  );
}
