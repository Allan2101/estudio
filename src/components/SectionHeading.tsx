import type { ReactNode } from "react";

export function SectionHeading({
  eyebrow,
  title,
  accent,
  lead,
  align = "center",
}: {
  eyebrow: string;
  title: string;
  accent: string;
  lead?: ReactNode;
  align?: "center" | "left";
}) {
  return (
    <div className={`section-heading section-heading--${align}`} data-reveal>
      <span className="eyebrow">{eyebrow}</span>
      <h2>
        {title} <em>{accent}</em>
      </h2>
      {lead && <p className="section-heading__lead">{lead}</p>}
    </div>
  );
}
