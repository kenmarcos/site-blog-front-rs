import { BlogPageTemplate } from "@/templates/blog";
import { allPosts, Post } from "contentlayer/generated";

interface BlogPageProps {
  posts: Post[];
}

const BlogPage = ({ posts }: BlogPageProps) => {
  return <BlogPageTemplate posts={posts} />;
};

export default BlogPage;

export const getStaticProps = () => {
  const sortedPosts = allPosts.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );

  return {
    props: {
      posts: sortedPosts,
    },
  };
};
