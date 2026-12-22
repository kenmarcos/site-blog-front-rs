import { BlogPageTemplate } from "@/templates/blog";
import { allPosts, Post } from "contentlayer/generated";

export default function BlogPage() {
  const sortedPosts = allPosts.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );

  return <BlogPageTemplate posts={sortedPosts} />;
}
