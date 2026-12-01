import { motion } from "framer-motion";
import type { TopicDetail } from "../../types/trends";
import styles from "./Timeline.module.css";

type SpreadItem = TopicDetail["spread"][number];

function daysBetween(first: string, next: string) {
  const difference = new Date(next).getTime() - new Date(first).getTime();
  return Math.max(1, Math.round(difference / 86_400_000));
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(date));
}

function sentence(item: SpreadItem, index: number, firstDate: string) {
  if (index === 0) {
    return (
      <>
        First seen on <strong>{item.source}</strong> on {formatDate(item.date)}.
      </>
    );
  }

  const delay = daysBetween(firstDate, item.date);
  return (
    <>
      Picked up by <strong>{item.source}</strong> {delay} {delay === 1 ? "day" : "days"} later.
    </>
  );
}

export function Timeline({ items }: { items: TopicDetail["spread"] }) {
  const firstDate = items[0]?.date ?? "";

  return (
    <ol className={styles.timeline}>
      {items.map((item, index) => (
        <motion.li
          key={`${item.date}-${item.source}`}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.4 }}
        >
          <span className={styles.dot} aria-hidden="true" />
          <p>{sentence(item, index, firstDate)}</p>
          <span className={styles.title}>{item.title}</span>
        </motion.li>
      ))}
    </ol>
  );
}
