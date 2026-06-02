import { motion } from "framer-motion";
import { useProducts } from "../hooks/useProducts";
import FilterSidebar from "../components/product/FilterSidebar";
import ProductCard from "../components/product/ProductCard";
import ProductSkeleton from "../components/product/ProductSkeleton";

export default function ShopPage() {
  const {
    products, categories, loading, error, retry,
    search, setSearch,
    selectedCategories, toggleCategory,
    sort, setSort,
  } = useProducts();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Shop</h1>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
          Search, multi-category filter, and sort run entirely in the browser.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar */}
        <FilterSidebar
          search={search} setSearch={setSearch}
          categories={categories}
          selectedCategories={selectedCategories}
          toggleCategory={toggleCategory}
          sort={sort} setSort={setSort}
        />

        {/* Product Grid */}
        <div className="flex-1">
          {!loading && !error && (
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-4">
              Showing <span className="font-semibold text-gray-800 dark:text-gray-200">{products.length}</span> products
            </p>
          )}

          {error ? (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <p className="text-sm text-red-500 mb-4">{error}</p>
              <button
                onClick={retry}
                className="px-5 py-2.5 text-sm bg-accent text-white rounded-sm hover:bg-accent-dark transition-colors font-medium"
              >
                Try again
              </button>
            </div>
          ) : loading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {Array.from({ length: 9 }).map((_, i) => <ProductSkeleton key={i} />)}
            </div>
          ) : products.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">No products found</p>
              <p className="text-xs text-gray-400 dark:text-gray-500">Try adjusting your search or filters</p>
            </div>
          ) : (
            <motion.div
              layout
              className="grid grid-cols-2 sm:grid-cols-3 gap-3"
            >
              {products.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
