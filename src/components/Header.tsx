'use client';

import Link from 'next/link';
import { FiSearch, FiShoppingCart, FiUser, FiHeart } from 'react-icons/fi';

const Header = () => {
  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <div className="text-2xl font-bold text-pink-600">
          <Link href="/">S17</Link>
        </div>

        {/* Navigation Links */}
        <nav className="hidden md:flex space-x-8">
          <Link href="/" className="text-gray-600 hover:text-pink-500 transition">Trang chủ</Link>
          <Link href="/shop" className="text-gray-600 hover:text-pink-500 transition">Cửa hàng</Link>
          <Link href="/about" className="text-gray-600 hover:text-pink-500 transition">Về chúng tôi</Link>
          <Link href="/contact" className="text-gray-600 hover:text-pink-500 transition">Liên hệ</Link>
        </nav>

        {/* Search and Icons */}
        <div className="flex items-center space-x-6">
          <div className="relative hidden md:block">
            <input 
              type="text" 
              placeholder="Tìm kiếm sản phẩm..." 
              className="w-64 px-4 py-2 border border-gray-300 rounded-full bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-pink-400"
            />
            <FiSearch className="absolute top-1/2 -translate-y-1/2 right-4 text-gray-400" />
          </div>
          <Link href="/wishlist" className="text-gray-600 hover:text-pink-500 transition">
            <FiHeart className="w-6 h-6" />
          </Link>
          <Link href="/cart" className="text-gray-600 hover:text-pink-500 transition">
            <FiShoppingCart className="w-6 h-6" />
          </Link>
          <Link href="/login" className="text-gray-600 hover:text-pink-500 transition">
            <FiUser className="w-6 h-6" />
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
