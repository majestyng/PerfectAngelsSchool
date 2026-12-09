import {
  EMAIL,
  mapsSearchUrl,
  whatsappUrl,
  type Campus,
} from "../data/content";

interface SchoolContactProps {
  campus: Campus;
  label: string;
}

export default function SchoolContact({ campus, label }: SchoolContactProps) {
  return (
    <article className="contact-card">
      <span className="eyebrow">{label}</span>
      <h3>{campus.name}</h3>
      <dl className="contact-list">
        <dt>Address</dt>
        <dd>
          <a href={mapsSearchUrl(campus.address)} target="_blank" rel="noopener noreferrer">
            {campus.address}
          </a>
        </dd>
        <dt>Phone</dt>
        <dd>
          {campus.phones.map((phone) => (
            <span key={phone} className="phone-row">
              <a href={`tel:${phone}`}>{phone}</a>
              <a
                className="whatsapp-link"
                href={whatsappUrl(phone)}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp
              </a>
            </span>
          ))}
        </dd>
        <dt>Email</dt>
        <dd>
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </dd>
        {campus.facebook && (
          <>
            <dt>Facebook</dt>
            <dd>
              <a href={campus.facebook} target="_blank" rel="noopener noreferrer">
                {campus.facebook}
              </a>
            </dd>
          </>
        )}
        {campus.tiktok && (
          <>
            <dt>TikTok</dt>
            <dd>
              <a href={campus.tiktok} target="_blank" rel="noopener noreferrer">
                {campus.tiktok}
              </a>
            </dd>
          </>
        )}
      </dl>
    </article>
  );
}
