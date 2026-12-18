import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { cn } from "@/lib/utils";
import { CircleXIcon, SearchIcon } from "lucide-react";
import { debounce, parseAsString, useQueryState } from "nuqs";
import { ComponentProps } from "react";

interface SearchInputProps extends ComponentProps<"input"> {}

export const SearchInput = ({ className, ...props }: SearchInputProps) => {
  const [query, setQuery] = useQueryState(
    "q",
    parseAsString.withOptions({ limitUrlUpdates: debounce(300) }),
  );

  return (
    <InputGroup className={cn("border-gray-400", className)}>
      <InputGroupInput
        className="font-normal text-gray-100 placeholder:text-gray-300"
        value={query ?? ""}
        onChange={(e) => setQuery(e.target.value || null)}
        {...props}
      />
      <InputGroupAddon>
        <SearchIcon />
      </InputGroupAddon>
      {query && (
        <InputGroupAddon
          className="group-focus-within/input-group:text-gray-300 cursor-pointer"
          align="inline-end"
          onClick={() => setQuery(null)}
        >
          <CircleXIcon />
        </InputGroupAddon>
      )}
    </InputGroup>
  );
};
