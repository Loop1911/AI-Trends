import type { Post } from "../../types/trends";
import styles from "./PostCard.module.css";

export function PostCard({ post }: { post: Post }) {
  return (
    <article className={styles.card}>
      <div className={styles.meta}>
        <span>{post.source}</span>
        <span>{post.readingMinutes} min read</span>
        <span>{post.kind}</span>
      </div>
      <h3>{post.title}</h3>
      <p>{post.blurb}</p>
      <a href={post.url} target="_blank" rel="noopener noreferrer">
        Open original <span aria-hidden="true">↗</span>
      </a>
    </article>
  );
}
