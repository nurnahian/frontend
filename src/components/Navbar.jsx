import { useState } from "react";
import { NavLink } from "react-router-dom";
import { ShoppingCart, User, Heart, Menu, X, Search } from "lucide-react";
import useCartStore from "../store/useCartStore";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { cart } = useCartStore();

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="bg-white border-b sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-gradient-to-br from-violet-600 to-pink-600 rounded-2xl flex items-center justify-center">
              <span className="text-white font-bold text-2xl">C</span>
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900">
              Cartup
            </h1>
          </div>

          {/* Search Bar */}
          <div className="hidden md:flex flex-1 max-w-2xl mx-8">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search products, brands and more..."
                className="w-full bg-gray-100 border border-gray-300 focus:border-violet-500 rounded-full py-3 pl-12 pr-5 text-sm focus:outline-none transition-all"
              />
              <Search
                className="absolute left-5 top-3.5 text-gray-400"
                size={22}
              />
            </div>
          </div>

          {/* Right Icons */}
          <div className="flex items-center gap-6">
            <NavLink
              to="/wishlist"
              className="hidden lg:block hover:text-gray-700 transition"
            >
              <Heart size={24} />
            </NavLink>

            <NavLink to="/account" className="hover:text-gray-700 transition">
              <User size={24} />
            </NavLink>

            <NavLink
              to="/cart"
              className="relative hover:text-gray-700 transition"
            >
              <ShoppingCart size={24} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-semibold w-5 h-5 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </NavLink>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden text-gray-700"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8 text-sm font-medium pb-5">
          <NavLink to="/shop" className="hover:text-violet-600 transition">
            Shop
          </NavLink>
          <NavLink
            to="/categories"
            className="hover:text-violet-600 transition"
          >
            Categories
          </NavLink>
          <NavLink to="/deals" className="hover:text-violet-600 transition">
            Deals
          </NavLink>
          <NavLink
            to="/new-arrivals"
            className="hover:text-violet-600 transition"
          >
            New Arrivals
          </NavLink>
          <NavLink to="/brands" className="hover:text-violet-600 transition">
            Brands
          </NavLink>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden border-t bg-white py-6 px-4">
          {/* Mobile Search */}
          <div className="mb-6">
            <div className="relative">
              <input
                type="text"
                placeholder="Search products..."
                className="w-full bg-gray-100 border border-gray-300 rounded-full py-3 pl-12 text-sm"
              />
              <Search
                className="absolute left-5 top-3.5 text-gray-400"
                size={22}
              />
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
