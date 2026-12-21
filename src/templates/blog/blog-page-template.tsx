import { SearchInput } from "@/components/search-input";
import { PostCard } from "./components/post-card";
import { useSearchParams } from "next/navigation";
import { Post } from "contentlayer/generated";

interface BlogPageTemplateProps {
  posts: Post[];
}

export const BlogPageTemplate = ({ posts }: BlogPageTemplateProps) => {
  const params = useSearchParams();
  const query = params.get("q");

  const postsToShow = query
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

      <div className="mt-6 sm:mt-14 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
        {postsToShow.map((post, index) => (
          <PostCard
            key={index}
            imageSrc={post.image}
            title={post.title}
            description={post.description}
            author={post.author}
          />
        ))}
      </div>
    </div>
  );
};
