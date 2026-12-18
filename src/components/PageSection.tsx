import type { ReactNode } from "react";
import { Link } from "react-router-dom";

interface PageSectionProps {
  eyebrow: string;
  title: string;
  lede: string;
  backTo: string;
  backLabel: string;
  children?: ReactNode;
}

// Shared page frame: section label, title, description, optional content, then a back link.
export function PageSection({
  eyebrow,
  title,
  lede,
  backTo,
  backLabel,
  children,
}: PageSectionProps) {
  return (
    <section>
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      <p className="lede">{lede}</p>
      {children}
      <p className="back-row">
        <Link to={backTo}>{backLabel}</Link>
      </p>
    </section>
  );
}
