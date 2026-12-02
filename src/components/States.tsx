export const Loading = () => <div className="state" role="progressbar" aria-label="Loading"><span className="spinner" />Loading…</div>;

export const ErrorState = ({ message, onRetry }: { message: string; onRetry?: () => void }) => (
  <div className="state error" role="alert">
    <p>Could not load data: {message}. Check that the API is running on port 3001.</p>
    {onRetry && <button className="btn" onClick={onRetry}>Try again</button>}
  </div>
);

export const Empty = ({ message, children }: { message: string; children?: React.ReactNode }) => (
  <div className="state"><p>{message}</p>{children}</div>
);
