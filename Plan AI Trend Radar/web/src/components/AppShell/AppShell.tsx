import { NavLink, Outlet } from "react-router";
import styles from "./AppShell.module.css";

export function AppShell() {
  return (
    <div className={styles.site}>
      <a className={styles.skipLink} href="#main-content">
        Skip to content
      </a>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <NavLink className={styles.brand} to="/" aria-label="AI Trend Radar home">
            <span className={styles.mark} aria-hidden="true" />
            <span>AI Trend Radar</span>
          </NavLink>
          <nav className={styles.nav} aria-label="Main navigation">
            <NavLink
              to="/"
              end
              className={({ isActive }) => (isActive ? styles.active : undefined)}
            >
              Radar
            </NavLink>
            <NavLink
              to="/saved"
              className={({ isActive }) => (isActive ? styles.active : undefined)}
            >
              My reading list
            </NavLink>
          </nav>
        </div>
        <div className={styles.tagline}>What’s new in AI, in plain English</div>
      </header>
      <main id="main-content" className={styles.main}>
        <Outlet />
      </main>
      <footer className={styles.footer}>
        <p>Clear signals about how companies are using AI.</p>
      </footer>
    </div>
  );
}
