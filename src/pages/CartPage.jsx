import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "../context/CartContext";

const SHIPPING = 5.99;

export default function CartPage() {
  const { items, removeItem, updateQty, subtotal } = useCart();

  if (items.length === 0) {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20 text-center">
        <p className="text-base font-semibold text-gray-700 dark:text-gray-300 mb-3">
          Your cart is empty
        </p>
        <Link
          to="/shop"
          className="text-sm font-medium text-accent hover:text-accent-dark transition-colors"
        >
          Continue shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">Your cart</h1>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Cart Items */}
        <div className="flex-1 flex flex-col gap-3">
          <AnimatePresence initial={false}>
            {items.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                transition={{ duration: 0.22 }}
                className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-sm p-4 flex items-center gap-4 overflow-hidden"
              >
                {/* Image */}
                <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gray-50 dark:bg-gray-800 rounded flex-shrink-0 flex items-center justify-center">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-12 h-12 sm:w-16 sm:h-16 object-contain mix-blend-multiply dark:mix-blend-normal"
                  />
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <p className="text-xs sm:text-sm font-semibold text-gray-900 dark:text-white leading-snug mb-0.5 truncate">
                    {item.title}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
                    ${item.price.toFixed(2)} each
                  </p>

                  {/* Qty Controls */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateQty(item.id, item.quantity - 1)}
                      className="w-6 h-6 flex items-center justify-center border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-sm text-sm transition-colors"
                    >
                      −
                    </button>
                    <span className="text-sm font-medium text-gray-900 dark:text-white w-4 text-center">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQty(item.id, item.quantity + 1)}
                      className="w-6 h-6 flex items-center justify-center border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-sm text-sm transition-colors"
                    >
                      +
                    </button>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="ml-2 text-xs font-medium text-red-500 hover:text-red-700 transition-colors"
                    >
                      Remove
                    </button>
                  </div>
                </div>

                {/* Line total */}
                <div className="text-sm font-bold text-gray-900 dark:text-white flex-shrink-0">
                  ${(item.price * item.quantity).toFixed(2)}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Order Summary */}
        <div className="lg:w-64 xl:w-72">
          <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-sm p-5 sticky top-20">
            <h2 className="text-sm font-bold text-gray-900 dark:text-white mb-4">Order summary</h2>
            <div className="flex flex-col gap-2 mb-4">
              <div className="flex justify-between">
                <span className="text-xs text-gray-500 dark:text-gray-400">Subtotal</span>
                <span className="text-xs text-gray-900 dark:text-white font-medium">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-xs text-gray-500 dark:text-gray-400">Shipping</span>
                <span className="text-xs text-gray-900 dark:text-white font-medium">${SHIPPING.toFixed(2)}</span>
              </div>
              <div className="border-t border-gray-100 dark:border-gray-800 pt-2 mt-1 flex justify-between">
                <span className="text-sm font-bold text-gray-900 dark:text-white">Total</span>
                <span className="text-sm font-bold text-gray-900 dark:text-white">
                  ${(subtotal + SHIPPING).toFixed(2)}
                </span>
              </div>
            </div>
            <motion.button
              whileTap={{ scale: 0.98 }}
              className="w-full py-2.5 bg-accent text-white text-sm font-semibold rounded-sm hover:bg-accent-dark transition-colors"
            >
              Proceed to checkout
            </motion.button>
          </div>
        </div>
      </div>
    </div>
  );
}
