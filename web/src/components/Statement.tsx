import type { ReactNode } from "react";

interface StatementProps {
  title: string;
  quote: string;
  children?: ReactNode;
}

export default function Statement({ title, quote, children }: StatementProps) {
  return (
    <article className="statement">
      <h3>{title}</h3>
      <div>
        <blockquote>{quote}</blockquote>
        {children}
      </div>
    </article>
  );
}

interface MeaningProps {
  heading: string;
  items: string[];
}

export function Meaning({ heading, items }: MeaningProps) {
  return (
    <div className="meaning">
      <p className="meaning-heading">{heading}</p>
      <ul className="means">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
