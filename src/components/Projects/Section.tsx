import { useState } from "react";
import { ProjectCard } from "./ProjectCard";
import { BlogCard } from "./BlogCard"

import projects from "../../data/projects.json";
import styles from "./Section.module.css";
import { blogPosts } from "../../blog/index"

export const Section = () => {
  // be projects state or blog state but start on projects
  const [activeSection, setActiveSection] = useState<"projects" | "blog">(
    "projects"
  );

  return (
    <div className={styles.container}>
      {/* Toggle buttons */}
      <div className={styles.toggleButtons}>
        <button
          className={
            activeSection === "projects" ? styles.activeButton : styles.button
          }
          onClick={() => setActiveSection("projects")}
        >
          Projects
        </button>

        <button
          className={
            activeSection === "blog" ? styles.activeButton : styles.button
          }
          onClick={() => setActiveSection("blog")}
        >
          Blog
        </button>
      </div>

      {/* Section content */}
      <div className={styles.sectionContent}>
        {activeSection === "projects" ? (
          // Convert to react component of project card 
          projects.map((p) => <ProjectCard key={p.title} project={p} />)
        ) : (
          blogPosts.map((b) => <BlogCard key={b.slug} blog={b} />)
        )}
      </div>
    </div>
  );
};