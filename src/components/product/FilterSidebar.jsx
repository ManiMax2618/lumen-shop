import { memo } from "react";

const CATEGORY_LABELS = {
  "electronics": "Electronics",
  "jewelery": "Jewelry",
  "men's clothing": "Men's Clothing",
  "women's clothing": "Women's Clothing",
};

const SORT_OPTIONS = [
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "title-asc", label: "Title: A–Z" },
  { value: "title-desc", label: "Title: Z–A" },
];

const FilterSidebar = memo(function FilterSidebar({
  search, setSearch,
  categories, selectedCategories, toggleCategory,
  sort, setSort,
  resultCount,
}) {
  const hasFilters = selectedCategories.length > 0 || search.trim();

  return (
    <aside className="w-full md:w-56 flex-shrink-0">
      {/* Search */}
      <div className="mb-5">
        <label className="block text-[10px] font-semibold uppercase tracking-widest text-gray-500 dark:text-gray-400 mb-1.5">
          Search
        </label>
        <div className="relative">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by title..."
            className="w-full px-3 py-2 text-xs border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-200 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:border-accent rounded-sm"
          />
          {search && (
            <button
              onClick={() => setSearch("")}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 text-xs font-bold"
            >
              ×
            </button>
          )}
        </div>
      </div>

      {/* Categories */}
      <div className="mb-5">
        <div className="flex items-center justify-between mb-1.5">
          <label className="block text-[10px] font-semibold uppercase tracking-widest text-gray-500 dark:text-gray-400">
            Category
          </label>
          {selectedCategories.length > 0 && (
            <button
              onClick={() => selectedCategories.forEach(toggleCategory)}
              className="text-[10px] text-accent hover:text-accent-dark font-medium"
            >
              Clear categories
            </button>
          )}
        </div>
        <div className="flex flex-col gap-1.5">
          {categories.map((cat) => (
            <label key={cat} className="flex items-center gap-2 cursor-pointer group">
              <input
                type="checkbox"
                checked={selectedCategories.includes(cat)}
                onChange={() => toggleCategory(cat)}
                className="w-3.5 h-3.5 accent-accent cursor-pointer"
              />
              <span className="text-xs text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white transition-colors">
                {CATEGORY_LABELS[cat] || cat}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Sort */}
      <div>
        <label className="block text-[10px] font-semibold uppercase tracking-widest text-gray-500 dark:text-gray-400 mb-1.5">
          Sort
        </label>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="w-full px-2 py-2 text-xs border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-200 focus:outline-none focus:border-accent rounded-sm cursor-pointer"
        >
          {SORT_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      </div>
    </aside>
  );
});

export default FilterSidebar;
