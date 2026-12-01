import { AnimatePresence, motion } from "framer-motion";
import { useId, useMemo, useState } from "react";
import styles from "./ComplexityToggle.module.css";

function Sparkline({ values }: { values: number[] }) {
  const points = useMemo(() => {
    const max = Math.max(...values, 1);
    return values
      .map((value, index) => {
        const x = (index / Math.max(values.length - 1, 1)) * 220;
        const y = 55 - (value / max) * 48;
        return `${x},${y}`;
      })
      .join(" ");
  }, [values]);

  return (
    <figure className={styles.sparkline}>
      <svg
        viewBox="0 0 220 60"
        role="img"
        aria-label="Mentions generally increased over the last 12 weeks"
      >
        <polyline points={points} />
      </svg>
      <figcaption>Mentions per week over the last 12 weeks</figcaption>
    </figure>
  );
}

export function ComplexityToggle({
  technicalSummary,
  weekly,
}: {
  technicalSummary: string;
  weekly: number[];
}) {
  const [detailed, setDetailed] = useState(false);
  const detailsId = useId();

  return (
    <div className={styles.wrap}>
      <div className={styles.toggle} aria-label="Choose explanation level">
        <button
          type="button"
          className={!detailed ? styles.active : undefined}
          aria-pressed={!detailed}
          onClick={() => setDetailed(false)}
        >
          Explain simply
        </button>
        <button
          type="button"
          className={detailed ? styles.active : undefined}
          aria-pressed={detailed}
          aria-controls={detailsId}
          onClick={() => setDetailed(true)}
        >
          Show details
        </button>
      </div>
      <AnimatePresence>
        {detailed && (
          <motion.div
            id={detailsId}
            className={styles.details}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
          >
            <h3>The technical version</h3>
            <p>{technicalSummary}</p>
            <Sparkline values={weekly} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
