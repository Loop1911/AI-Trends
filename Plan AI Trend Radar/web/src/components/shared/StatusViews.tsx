import styles from "./StatusViews.module.css";

export function LoadingStories() {
  return (
    <div className={styles.list} aria-label="Loading ideas" aria-busy="true">
      {[0, 1, 2].map((item) => (
        <div className={styles.skeleton} key={item}>
          <span />
          <span />
          <span />
        </div>
      ))}
    </div>
  );
}

export function FriendlyError({ onRetry }: { onRetry?: () => void }) {
  return (
    <div className={styles.error} role="alert">
      <h2>We couldn’t load ideas right now.</h2>
      <p>Check that the backend is running, then try again.</p>
      {onRetry && (
        <button type="button" onClick={onRetry}>
          Try again
        </button>
      )}
    </div>
  );
}
