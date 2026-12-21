import Image from "next/image";
import { PostAuthor } from "../post-author";
import { Author, Post } from "contentlayer/generated";

interface PostCardProps {
  imageSrc: Post["image"];
  title: Post["title"];
  description: Post["description"];
  date: Post["date"];
  author: Author;
}

export const PostCard = ({
  imageSrc,
  title,
  description,
  author,
}: PostCardProps) => {
  return (
    <div className="bg-gray-600 rounded-xl p-2 max-w-[358px] text-gray-200 border border-gray-400">
      <div className="relative w-full h-36 rounded-md overflow-hidden">
        <Image
          priority
          src={imageSrc}
          alt={title}
          fill
          /* sizes: largura aproximada da imagem na tela, usada pelo navegador para escolher o tamanho do arquivo a baixar.
            - Até 768px (celular): a imagem ocupa aproximadamente 100vw, toda a largura da tela.
            - Acima de 768px: a imagem ocupa aproximadamente 358px, a largura máxima do card. */
          sizes="(max-width: 768px) 100vw, 358px"
          className="object-cover object-center"
        />
      </div>

      <div className="space-y-4 px-2 pt-2 pb-3">
        <h3 className="text-gray-100 text-heading-sm line-clamp-2">{title}</h3>
        <p className="text-gray-300 text-body-sm line-clamp-3">{description}</p>
      </div>

      <div className="border-t border-gray-400 pt-3 px-2 pb-2">
        <PostAuthor imageSrc={author.avatar} authorName={author.name} />
      </div>
    </div>
  );
};
