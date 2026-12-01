import { usePersonalisation } from "../../hooks/usePersonalisation";
import styles from "./StickyActions.module.css";

export function StickyActions({ topicId }: { topicId: string }) {
  const { isSaved, isUnderstood, toggleSaved, toggleUnderstood } = usePersonalisation();
  const saved = isSaved(topicId);
  const understood = isUnderstood(topicId);

  return (
    <aside className={styles.bar} aria-label="Reading actions">
      <button
        type="button"
        className={saved ? styles.active : undefined}
        aria-pressed={saved}
        onClick={() => toggleSaved(topicId)}
      >
        <span aria-hidden="true">{saved ? "◆" : "◇"}</span>
        {saved ? "Saved for later" : "Save for later"}
      </button>
      <button
        type="button"
        className={understood ? styles.active : undefined}
        aria-pressed={understood}
        onClick={() => toggleUnderstood(topicId)}
      >
        <span aria-hidden="true">{understood ? "✓" : "○"}</span>
        {understood ? "Understood" : "I understand this"}
      </button>
    </aside>
  );
}
