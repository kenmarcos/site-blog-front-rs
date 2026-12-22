import { BlogPageTemplate } from "@/templates/blog";
import { allPosts, Post } from "contentlayer/generated";

async function fetchPosts(): Promise<Post[]> {
  return new Promise((resolve) =>
    setTimeout(() => {
      const sortedPosts = allPosts.sort(
        (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
      );

      resolve(sortedPosts);
    }, 6000),
  );
}

export const ComponentWithLoading = async () => {
  const sortedPosts = await fetchPosts();

  return <BlogPageTemplate posts={sortedPosts} />;
};
