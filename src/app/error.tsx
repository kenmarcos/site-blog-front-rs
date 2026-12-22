"use client";

import { Button } from "@/components/ui/button";
import { AlertTriangleIcon } from "lucide-react";

type ErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function Error({ error, reset }: ErrorProps) {
  return (
    <div className="container flex items-center justify-center min-h-[75vh]">
      <div className="flex flex-col items-center space-y-6">
        <div className="relative">
          <AlertTriangleIcon size={84} className="text-gray-100 mx-auto" />

          <div className="bg-red-500 h-1 w-28 absolute top-1/2 -rotate-12 -left-4 opacity-80"></div>
        </div>

        <h2 className="text-heading-lg text-gray-100">Something went wrong!</h2>

        {error.message && (
          <span className="text-gray-300">{error.message}</span>
        )}

        <Button className="w-fit" onClick={() => reset()}>
          Try again
        </Button>
      </div>
    </div>
  );
}
