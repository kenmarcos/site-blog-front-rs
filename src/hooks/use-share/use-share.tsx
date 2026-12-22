import { useCallback, useMemo } from "react";
import { Check, Link } from "lucide-react";
import { useClipboard } from "../use-clipboard";

import { Facebook, Linkedin, Twitter } from "lucide-react";

type ShareConfig = {
  url: string;
  title?: string;
  text?: string;
};

type SocialProvider = "linkedin" | "facebook" | "twitter" | "clipboard";

const SOCIAL_PROVIDERS = {
  linkedin: {
    name: "LinkedIn",
    icon: <Linkedin className="h-4 w-4" />,
    shareUrl: (config: ShareConfig) =>
      `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
        config.url,
      )}`,
  },
  facebook: {
    name: "Facebook",
    icon: <Facebook className="h-4 w-4" />,
    shareUrl: (config: ShareConfig) =>
      `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
        config.url,
      )}`,
  },
  twitter: {
    name: "Twitter",
    icon: <Twitter className="h-4 w-4" />,
    shareUrl: (config: ShareConfig) =>
      `https://x.com/intent/tweet?url=${encodeURIComponent(
        config.url,
      )}&text=${encodeURIComponent(config.title || "")}`,
  },
};

type UseShareProps = ShareConfig & {
  clipboardTimeout?: number;
};

export const useShare = ({
  url,
  title,
  text,
  clipboardTimeout = 2000,
}: UseShareProps) => {
  const { isCopied, handleCopy } = useClipboard({ timeout: clipboardTimeout });

  const shareConfig = useMemo(
    () => ({
      url,
      ...(title && { title }),
      ...(text && { text }),
    }),
    [url, title, text],
  );

  const share = useCallback(
    async (provider: SocialProvider) => {
      try {
        if (provider === "clipboard") {
          return await handleCopy(url);
        }

        const providerConfig = SOCIAL_PROVIDERS[provider];
        if (!providerConfig) {
          throw new Error(`Provider não suportado: ${provider}`);
        }

        const shareUrl = providerConfig.shareUrl(shareConfig);
        const shareWindow = window.open(
          shareUrl,
          "_blank",
          "width=600, height=600, location=yes, status=yes",
        );

        return !!shareWindow;
      } catch (error) {
        console.error(error);
        return false;
      }
    },
    [shareConfig, handleCopy, url],
  );

  const shareButtons = useMemo(
    () => [
      ...Object.entries(SOCIAL_PROVIDERS).map(([type, provider]) => ({
        type,
        name: provider.name,
        icon: provider.icon,
        action: () => share(type as SocialProvider),
      })),
      {
        type: "clipboard",
        name: isCopied ? "Link copiado!" : "Copiar link",
        icon: isCopied ? (
          <Check className="h-4 w-4" />
        ) : (
          <Link className="h-4 w-4" />
        ),
        action: () => share("clipboard"),
      },
    ],
    [isCopied, share],
  );

  return { shareButtons };
};
