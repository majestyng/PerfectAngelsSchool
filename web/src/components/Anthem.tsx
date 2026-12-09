import { ANTHEM, ANTHEM_IMAGE } from "../data/content";

export default function Anthem() {
  return (
    <section className="anthem" id="anthem" aria-labelledby="anthem-title">
      <div className="wrap anthem-inner">
        <img className="anthem-image" src={ANTHEM_IMAGE} alt="School anthem" />
        <span className="eyebrow">Our song</span>
        <h2 id="anthem-title">School Anthem</h2>
        <div className="lyrics">
          {ANTHEM.map((verse) => (
            <div className="verse" key={verse.label}>
              <h3>{verse.label}</h3>
              {verse.lines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
