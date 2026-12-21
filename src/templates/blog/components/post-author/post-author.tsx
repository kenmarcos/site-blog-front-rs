import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface PostAuthorProps {
  imageSrc: string;
  authorName: string;
  publishedAt?: string;
  avatarSize?: "xs" | "sm" | "md" | "lg";
}

export const PostAuthor = ({
  imageSrc,
  authorName,
  avatarSize = "xs",
  publishedAt = undefined,
}: PostAuthorProps) => {
  const formattedDate = publishedAt
    ? new Date(publishedAt).toLocaleDateString("pt-BR")
    : undefined;

  return (
    <div className="flex items-center gap-3">
      <Avatar size={avatarSize} variant="bordered">
        <AvatarImage src={imageSrc} alt={`avatar ${authorName}`} />
        <AvatarFallback>{authorName.charAt(0).toUpperCase()}</AvatarFallback>
      </Avatar>

      <div className="flex flex-col justify-center">
        <span className="text-body-sm text-gray-200">{authorName}</span>

        {!!publishedAt && (
          <span className="text-body-xs text-gray-300">
            Publicado em {formattedDate}
          </span>
        )}
      </div>
    </div>
  );
};
