import { Link } from "react-router";
import styles from "./Page.module.css";

export function NotFoundPage() {
  return (
    <div className={`${styles.page} ${styles.article}`}>
      <p className={styles.eyebrow}>Page not found</p>
      <h1>We couldn’t find that page.</h1>
      <p className={styles.lede}>The link may be old or the page may have moved.</p>
      <Link className={styles.textLink} to="/">
        Return to the radar
      </Link>
    </div>
  );
}
