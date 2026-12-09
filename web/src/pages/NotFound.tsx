import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="not-found">
      <div className="wrap">
        <span className="eyebrow">Error 404</span>
        <h1>Page not found</h1>
        <p className="lead">The page you are looking for has moved or does not exist.</p>
        <Link className="btn btn-solid" to="/">
          Back to home
        </Link>
      </div>
    </section>
  );
}
