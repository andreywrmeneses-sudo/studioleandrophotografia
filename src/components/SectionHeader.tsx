import { Reveal, SplitText } from "./Reveal";

export function SectionHeader({
  index,
  eyebrow,
  title,
  accent,
  text,
  align = "left",
  className = "",
}: {
  index?: string;
  eyebrow?: string;
  title: string;
  /** trecho final do título, na fonte script ciano */
  accent?: string;
  text?: string;
  align?: "left" | "center";
  className?: string;
}) {
  const center = align === "center";

  return (
    <div className={`${center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"} ${className}`}>
      {(index || eyebrow) && (
        <Reveal
          variant="fade"
          className={`flex items-center gap-4 ${center ? "justify-center" : ""}`}
        >
          {index && <span className="eyebrow text-brand">{index}</span>}
          <span className="h-px w-10 bg-current opacity-30" aria-hidden />
          {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        </Reveal>
      )}
      <SplitText
        text={title}
        accent={accent}
        className="text-display mt-6 text-[clamp(2.5rem,5.4vw,4.75rem)] text-foreground"
      />
      {text && (
        <Reveal delay={200}>
          <p
            className={`mt-7 max-w-2xl text-[1.02rem] leading-relaxed text-muted-foreground sm:text-lg ${
              center ? "mx-auto" : ""
            }`}
          >
            {text}
          </p>
        </Reveal>
      )}
    </div>
  );
}
