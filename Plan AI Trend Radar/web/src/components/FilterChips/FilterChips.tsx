import type { Audience, Stage } from "../../types/trends";
import styles from "./FilterChips.module.css";

export type TrendFilter = "All" | Stage | Audience;

const filters: TrendFilter[] = [
  "All",
  "Just appearing",
  "Gaining momentum",
  "Everyday standard",
  "Product",
  "Engineering",
  "Business",
  "Legal & Risk",
];

export function FilterChips({
  selected,
  onChange,
}: {
  selected: TrendFilter;
  onChange: (filter: TrendFilter) => void;
}) {
  return (
    <div className={styles.scroller}>
      <div className={styles.filters} aria-label="Filter ideas">
        {filters.map((filter, index) => (
          <button
            className={selected === filter ? styles.selected : undefined}
            key={filter}
            type="button"
            aria-pressed={selected === filter}
            onClick={() => onChange(filter)}
          >
            {filter}
            {index === 3 && <span className={styles.divider} aria-hidden="true" />}
          </button>
        ))}
      </div>
    </div>
  );
}
