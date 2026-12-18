import { SearchInput } from "@/components/search-input";

export const BlogPageTemplate = () => {
  return (
    <div className="py-24 container">
      <header className="flex flex-col sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-sm">
          <span className="w-fit bg-cyan-300 text-body-xs px-3 py-1.5 rounded uppercase text-cyan-100">
            Blog
          </span>

          <h1 className="mt-3 text-gray-100 text-heading-lg font-bold">
            Dicas e estratégias para impulsionar seu negócio
          </h1>
        </div>

        <SearchInput className="mt-6 sm:mt-0 sm:w-60" placeholder="Buscar..." />
      </header>
    </div>
  );
};
