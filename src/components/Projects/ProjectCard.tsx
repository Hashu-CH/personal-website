import styles from "./ProjectCard.module.css";
import type { Project } from "../../types/projects";

interface ProjectCardProps {
  project: Project;
}

export const ProjectCard = ({
  project: { title, imageSrc, description, skills, demo, source },
}: ProjectCardProps) => {
  return (
    <div className={styles.card}>
      {/* Left side */}
      <div className = {styles.left}>
        <h3 className={styles.title}>{title}</h3>
        <img className={styles.image} src={imageSrc} alt={`Image of ${title}`} />
      </div>

      {/* Right side */}
      <div className={styles.right}>
        <ul className={styles.skills}>
          {skills.map((skill, id) => (
            <li key={id} className={styles.skill}>
              {skill}
            </li>
          ))}
        </ul>

        <p className={styles.description}>{description}</p>
        <div className={styles.links}>
          {demo && (
            <a href={demo} className={styles.link}>
              Demo
            </a>
          )}
          {source && (
            <a href={source} className={styles.link}>
              Source
            </a>
          )}
        </div>
      </div>
    </div>
  );
};
