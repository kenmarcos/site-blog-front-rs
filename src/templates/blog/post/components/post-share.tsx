"use client";

import { Button } from "@/components/ui/button";
import { useShare } from "@/hooks/use-share";

type PostShareProps = {
  title: string;
  description: string;
};

export const PostShare = ({ title, description }: PostShareProps) => {
  const { shareButtons } = useShare({
    title,
    text: description,
  });

  return (
    <div className="md:sticky md:top-24">
      <h2 className="hidden md:block text-heading-xs text-gray-100 md:mb-5">
        Compartilhar
      </h2>

      <div className="flex justify-between gap-2 md:flex-col">
        {shareButtons.map((provider) => (
          <Button
            key={provider.type}
            variant="outline"
            className="rounded-lg w-fit md:w-full md:justify-start"
            onClick={() => provider.action()}
          >
            {provider.icon}

            <span className="hidden md:inline-block">{provider.name}</span>
          </Button>
        ))}
      </div>
    </div>
  );
};
