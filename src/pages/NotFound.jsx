import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <section className="container not-found-page">
      <div className="not-found-card">
        <span className="not-found-code">404</span>
        <h1 className="not-found-title">Page Not Found</h1>
        <p className="not-found-message">
          Sorry, we couldn&apos;t find the page you were looking for. It may
          have been moved or the link might be incorrect.
        </p>
        <Link to="/" className="btn btn-primary btn-lg">
          Back to Home
        </Link>
      </div>
    </section>
  );
}

export default NotFound;
