// Reusable loading spinner component shown while fetching API data
function Loader({ message = 'Loading...' }) {
  return (
    <div className="loader-wrapper" role="status" aria-live="polite">
      <div className="loader-spinner" aria-hidden="true" />
      <p className="loader-text">{message}</p>
    </div>
  );
}

export default Loader;
