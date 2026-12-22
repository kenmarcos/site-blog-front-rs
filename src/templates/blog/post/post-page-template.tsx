import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Post } from "contentlayer/generated";
import Image from "next/image";
import Link from "next/link";
import { PostAuthor } from "../components/post-author";
import { Markdown } from "@/components/markdown";
import { PostShare } from "./components";
import { Facebook, Linkedin, Twitter } from "lucide-react";

interface PostPageTemplateProps {
  post: Post;
}

export const PostPageTemplate = ({ post }: PostPageTemplateProps) => {
  const postUrl = typeof window !== "undefined" ? window.location.href : "";

  return (
    <div className="py-24 container">
      <header className="flex items-center">
        <Breadcrumb className="flex-1 min-w-0">
          <BreadcrumbList className="flex-nowrap">
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link href="/blog" className="text-gray-100">
                  Blog
                </Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator className="text-gray-300" />
            <BreadcrumbItem className="min-w-0">
              <BreadcrumbPage className="text-blue-200 font-bold truncate">
                {post.title}
              </BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <div className="flex-1 md:hidden">
          <PostShare
            url={postUrl}
            title={post.title}
            description={post.description}
          />
        </div>
      </header>

      <div className="md:flex mt-4">
        <article className="flex-1">
          <div className="relative aspect-[358/132]">
            <Image
              priority
              src={post.image}
              alt={post.title}
              fill
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>

          <div className="px-6 pt-8 pb-6">
            <div className="mb-8">
              <h1 className="mb-6 text-gray-100 text-heading-md">
                {post.title}
              </h1>

              <PostAuthor
                avatarSize="md"
                imageSrc={post.author.avatar}
                authorName={post.author.name}
                publishedAt={post.date}
              />
            </div>

            <Markdown content={post.body.raw} />
          </div>
        </article>

        <aside className="hidden md:block md:w-60 md:ml-6">
          <PostShare
            url={postUrl}
            title={post.title}
            description={post.description}
          />
        </aside>
      </div>
    </div>
  );
};
