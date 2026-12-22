import { Loader2Icon } from "lucide-react";

export default function Loading() {
  return (
    <div className="container flex items-center justify-center min-h-[75vh]">
      <div className="flex flex-col items-center space-y-6">
        <div className="relative">
          <Loader2Icon
            size={84}
            className="text-gray-400 mx-auto animate-spin"
          />

          <div className="absolute top-0 left-0 w-full h-full rounded-full border-t-2 border-cyan-100 animate-[spin_3s_linear_infinite]"></div>
        </div>

        <h2 className="text-heading-lg text-gray-100">Carregando...</h2>
      </div>
    </div>
  );
}
