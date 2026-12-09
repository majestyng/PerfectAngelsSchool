import type { ReactNode } from "react";

interface PageHeaderProps {
  title: ReactNode;
  lead?: string;
  eyebrow?: string;
}

export default function PageHeader({ title, lead, eyebrow }: PageHeaderProps) {
  return (
    <section className="page-head">
      <div className="wrap">
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h1>{title}</h1>
        {lead && <p className="lead">{lead}</p>}
      </div>
    </section>
  );
}
