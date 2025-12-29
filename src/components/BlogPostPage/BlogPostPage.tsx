import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { blogPosts } from "../../blog/index";
import styles from "./BlogPostPage.module.css"
import { Link } from "react-router-dom";


export const BlogPostPage = () => {
  // get parameters
  const { slug } = useParams();

  // will set this to dispaly on scereen alter (read from blogposts)
  const [content, setContent] = useState<string>("");

  const post = blogPosts.find((p) => p.slug === slug);

  // try err check
  useEffect(() => {
    if (post) {
      post.mdFile().then((module) => {
        setContent(module.default); //set above variable for display
      });
    }
  }, [post]);

  if (!post) return <p>Post not found.</p>;

  return (
    <article className={styles.container}>
      <h1 className={styles.title}>{post.title}</h1>

      <div className={styles.links}>
        <small className={styles.date} >{post.date}</small>
        
        <Link to="/" className={styles.link}>
          Return to previous page
        </Link>
      </div>


      <img src={post.imageSrc} className={styles.image}  alt={post.title}/>
      <div className={styles.content}>
        <ReactMarkdown remarkPlugins={[remarkGfm]}>
          {content}
        </ReactMarkdown>
      </div>
    </article>
  );
};
