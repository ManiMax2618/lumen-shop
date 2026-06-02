import { useMemo } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useProducts } from "../hooks/useProducts";
import ProductCard from "../components/product/ProductCard";
import ProductSkeleton from "../components/product/ProductSkeleton";

export default function HomePage() {
  const { allProducts, loading, error, retry } = useProducts();

  const featured = useMemo(
    () => allProducts.filter((p) => p.rating?.rate >= 4).slice(0, 4),
    [allProducts]
  );

  return (
    <div>
      {/* Hero */}
      <section
        className="relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #F59E0B 0%, #EF4444 60%, #DC2626 100%)" }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="max-w-md"
          >
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/80 mb-3">
              Curated Essentials
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold text-white leading-tight mb-4">
              Design–forward goods for everyday life.
            </h1>
            <p className="text-sm text-white/80 mb-7 leading-relaxed">
              Browse categories, filter in real time, and build your cart — all client-side after one fetch.
            </p>
            <Link
              to="/shop"
              className="inline-block px-5 py-2.5 bg-white text-gray-900 text-sm font-semibold rounded-sm hover:bg-gray-100 transition-colors"
            >
              Shop collection
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        <div className="flex items-end justify-between mb-5">
          <div>
            <h2 className="text-base font-bold text-gray-900 dark:text-white">Featured picks</h2>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Highlight reel from the catalog</p>
          </div>
          <Link
            to="/shop"
            className="text-xs font-medium text-accent hover:text-accent-dark transition-colors"
          >
            View all →
          </Link>
        </div>

        {error ? (
          <div className="text-center py-12">
            <p className="text-sm text-red-500 mb-3">{error}</p>
            <button onClick={retry} className="px-4 py-2 text-xs bg-accent text-white rounded-sm hover:bg-accent-dark">
              Retry
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {loading
              ? Array.from({ length: 4 }).map((_, i) => <ProductSkeleton key={i} />)
              : featured.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)
            }
          </div>
        )}
      </section>
    </div>
  );
}
