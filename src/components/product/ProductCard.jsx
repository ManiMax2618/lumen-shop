import { memo, useCallback } from "react";
import { motion } from "framer-motion";
import { useCart } from "../../context/CartContext";

const CATEGORY_LABELS = {
  "electronics": "Electronics",
  "jewelery": "Jewelry",
  "men's clothing": "Men's Clothing",
  "women's clothing": "Women's Clothing",
};

const ProductCard = memo(function ProductCard({ product, index = 0 }) {
  const { addItem } = useCart();

  const handleAdd = useCallback((e) => {
    e.stopPropagation();
    addItem(product);
  }, [addItem, product]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: Math.min(index * 0.04, 0.6) }}
      className="bg-white dark:bg-gray-900 rounded-sm border border-gray-100 dark:border-gray-800 flex flex-col overflow-hidden group"
    >
      {/* Image */}
      <div className="aspect-square bg-white dark:bg-gray-800 p-6 flex items-center justify-center overflow-hidden">
        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
          className="w-full h-full object-contain mix-blend-multiply dark:mix-blend-normal transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      {/* Content */}
      <div className="p-3 flex flex-col flex-1">
        <span className="text-[10px] font-semibold uppercase tracking-wider text-accent mb-1">
          {CATEGORY_LABELS[product.category] || product.category}
        </span>
        <p className="text-xs font-medium text-gray-800 dark:text-gray-200 leading-snug line-clamp-2 mb-2 flex-1">
          {product.title}
        </p>
        <p className="text-sm font-bold text-gray-900 dark:text-white mb-3">
          ${product.price.toFixed(2)}
        </p>
        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={handleAdd}
          className="w-full py-2 text-xs font-semibold bg-gray-900 dark:bg-white text-white dark:text-gray-900 hover:bg-accent dark:hover:bg-accent dark:hover:text-white transition-colors duration-150 rounded-sm"
        >
          Add to cart
        </motion.button>
      </div>
    </motion.div>
  );
});

export default ProductCard;
