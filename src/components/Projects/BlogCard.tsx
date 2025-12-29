import styles from "./BlogCard.module.css";
import type { BlogPost } from "../../types/blog";
import {Link} from "react-router-dom";

interface BlogCardProps {
  blog: BlogPost;
}

export const BlogCard = ({
  blog: { title, imageSrc, summary, date, slug},
}: BlogCardProps) => {
  return (
    <div className={styles.card}>
      <div className={styles.left}>
        <h3 className={styles.title}>{title}</h3>
        <img className={styles.image} src={imageSrc} alt={`Image of ${title}`} />
      </div>

      <div className={styles.right}>
        <p>{summary}</p>
        <small>{date}</small>
        <Link className={styles.link} to={`/blog/${slug}`}>
          Read more →
        </Link>
      </div>
    </div>
  );
};
