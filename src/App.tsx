import styles from "./App.module.css";
import { Routes, Route } from "react-router-dom";

import { Profile } from "./components/Profile/Profile";
import { About } from "./components/About/About";
import { Section } from "./components/Projects/Section";
import { BlogPostPage } from "./components/BlogPostPage/BlogPostPage";

function App() {
  return (
    <div className={styles.App}>
      {/* profile header stays */}
      <Profile />

      <Routes>
        {/* Home */}
        <Route
          path="/"
          element={
            <>
              <About />
              <Section />
            </>
          }
        />
        
        {/* Blog post */}
        <Route path="/blog/:slug" element={<BlogPostPage />} />
      </Routes>
    </div>
  );
}

export default App;
