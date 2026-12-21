import Image from "next/image";
import { PostAuthor } from "../post-author";

interface PostCardProps {
  imageSrc: string;
  title: string;
  description: string;
}

export const PostCard = ({ imageSrc, title, description }: PostCardProps) => {
  return (
    <div className="bg-gray-600 rounded-xl p-2 max-w-[358px] text-gray-200 border border-gray-400">
      <div className="relative w-full h-36 rounded-md overflow-hidden">
        <Image
          src={imageSrc}
          alt={title}
          fill
          className="object-cover object-center"
        />
      </div>

      <div className="space-y-4 px-2 pt-2 pb-3">
        <h3 className="text-gray-100 text-heading-sm line-clamp-2">{title}</h3>
        <p className="text-gray-300 text-body-sm line-clamp-3">{description}</p>
      </div>

      <div className="border-t border-gray-400 pt-3 px-2 pb-2">
        <PostAuthor imageSrc="/assets/avatar-1.png" authorName="John Doe" />
      </div>
    </div>
  );
};
