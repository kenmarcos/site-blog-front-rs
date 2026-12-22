"use client";

import { cn } from "@/lib/utils";
import Link, { LinkProps } from "next/link";
import { usePathname } from "next/navigation";
import React, { ReactNode } from "react";

interface ActiveLinkProps extends LinkProps {
  children: ReactNode;
}

export const ActiveLink = ({ children, href, ...rest }: ActiveLinkProps) => {
  const pathname = usePathname();
  const target = href.toString();

  const isCurrentPath =
    target === "/" ? pathname === "/" : pathname!.includes(target);

  return (
    <Link
      href={href}
      className={cn(
        "text-action-sm transition-colors hover:text-blue-200",
        isCurrentPath ? "text-blue-200" : "text-gray-100",
      )}
      {...rest}
    >
      {children}
    </Link>
  );
};
