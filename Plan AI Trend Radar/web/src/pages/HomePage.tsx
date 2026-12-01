import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useMemo, useState } from "react";
import { getDigest, getTrends } from "../api/client";
import { BubbleField } from "../components/BubbleField/BubbleField";
import { DigestStack } from "../components/DigestStack/DigestStack";
import { FilterChips, type TrendFilter } from "../components/FilterChips/FilterChips";
import { StoryCard } from "../components/StoryCard/StoryCard";
import { FriendlyError, LoadingStories } from "../components/shared/StatusViews";
import { usePersonalisation } from "../hooks/usePersonalisation";
import type { DigestCard, TrendSummary } from "../types/trends";
import styles from "./Page.module.css";

export function HomePage() {
  const [topics, setTopics] = useState<TrendSummary[]>([]);
  const [digest, setDigest] = useState<DigestCard[]>([]);
  const [filter, setFilter] = useState<TrendFilter>("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const { lastVisit } = usePersonalisation();

  const load = useCallback(async () => {
    setLoading(true);
    setError(false);
    try {
      const [nextTopics, nextDigest] = await Promise.all([
        getTrends(lastVisit ?? undefined),
        getDigest(),
      ]);
      setTopics(nextTopics);
      setDigest(nextDigest);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, [lastVisit]);

  useEffect(() => {
    void load();
  }, [load]);

  const filtered = useMemo(() => {
    if (filter === "All") return topics;
    return topics.filter(
      (topic) => topic.stage === filter || topic.audiences.some((audience) => audience === filter),
    );
  }, [filter, topics]);

  const isNewSinceVisit = (topic: TrendSummary) =>
    Boolean(lastVisit && new Date(topic.firstSeen) > new Date(lastVisit));

  return (
    <div>
      <div className={styles.page}>
        <section className={styles.intro}>
          <p className={styles.eyebrow}>The radar</p>
          <h1>See which AI ideas are becoming useful at work</h1>
          <p className={styles.lede}>
            Explore what companies are trying, why it matters and what deserves your
            attention—without the technical language.
          </p>
        </section>

        <section className={styles.radarSection} aria-labelledby="radar-heading">
          <div className={styles.sectionHeading}>
            <div>
              <p className={styles.sectionLabel}>A quick view of the market</p>
              <h2 id="radar-heading">The Radar</h2>
            </div>
            <p>Choose any idea for a plain-English guide.</p>
          </div>
          {loading && <LoadingStories />}
          {error && <FriendlyError onRetry={load} />}
          {!loading && !error && <BubbleField topics={topics} />}
          <p className={styles.caption}>
            Bigger means more people are talking about it. Further right means it’s becoming
            standard practice.
          </p>
        </section>

        <section className={styles.digestSection} aria-labelledby="digest-heading">
          <div className={styles.centerHeading}>
            <p className={styles.sectionLabel}>Your weekly briefing</p>
            <h2 id="digest-heading">This week in 60 seconds</h2>
            <p>Five ideas worth knowing, without the long read.</p>
          </div>
          {!loading && !error && <DigestStack cards={digest} />}
        </section>

        <section className={styles.feedSection} aria-labelledby="feed-heading">
          <div className={styles.feedHeader}>
            <div>
              <p className={styles.sectionLabel}>Browse at your own pace</p>
              <h2 id="feed-heading">Ideas companies are trying</h2>
            </div>
            <p>Short explanations for deciding what deserves a closer look.</p>
          </div>
          <FilterChips selected={filter} onChange={setFilter} />
          {loading && <LoadingStories />}
          {error && <FriendlyError onRetry={load} />}
          {!loading && !error && (
            <motion.div layout className={styles.feed}>
              <AnimatePresence mode="popLayout">
                {filtered.map((topic) => (
                  <StoryCard
                    key={topic.id}
                    topic={topic}
                    isNewSinceVisit={isNewSinceVisit(topic)}
                  />
                ))}
              </AnimatePresence>
              {filtered.length === 0 && (
                <p className={styles.noResults}>
                  No ideas match this filter yet. Try another area.
                </p>
              )}
            </motion.div>
          )}
        </section>
      </div>
    </div>
  );
}
