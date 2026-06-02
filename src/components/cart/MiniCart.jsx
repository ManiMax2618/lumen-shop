import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";

export default function MiniCart({ onClose }) {
  const { items, subtotal } = useCart();

  return (
    <motion.div
      initial={{ opacity: 0, y: -8, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -8, scale: 0.97 }}
      transition={{ duration: 0.18, ease: "easeOut" }}
      className="absolute right-0 top-full mt-2 w-72 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded shadow-lg z-50"
    >
      <div className="p-3 border-b border-gray-100 dark:border-gray-800">
        <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
          Mini cart
        </p>
      </div>

      {items.length === 0 ? (
        <div className="p-4 text-center text-sm text-gray-500 dark:text-gray-400">
          Your cart is empty
        </div>
      ) : (
        <div className="max-h-60 overflow-y-auto scrollbar-hide">
          {items.map((item) => (
            <div key={item.id} className="flex items-center gap-2 px-3 py-2.5 border-b border-gray-50 dark:border-gray-800 last:border-0">
              <div className="w-10 h-10 bg-gray-50 dark:bg-gray-800 rounded flex-shrink-0 flex items-center justify-center">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-8 h-8 object-contain mix-blend-multiply dark:mix-blend-normal"
                />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-gray-800 dark:text-gray-200 truncate">
                  {item.title}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Qty: {item.quantity} · ${(item.price * item.quantity).toFixed(2)}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="p-3">
        <div className="flex justify-between items-center mb-3">
          <span className="text-xs font-semibold text-gray-700 dark:text-gray-300">Subtotal</span>
          <span className="text-sm font-bold text-gray-900 dark:text-white">${subtotal.toFixed(2)}</span>
        </div>
        <div className="flex flex-col gap-2">
          <Link
            to="/cart"
            onClick={onClose}
            className="block w-full text-center py-2 text-xs font-semibold border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors rounded-sm"
          >
            View cart
          </Link>
          <button
            disabled={items.length === 0}
            className="w-full py-2 text-xs font-semibold bg-accent text-white rounded-sm disabled:opacity-40 disabled:cursor-not-allowed hover:bg-accent-dark transition-colors"
          >
            Checkout
          </button>
        </div>
      </div>
    </motion.div>
  );
}
