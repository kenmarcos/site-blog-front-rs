"use client";

import { SearchInput } from "@/components/search-input";
import { PostCard } from "./components/post-card";
import { useSearchParams } from "next/navigation";
import { Post } from "contentlayer/generated";
import Link from "next/link";

interface BlogPageTemplateProps {
  posts: Post[];
}

export const BlogPageTemplate = ({ posts }: BlogPageTemplateProps) => {
  const params = useSearchParams();
  const query = params.get("q");

  const postList = query
    ? posts.filter((post) =>
        post.title.toLowerCase().includes(query.toLowerCase()),
      )
    : posts;

  return (
    <div className="py-24 container">
      <header className="flex flex-col sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-sm">
          <span className="w-fit bg-cyan-300 text-body-xs px-3 py-1.5 rounded uppercase text-cyan-100">
            Blog
          </span>

          <h1 className="mt-3 text-gray-100 text-heading-lg font-bold">
            Dicas e estratégias para impulsionar seu negócio
          </h1>
        </div>

        <SearchInput className="mt-6 sm:mt-0 sm:w-60" placeholder="Buscar..." />
      </header>

      <div className="mt-6 sm:mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 md:grid-cols-3">
        {postList.map((post) => (
          <Link
            href={`/blog/${post.slug}`}
            key={post._id}
            className="justify-items-center sm:justify-items-start"
          >
            <PostCard
              imageSrc={post.image}
              title={post.title}
              description={post.description}
              date={post.date}
              author={post.author}
            />
          </Link>
        ))}
      </div>
    </div>
  );
};
