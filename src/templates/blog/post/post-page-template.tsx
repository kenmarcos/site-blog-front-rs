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

interface PostPageTemplateProps {
  post: Post;
}

export const PostPageTemplate = ({ post }: PostPageTemplateProps) => {
  return (
    <div className="py-24 container">
      <header className="flex">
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

        <div className="flex-1">Teste</div>
      </header>

      <article className="mt-4">
        <div className="relative aspect-[358/132]">
          <Image
            src={post.image}
            alt={post.title}
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>

        <div className="px-6 pt-8 pb-6">
          <div className="mb-8">
            <h1 className="mb-6 text-gray-100 text-heading-md">{post.title}</h1>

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
    </div>
  );
};
