export default function Loading() {
  return (
    <div className="container section-stack route-loading" role="status" aria-live="polite">
      <span className="sr-only">Loading portfolio content…</span>

      <div className="panel loading-panel loading-panel-hero" aria-hidden="true">
        <div className="loading-marker skeleton-block" />
        <div className="loading-copy">
          <span className="skeleton-line skeleton-line-label" />
          <span className="skeleton-line skeleton-line-heading" />
          <span className="skeleton-line skeleton-line-text" />
          <span className="skeleton-line skeleton-line-text skeleton-line-short" />
          <div className="loading-actions">
            <span className="skeleton-block skeleton-pill" />
            <span className="skeleton-block skeleton-pill" />
          </div>
        </div>
      </div>

      <div className="panel loading-panel" aria-hidden="true">
        <div className="loading-copy">
          <span className="skeleton-line skeleton-line-label" />
          <span className="skeleton-line skeleton-line-heading skeleton-line-short" />
        </div>
        <div className="loading-grid">
          <span className="skeleton-block skeleton-card" />
          <span className="skeleton-block skeleton-card" />
          <span className="skeleton-block skeleton-card" />
        </div>
      </div>
    </div>
  );
}
