import { homeWork } from '../content/home';
import { Button } from '../shared/ui/Button';

type RetryProps = { onRetry: () => void; isRetrying: boolean };

export function ProjectsLoading() {
  return (
    <div className="projects-loading">
      <p className="status" role="status">
        {homeWork.loading}
      </p>
      <div className="projects-skeleton" aria-hidden="true">
        <div className="skeleton skeleton-lead" />
        <div className="skeleton-lines">
          <div className="skeleton skeleton-line skeleton-line-wide" />
          <div className="skeleton skeleton-line" />
        </div>
        <div className="skeleton-products">
          <div className="skeleton skeleton-product" />
          <div className="skeleton skeleton-product" />
        </div>
        <div className="skeleton-list">
          {[0, 1, 2, 3, 4, 5].map((item) => (
            <div className="skeleton skeleton-row" key={item} />
          ))}
        </div>
      </div>
    </div>
  );
}

export function ProjectsError({ onRetry, isRetrying }: RetryProps) {
  return (
    <div className="project-state project-state--error" role="alert">
      <p className="project-state-text">{homeWork.error}</p>
      <Button className="button-secondary" onClick={onRetry} disabled={isRetrying} aria-busy={isRetrying}>
        {isRetrying ? homeWork.reloading : homeWork.reload}
      </Button>
    </div>
  );
}

export function ProjectsEmpty({ onRetry, isRetrying }: RetryProps) {
  return (
    <div className="project-state">
      <p className="project-state-text">{homeWork.empty}</p>
      <Button className="button-secondary" onClick={onRetry} disabled={isRetrying} aria-busy={isRetrying}>
        {isRetrying ? homeWork.reloading : homeWork.reload}
      </Button>
    </div>
  );
}
