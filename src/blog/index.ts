export const blogPosts = [
    {
      slug: "the-first-post",
      title: "The First Post",
      date: "2025-12-27",
      imageSrc: "/assets/blog-photos/the-first-post.png",
      summary: "Just a litte bit about making this website. This post is more of a test run than anything but I hope to write many more interesting ones in the future.",
      mdFile: () => import("./1/the-first-post.md?raw")
    }
  ];
  