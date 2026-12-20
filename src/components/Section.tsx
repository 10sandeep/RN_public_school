import type { ReactNode } from "react";

type Tone = "white" | "mist" | "navy";

const tones: Record<Tone, string> = {
  white: "bg-white",
  mist: "bg-mist",
  navy: "bg-navy text-white",
};

export function Section({
  id,
  tone = "white",
  children,
}: {
  id: string;
  tone?: Tone;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className={`py-[clamp(52px,6.5vw,96px)] gutter ${tones[tone]}`}
    >
      <div className="mx-auto max-w-300">{children}</div>
    </section>
  );
}

export function Pill({
  children,
  onDark = false,
}: {
  children: ReactNode;
  onDark?: boolean;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-4 py-1.5 text-sm leading-tight font-semibold ${
        onDark ? "bg-white/10 text-sun" : "bg-butter text-bronze"
      }`}
    >
      {children}
    </span>
  );
}

export function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="text-[clamp(31px,3.7vw,46px)] tracking-[-0.01em]">
      {children}
    </h2>
  );
}

export function SectionHeading({
  label,
  title,
  text,
  onDark = false,
}: {
  label: string;
  title: string;
  text?: string;
  onDark?: boolean;
}) {
  return (
    <div className="mb-[clamp(28px,3.6vw,50px)] grid justify-items-center gap-3 text-center">
      <Pill onDark={onDark}>{label}</Pill>
      <SectionTitle>{title}</SectionTitle>
      {text && (
        <p className={`max-w-[40em] ${onDark ? "text-haze" : "text-muted"}`}>
          {text}
        </p>
      )}
    </div>
  );
}
