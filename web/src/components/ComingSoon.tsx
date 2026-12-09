interface ComingSoonProps {
  title: string;
  items?: string[];
  note?: string;
  id?: string;
}

export default function ComingSoon({ title, items, note = "Details coming soon.", id }: ComingSoonProps) {
  return (
    <article className="feature-card" id={id}>
      <h3>{title}</h3>
      {items && items.length > 0 && (
        <ul className="chips">
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
      <p className="feature-note">{note}</p>
    </article>
  );
}
