import { useState, useRef, useEffect, useCallback } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { HiOutlineShoppingBag } from "react-icons/hi2";
import { useCart } from "../../context/CartContext";
import { useTheme } from "../../context/ThemeContext";
import MiniCart from "../cart/MiniCart";

export default function Navbar() {
  const { totalItems } = useCart();
  const { dark, toggle } = useTheme();
  const [cartOpen, setCartOpen] = useState(false);
  const cartRef = useRef(null);
  const location = useLocation();

  const closeCart = useCallback(() => setCartOpen(false), []);

  useEffect(() => {
    const handleClick = (e) => {
      if (cartRef.current && !cartRef.current.contains(e.target)) closeCart();
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [closeCart]);

  useEffect(() => closeCart(), [location.pathname, closeCart]);

  const navLink = (to, label) => (
    <Link
      to={to}
      className={`text-sm font-medium transition-colors duration-150 ${
        location.pathname === to
          ? "text-accent"
          : "text-gray-700 dark:text-gray-300 hover:text-accent dark:hover:text-accent"
      }`}
    >
      {label}
    </Link>
  );

  return (
    <header className="sticky top-0 z-50 bg-cream dark:bg-gray-950 border-b border-gray-200 dark:border-gray-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="font-display text-xl font-bold tracking-tight text-gray-900 dark:text-white">
          Lumen.
        </Link>

        {/* Nav links */}
        <nav className="flex items-center gap-6">
          {navLink("/", "Home")}
          {navLink("/shop", "Shop")}
        </nav>

        {/* Right controls */}
        <div className="flex items-center gap-3">
          <button
            onClick={toggle}
            className="text-xs font-medium px-2 py-1 rounded border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            {dark ? "Light" : "Dark"}
          </button>

          <div ref={cartRef} className="relative">
            <button
              onClick={() => setCartOpen((o) => !o)}
              className="relative p-1.5 text-gray-800 dark:text-gray-200 hover:text-accent dark:hover:text-accent transition-colors"
              aria-label="Open cart"
            >
              <HiOutlineShoppingBag size={22} />
              <AnimatePresence>
                {totalItems > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -top-0.5 -right-0.5 bg-accent text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center"
                  >
                    {totalItems > 9 ? "9+" : totalItems}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
            <AnimatePresence>
              {cartOpen && <MiniCart onClose={closeCart} />}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </header>
  );
}
