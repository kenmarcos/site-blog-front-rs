import { PostPageTemplate } from "@/templates/blog/post";
import { allPosts } from "contentlayer/generated";
import { notFound } from "next/navigation";

export const dynamicParams = true;

export async function generateStaticParams() {
  return allPosts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = allPosts.find((post) => post.slug === slug);

  if (!post) {
    notFound();
  }

  return <PostPageTemplate post={post} />;
}
