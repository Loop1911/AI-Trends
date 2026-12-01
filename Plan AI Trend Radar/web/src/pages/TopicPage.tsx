import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { getTopic } from "../api/client";
import { ComplexityToggle } from "../components/ComplexityToggle/ComplexityToggle";
import { PostCard } from "../components/PostCard/PostCard";
import { StickyActions } from "../components/StickyActions/StickyActions";
import { Timeline } from "../components/Timeline/Timeline";
import { FriendlyError, LoadingStories } from "../components/shared/StatusViews";
import type { TopicDetail } from "../types/trends";
import styles from "./Page.module.css";

export function TopicPage() {
  const { id } = useParams();
  const [topic, setTopic] = useState<TopicDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    setLoading(true);
    setError(false);
    if (!id) {
      setError(true);
      setLoading(false);
      return;
    }
    getTopic(id)
      .then(setTopic)
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className={`${styles.page} ${styles.article}`}>
        <LoadingStories />
      </div>
    );
  }

  if (error || !topic) {
    return (
      <div className={`${styles.page} ${styles.article}`}>
        <FriendlyError />
        <Link className={styles.backLink} to="/">
          Return to the radar
        </Link>
      </div>
    );
  }

  return (
    <>
      <article className={`${styles.page} ${styles.article}`}>
        <Link className={styles.backLink} to="/">
          <span aria-hidden="true">←</span> Back to the radar
        </Link>
        <div className={styles.topicMeta}>
          <span>{topic.stage}</span>
          {topic.isNewThisWeek && <strong>New this week</strong>}
        </div>
        <h1>{topic.name}</h1>
        <p className={styles.lede}>{topic.plainSummary}</p>

        <blockquote className={styles.pullQuote}>{topic.analogy}</blockquote>

        <section className={styles.articleSection}>
          <p className={styles.sectionLabel}>The short version</p>
          <h2>Why it matters</h2>
          <p>{topic.whyItMatters}</p>
          <h3 className={styles.minorHeading}>Who should care</h3>
          <div className={styles.audienceChips}>
            {topic.audiences.map((audience) => (
              <span key={audience}>{audience}</span>
            ))}
          </div>
        </section>

        <ComplexityToggle technicalSummary={topic.technicalSummary} weekly={topic.weekly} />

        <section className={styles.articleSection}>
          <p className={styles.sectionLabel}>From first trial to wider attention</p>
          <h2>How this idea spread</h2>
          <p className={styles.sectionIntro}>
            A short history of who introduced it and who carried the conversation forward.
          </p>
          <Timeline items={topic.spread} />
        </section>

        <section className={styles.articleSection}>
          <p className={styles.sectionLabel}>Three useful reads</p>
          <h2>Start here</h2>
          <p className={styles.sectionIntro}>
            Begin with these clear explanations, then follow the original source.
          </p>
          <div className={styles.postGrid}>
            {topic.startHere.map((post) => (
              <PostCard key={post.title} post={post} />
            ))}
          </div>
        </section>

        <section className={styles.articleSection}>
          <details className={styles.morePosts}>
            <summary>More posts for a deeper read</summary>
            <div className={styles.postGrid}>
              {topic.morePosts.map((post) => (
                <PostCard key={post.title} post={post} />
              ))}
            </div>
          </details>
        </section>

        <section className={styles.articleSection}>
          <p className={styles.sectionLabel}>Keep exploring</p>
          <h2>Related ideas</h2>
          <div className={styles.related}>
            {topic.related.map((related) => (
              <Link key={related.id} to={`/topic/${related.id}`}>
                {related.name} <span aria-hidden="true">→</span>
              </Link>
            ))}
          </div>
        </section>
        <StickyActions topicId={topic.id} />
      </article>
    </>
  );
}
