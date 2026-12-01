import { useEffect, useMemo, useState } from "react";
import { getTrends } from "../api/client";
import { StoryCard } from "../components/StoryCard/StoryCard";
import { FriendlyError, LoadingStories } from "../components/shared/StatusViews";
import { usePersonalisation } from "../hooks/usePersonalisation";
import type { TrendSummary } from "../types/trends";
import styles from "./Page.module.css";

export function SavedPage() {
  const [tab, setTab] = useState<"saved" | "understood">("saved");
  const [topics, setTopics] = useState<TrendSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const { saved, understood } = usePersonalisation();

  useEffect(() => {
    getTrends()
      .then(setTopics)
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, []);

  const visible = useMemo(() => {
    const ids = tab === "saved" ? saved : understood;
    return topics.filter((topic) => ids.includes(topic.id));
  }, [saved, tab, topics, understood]);

  return (
    <div className={`${styles.page} ${styles.article}`}>
      <p className={styles.eyebrow}>Your collection</p>
      <h1>My reading list</h1>
      <p className={styles.lede}>
        Save useful ideas here and keep track of the ones you already understand.
      </p>
      <div className={styles.tabs} role="tablist" aria-label="Reading list">
        <button
          type="button"
          role="tab"
          aria-selected={tab === "saved"}
          className={tab === "saved" ? styles.selectedTab : undefined}
          onClick={() => setTab("saved")}
        >
          Saved for later
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "understood"}
          className={tab === "understood" ? styles.selectedTab : undefined}
          onClick={() => setTab("understood")}
        >
          I understand these
        </button>
      </div>
      {loading && <LoadingStories />}
      {error && <FriendlyError />}
      {!loading && !error && visible.length > 0 && (
        <div role="tabpanel">
          {visible.map((topic) => (
            <StoryCard key={topic.id} topic={topic} isNewSinceVisit={false} />
          ))}
        </div>
      )}
      {!loading && !error && visible.length === 0 && (
        <div className={styles.emptyState} role="tabpanel">
          <h2>{tab === "saved" ? "Nothing saved yet" : "No understood ideas yet"}</h2>
          <p>
            {tab === "saved"
              ? "Tap Save for later on any idea."
              : "Tap I understand this when an idea feels clear."}
          </p>
        </div>
      )}
    </div>
  );
}
