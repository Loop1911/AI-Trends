import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { useNavigate } from "react-router";
import { usePersonalisation } from "../../hooks/usePersonalisation";
import type { DigestCard } from "../../types/trends";
import styles from "./DigestStack.module.css";

export function DigestStack({ cards }: { cards: DigestCard[] }) {
  const [index, setIndex] = useState(0);
  const navigate = useNavigate();
  const { markUnderstood } = usePersonalisation();
  const finished = index >= cards.length;
  const current = cards[index];

  const advance = () => {
    if (current) markUnderstood(current.topicId);
    setIndex((value) => value + 1);
  };

  return (
    <div className={styles.wrap}>
      <div
        className={styles.progress}
        aria-label={`${Math.min(index + 1, cards.length)} of ${cards.length}`}
      >
        {cards.map((card, dotIndex) => (
          <span key={card.topicId} className={dotIndex <= index ? styles.done : undefined} />
        ))}
      </div>
      <div className={styles.stage}>
        <AnimatePresence mode="wait">
          {finished ? (
            <motion.div
              className={`${styles.card} ${styles.finish}`}
              key="finished"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <p className={styles.kicker}>That’s the week</p>
              <h3>You’re caught up.</h3>
              <p>Come back next week for a fresh, plain-English briefing.</p>
              <button type="button" onClick={() => setIndex(0)}>
                Read again
              </button>
            </motion.div>
          ) : (
            <motion.article
              className={styles.card}
              key={current.topicId}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.15}
              onDragEnd={(_, info) => {
                if (Math.abs(info.offset.x) > 80) advance();
              }}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              aria-label={`${current.name}. ${current.plainSummary}`}
            >
              <p className={styles.kicker}>Worth knowing this week</p>
              <h3>{current.name}</h3>
              <p className={styles.summary}>{current.plainSummary}</p>
              <p className={styles.reason}>{current.reason}</p>
              <div className={styles.actions}>
                <button className={styles.primary} type="button" onClick={advance}>
                  Got it
                </button>
                <button type="button" onClick={() => navigate(`/topic/${current.topicId}`)}>
                  Tell me more
                </button>
              </div>
            </motion.article>
          )}
        </AnimatePresence>
      </div>
      <p className={styles.caption}>
        Swipe the card or choose “Got it” to move through this week’s essentials.
      </p>
    </div>
  );
}
