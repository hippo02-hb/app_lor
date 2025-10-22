'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { FiShoppingCart, FiFilter } from 'react-icons/fi';

// Mock data for products
const allProducts = [
  { id: 1, name: 'Áo thun tay lỡ Graphic', category: 'Thời trang', price: '350.000đ', imageUrl: 'https://via.placeholder.com/300x300.png?text=Ao+Thun+1' },
  { id: 2, name: 'Laptop Gaming Pro 2024', category: 'Điện tử', price: '27.500.000đ', imageUrl: 'https://via.placeholder.com/300x300.png?text=Laptop+Pro' },
  { id: 3, name: 'Đồng hồ Classic', category: 'Phụ kiện', price: '6.200.000đ', imageUrl: 'https://via.placeholder.com/300x300.png?text=Watch+Classic' },
  { id: 4, name: 'Giày chạy bộ Ultra', category: 'Thời trang', price: '2.100.000đ', imageUrl: 'https://via.placeholder.com/300x300.png?text=Running+Shoe' },
  { id: 5, name: 'Nồi chiên không dầu Smart', category: 'Gia dụng', price: '3.500.000đ', imageUrl: 'https://via.placeholder.com/300x300.png?text=Air+Fryer' },
  { id: 6, name: 'Tai nghe không dây', category: 'Phụ kiện', price: '1.800.000đ', imageUrl: 'https://via.placeholder.com/300x300.png?text=Earbuds' },
  { id: 7, name: 'Bàn phím cơ RGB', category: 'Điện tử', price: '2.300.000đ', imageUrl: 'https://via.placeholder.com/300x300.png?text=Keyboard' },
  { id: 8, name: 'Áo khoác Bomber', category: 'Thời trang', price: '850.000đ', imageUrl: 'https://via.placeholder.com/300x300.png?text=Jacket' },
];

const ShopPage = () => {
    const [isFilterOpen, setIsFilterOpen] = useState(false);

    return (
        <div className="bg-gray-50">
            <div className="container mx-auto px-6 py-12">
                {/* Page Header */}
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold text-gray-800">Cửa hàng</h1>
                    <p className="text-gray-600 mt-2">Khám phá bộ sưu tập sản phẩm mới nhất của chúng tôi.</p>
                </div>

                <div className="flex flex-col md:flex-row gap-8">
                    {/* Mobile Filter Button */}
                    <div className="md:hidden mb-4">
                        <button 
                            onClick={() => setIsFilterOpen(!isFilterOpen)}
                            className="w-full flex items-center justify-center py-3 px-4 bg-white border border-gray-300 rounded-lg shadow-sm font-semibold text-gray-800"
                        >
                            <FiFilter className="mr-2"/>
                            {isFilterOpen ? 'Đóng bộ lọc' : 'Mở bộ lọc'}
                        </button>
                    </div>

                    {/* Sidebar Filters */}
                    <aside className={`${isFilterOpen ? 'block' : 'hidden'} md:block w-full md:w-1/4 lg:w-1/5`}>
                        <div className="bg-white p-6 rounded-xl shadow-lg">
                            <h3 className="font-bold text-xl mb-6 text-gray-800">Bộ lọc</h3>
                            
                            {/* Category Filter */}
                            <div className="mb-6">
                                <h4 className="font-semibold mb-3 text-gray-700">Danh mục</h4>
                                <ul className="space-y-2 text-gray-600">
                                    <li><a href="#" className="hover:text-pink-500">Thời trang</a></li>
                                    <li><a href="#" className="hover:text-pink-500">Điện tử</a></li>
                                    <li><a href="#" className="hover:text-pink-500">Phụ kiện</a></li>
                                    <li><a href="#" className="hover:text-pink-500">Gia dụng</a></li>
                                </ul>
                            </div>

                            {/* Price Filter */}
                            <div className="mb-6">
                                <h4 className="font-semibold mb-3 text-gray-700">Khoảng giá</h4>
                                <input type="range" min="0" max="50000000" className="w-full"/>
                                <p className="text-sm text-gray-500 mt-2">0đ - 50.000.000đ</p>
                            </div>

                        </div>
                    </aside>

                    {/* Products Grid */}
                    <main className="w-full md:w-3/4 lg:w-4/5">
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                            {allProducts.map(product => (
                                <div key={product.id} className="group bg-white border border-gray-200 rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
                                    <Link href={`/product/${product.id}`} className="block">
                                        <Image src={product.imageUrl} alt={product.name} width={300} height={300} className="w-full h-64 object-cover" />
                                        <div className="p-4">
                                            <p className="text-sm text-gray-500 mb-1">{product.category}</p>
                                            <h3 className="font-bold text-lg text-gray-800 truncate">{product.name}</h3>
                                            <p className="font-semibold text-pink-500 text-lg mt-2">{product.price}</p>
                                        </div>
                                    </Link>
                                    <div className="p-4 bg-gray-50 border-t border-gray-200">
                                       <button className="w-full flex items-center justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-pink-500 hover:bg-pink-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500">
                                          <FiShoppingCart className="mr-2"/> Thêm vào giỏ
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </main>
                </div>
            </div>
        </div>
    );
};

export default ShopPage;
