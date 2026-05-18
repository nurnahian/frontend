import React, { useState } from "react";
import {
  Menu,
  X,
  ShoppingCart,
  User,
  Search,
  Zap,
  House,
  ShoppingBag,
} from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <a href="/" className="text-2xl font-bold text-indigo-600">
              ShopEase
            </a>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <a
              href="#"
              className="text-gray-700 hover:text-indigo-600 transition"
            >
              Home
            </a>
            <a
              href="#"
              className="text-gray-700 hover:text-indigo-600 transition"
            >
              Shop
            </a>
            <a
              href="#"
              className="text-gray-700 hover:text-indigo-600 transition"
            >
              Categories
            </a>
            <a
              href="#"
              className="text-gray-700 hover:text-indigo-600 transition"
            >
              Deals
            </a>
            <a
              href="#"
              className="text-gray-700 hover:text-indigo-600 transition"
            >
              Contact
            </a>

            {/* Icons */}
            <div className="flex items-center space-x-4">
              <button className="text-gray-700 hover:text-indigo-600">
                <Search size={20} />
              </button>

              <button className="text-gray-700 hover:text-indigo-600">
                <User size={20} />
              </button>

              <button className="relative text-gray-700 hover:text-indigo-600">
                <ShoppingCart size={22} />
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-1.5 rounded-full">
                  2
                </span>
              </button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="fixed bottom-0 left-0 w-full bg-white border-t shadow-lg md:hidden z-50">
          <div className="flex justify-around items-center h-16">
            <a
              href="#"
              className="flex flex-col items-center text-gray-700 hover:text-indigo-600"
            >
              <House size={22} />
              <span className="text-sm">Home</span>
            </a>

            <a
              href="#"
              className="flex flex-col items-center text-gray-700 hover:text-indigo-600"
            >
              <ShoppingBag size={22} />
              <span className="text-sm">Shop</span>
            </a>

            <button className="flex flex-col items-center text-gray-700 hover:text-indigo-600">
              <Search size={22} />
              <span className="text-xs">Search</span>
            </button>

            <button className="relative flex flex-col items-center text-gray-700 hover:text-indigo-600">
              <ShoppingCart size={22} />
              <span className="absolute top-0 right-3 bg-red-500 text-white text-[10px] px-1 rounded-full">
                2
              </span>
              <span className="text-xs">Cart</span>
            </button>

            <button className="flex flex-col items-center text-gray-700 hover:text-indigo-600">
              <User size={22} />
              <span className="text-xs">Account</span>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
