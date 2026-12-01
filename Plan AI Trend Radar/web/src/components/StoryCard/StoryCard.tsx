import { motion } from "framer-motion";
import { Link } from "react-router";
import { usePersonalisation } from "../../hooks/usePersonalisation";
import type { TrendSummary } from "../../types/trends";
import styles from "./StoryCard.module.css";

function companyCopy(companies: string[]) {
  if (companies.length <= 2) return companies.join(" and ");
  return `${companies[0]}, ${companies[1]} and ${companies.length - 2} more`;
}

export function StoryCard({
  topic,
  isNewSinceVisit,
}: {
  topic: TrendSummary;
  isNewSinceVisit: boolean;
}) {
  const { isUnderstood } = usePersonalisation();
  const understood = isUnderstood(topic.id);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: understood ? 0.55 : 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.25 }}
      className={styles.card}
      aria-label={`${topic.name}. ${topic.plainSummary}`}
    >
      <Link to={`/topic/${topic.id}`} className={styles.link}>
        <div className={styles.meta}>
          <span className={styles.stage}>{topic.stage}</span>
          {(isNewSinceVisit || topic.isNewThisWeek) && (
            <span className={styles.newBadge}>
              {isNewSinceVisit ? "New since you were last here" : "New this week"}
            </span>
          )}
          {understood && <span className={styles.understood}>Understood</span>}
        </div>
        <h3>{topic.name}</h3>
        <p className={styles.summary}>{topic.plainSummary}</p>
        <div className={styles.footer}>
          <span>{topic.momentumLabel}</span>
          <span>Talked about by {companyCopy(topic.companies)}</span>
        </div>
      </Link>
    </motion.article>
  );
}
