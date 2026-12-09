interface MottoProps {
  children?: string;
}

export default function Motto({ children = "BELIEVE • ACHIEVE • SUCCEED" }: MottoProps) {
  return (
    <section className="motto" aria-label="Motto">
      <div className="wrap">
        <p>{children}</p>
      </div>
    </section>
  );
}
