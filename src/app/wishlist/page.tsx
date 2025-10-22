'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { FiHeart, FiShoppingCart, FiTrash2, FiShoppingBag } from 'react-icons/fi';

const initialWishlistItems = [
  { id: 2, name: 'Laptop Gaming Pro 2024', category: 'Điện tử', price: '27.500.000đ', imageUrl: 'https://via.placeholder.com/300x300.png?text=Laptop+Pro' },
  { id: 4, name: 'Giày chạy bộ Ultra', category: 'Thời trang', price: '2.100.000đ', imageUrl: 'https://via.placeholder.com/300x300.png?text=Running+Shoe' },
  { id: 6, name: 'Tai nghe không dây', category: 'Phụ kiện', price: '1.800.000đ', imageUrl: 'https://via.placeholder.com/300x300.png?text=Earbuds' },
];

const WishlistPage = () => {
  const [wishlistItems, setWishlistItems] = useState(initialWishlistItems);

  const handleRemove = (id: number) => {
    setWishlistItems(currentItems => currentItems.filter(item => item.id !== id));
  };

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen">
      <div className="container mx-auto px-6 py-12">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row justify-between items-center mb-10">
          <h1 className="text-4xl font-bold text-gray-800 dark:text-gray-200 mb-4 sm:mb-0">Danh sách yêu thích</h1>
          <p className="text-gray-600 dark:text-gray-400 flex items-center">
            <FiHeart className="mr-2 text-pink-500" /> {wishlistItems.length} sản phẩm
          </p>
        </div>

        {wishlistItems.length === 0 ? (
          // Empty Wishlist State
          <div className="text-center bg-white dark:bg-gray-800 p-12 rounded-lg shadow-md">
            <FiHeart className="mx-auto text-gray-300 dark:text-gray-600 text-6xl mb-4" />
            <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mb-2">Danh sách của bạn đang trống</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6">Có vẻ như bạn chưa thêm sản phẩm nào. Hãy khám phá cửa hàng và tìm những món đồ bạn yêu thích!</p>
            <Link href="/shop">
              <button className="inline-flex items-center justify-center bg-pink-500 hover:bg-pink-600 text-white font-bold py-3 px-6 rounded-full transition-colors shadow-lg">
                <FiShoppingBag className="mr-2" /> Bắt đầu mua sắm
              </button>
            </Link>
          </div>
        ) : (
          // Wishlist Items Grid
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {wishlistItems.map((item) => (
              <div key={item.id} className="relative bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden shadow-lg group transition-all duration-300">
                <button 
                  onClick={() => handleRemove(item.id)}
                  className="absolute top-3 right-3 z-10 p-2 bg-black/30 hover:bg-red-500 rounded-full text-white transition-colors"
                  aria-label="Xóa khỏi danh sách yêu thích"
                >
                  <FiTrash2 />
                </button>
                <Link href={`/product/${item.id}`} className="block">
                  <Image src={item.imageUrl} alt={item.name} width={300} height={300} className="w-full h-64 object-cover group-hover:opacity-90 transition-opacity" />
                </Link>
                <div className="p-4">
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">{item.category}</p>
                    <h3 className="font-bold text-lg text-gray-800 dark:text-gray-200 truncate group-hover:text-pink-500 transition-colors">
                      <Link href={`/product/${item.id}`}>{item.name}</Link>
                    </h3>
                    <p className="font-semibold text-pink-500 text-lg mt-2">{item.price}</p>
                </div>
                <div className="p-4 border-t border-gray-200 dark:border-gray-700">
                    <button className="w-full flex items-center justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-pink-500 hover:bg-pink-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500">
                      <FiShoppingCart className="mr-2" /> Thêm vào giỏ
                    </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default WishlistPage;
