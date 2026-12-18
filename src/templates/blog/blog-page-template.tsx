import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { CircleXIcon, SearchIcon } from "lucide-react";
import { useRef, useState } from "react";

export const BlogPageTemplate = () => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <div className="py-24 container">
      <header className="flex flex-col md:flex-row md:items-end md:justify-between">
        <div className="max-w-sm">
          <span className="w-fit bg-cyan-300 text-body-xs px-3 py-1.5 rounded uppercase text-cyan-100">
            Blog
          </span>

          <h1 className="mt-3 text-gray-100 text-heading-lg font-bold">
            Dicas e estratégias para impulsionar seu negócio
          </h1>
        </div>

        <InputGroup className="border-gray-400 mt-6 md:w-60">
          <InputGroupInput
            className="font-normal text-gray-100 placeholder:text-gray-300"
            placeholder="Buscar..."
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
          />
          <InputGroupAddon>
            <SearchIcon />
          </InputGroupAddon>
          {isFocused && (
            <InputGroupAddon
              className="group-focus-within/input-group:text-gray-300 cursor-pointer"
              align="inline-end"
            >
              <CircleXIcon />
            </InputGroupAddon>
          )}
        </InputGroup>
      </header>
    </div>
  );
};
