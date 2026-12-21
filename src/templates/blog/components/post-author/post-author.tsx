import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface PostAuthorProps {
  imageSrc: string;
  authorName: string;
  publishedAt?: string;
}

export const PostAuthor = ({
  imageSrc,
  authorName,
  publishedAt = undefined,
}: PostAuthorProps) => {
  return (
    <div className="flex items-center gap-3">
      <Avatar size="xs" variant="bordered">
        <AvatarImage src={imageSrc} alt={`avatar ${authorName}`} />
        <AvatarFallback>{authorName.charAt(0).toUpperCase()}</AvatarFallback>
      </Avatar>

      <div className="flex flex-col justify-center">
        <span className="text-body-sm text-gray-200">{authorName}</span>

        {!!publishedAt && (
          <span className="text-body-xs text-gray-300">{publishedAt}</span>
        )}
      </div>
    </div>
  );
};
